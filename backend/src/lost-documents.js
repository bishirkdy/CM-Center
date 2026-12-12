import express from 'express';
import { GridFSBucket, ObjectId } from 'mongodb';

const allowedTypes = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif'
]);

const safeName = value => String(value || '')
  .replace(/[\r\n"]/g, '')
  .trim()
  .slice(0, 180) || 'lost-permission-document';

export function registerLostDocumentRoutes(app, db, requireRole, wrap) {
  const bucket = () => new GridFSBucket(db, {bucketName: 'cm_lost_documents'});

  app.post('/api/lost-documents', requireRole('admin', 'office', 'management'), express.raw({type: () => true, limit: '15mb'}), wrap(async (req, res) => {
    if (!Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({error: 'Select a Lost Permission Document.'});
    const mime = String(req.get('X-CM-Mime') || '').toLowerCase();
    if (!allowedTypes.has(mime)) return res.status(400).json({error: 'Attach a PDF, JPG, PNG, WebP or HEIC document.'});
    let name = safeName(req.get('X-CM-Filename'));
    try { name = safeName(decodeURIComponent(name)); } catch { /* Keep the sanitized header value. */ }
    const id = new ObjectId();
    const upload = bucket().openUploadStreamWithId(id, name, {
      contentType: mime,
      metadata: {
        mime,
        size: req.body.length,
        uploadedBy: req.user.username,
        createdAt: new Date()
      }
    });
    await new Promise((resolve, reject) => {
      upload.once('finish', resolve);
      upload.once('error', reject);
      upload.end(req.body);
    });
    res.status(201).json({document: {id: String(id), name, mime, size: req.body.length}});
  }));

  app.get('/api/lost-documents/:id', requireRole('admin', 'office', 'management'), wrap(async (req, res) => {
    if (!ObjectId.isValid(req.params.id)) return res.status(404).json({error: 'Document not found.'});
    const id = new ObjectId(req.params.id);
    const file = await db.collection('cm_lost_documents.files').findOne({_id: id});
    if (!file) return res.status(404).json({error: 'Document not found.'});
    const name = safeName(file.filename);
    res.set('Content-Type', file.contentType || file.metadata?.mime || 'application/octet-stream');
    res.set('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(name)}`);
    res.set('Content-Length', String(file.length));
    res.set('X-Frame-Options', 'SAMEORIGIN');
    bucket().openDownloadStream(id).pipe(res);
  }));
}
