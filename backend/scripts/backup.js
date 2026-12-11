import 'dotenv/config';
import { MongoClient, EJSON } from 'mongodb';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI is required. Set it in backend/.env or the environment.');
  process.exit(1);
}
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const target = process.argv[2] || join('backups', stamp);
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
await client.connect();
try {
  const db = client.db();
  const collections = await db.listCollections().toArray();
  await mkdir(target, { recursive: true });
  const summary = [];
  for (const { name } of collections) {
    const documents = await db.collection(name).find({}).toArray();
    await writeFile(join(target, name + '.json'), EJSON.stringify(documents, null, 2));
    summary.push({ collection: name, documents: documents.length });
    console.log(name, documents.length);
  }
  await writeFile(join(target, '_manifest.json'), JSON.stringify({ createdAt: new Date().toISOString(), database: db.databaseName, collections: summary }, null, 2));
  console.log('Backup written to', target);
} finally {
  await client.close();
}
