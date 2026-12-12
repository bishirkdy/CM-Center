(() => {
  const API = () => String(CM_API || '').replace(/\/$/, '');
  const token = () => sessionStorage.getItem(CM_TOKEN_KEY) || '';
  const headers = () => ({Authorization: 'Bearer ' + token(), 'X-CM-Client': 'v252'});
  const reportTitle = 'Lost Book Report';
  const reportHeaders = ['Book Type', 'Book Number', 'Leaves', 'Profile', 'Department', 'Bill No.', 'Lost Date', 'Amount', 'Lost Reason', 'Status', 'Document'];

  const fileMime = file => {
    const declared = String(file?.type || '').toLowerCase();
    if (declared && declared !== 'application/octet-stream') return declared;
    const name = String(file?.name || '');
    if (/\.pdf$/i.test(name)) return 'application/pdf';
    if (/\.png$/i.test(name)) return 'image/png';
    if (/\.webp$/i.test(name)) return 'image/webp';
    if (/\.(heic|heif)$/i.test(name)) return 'image/heic';
    if (/\.jpe?g$/i.test(name)) return 'image/jpeg';
    return declared;
  };

  const dateKey = value => {
    const raw = String(value || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const match = raw.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
    if (!match) return '';
    return match[3] + '-' + match[2].padStart(2, '0') + '-' + match[1].padStart(2, '0');
  };

  const leavesText = line => {
    const ns = [...new Set((Array.isArray(line?.leaves) ? line.leaves : []).map(Number).filter(Number.isFinite))].sort((a, b) => a - b);
    const groups = [];
    for (const n of ns) {
      const group = groups.at(-1);
      if (group && group[1] + 1 === n) group[1] = n;
      else groups.push([n, n]);
    }
    return groups.map(group => group[0] === group[1] ? String(group[0]) : group[0] + '-' + group[1]).join(', ');
  };

  const documentOf = line => {
    if (line?.lostDocument?.id) return {
      id: String(line.lostDocument.id),
      name: String(line.lostDocument.name || 'Lost Permission Document'),
      mime: String(line.lostDocument.mime || ''),
      size: Number(line.lostDocument.size) || 0
    };
    if (line?.lostDocumentId) return {
      id: String(line.lostDocumentId),
      name: String(line.lostDocumentName || 'Lost Permission Document'),
      mime: String(line.lostDocumentMime || ''),
      size: Number(line.lostDocumentSize) || 0
    };
    return null;
  };

  const profileOf = bill => (state.profiles || []).find(profile => String(profile.id) === String(bill?.profileId));
  const departmentOf = bill => {
    if (bill?.billType === 'Field') return 'Field Executive';
    const profile = profileOf(bill);
    return profile?.subData?.work?.department || profile?.department || bill?.billType || '';
  };

  function lostEntries() {
    const entries = [];
    const bills = [...(state.bills || []), ...(state.archivedBills || [])];
    for (const bill of bills) {
      if (bill.isReturn) continue;
      for (const line of bill.lines || []) {
        if (line.status !== 'Lost') continue;
        const document = documentOf(line);
        entries.push({
          bill,
          line,
          bookId: String(line.bookId || ''),
          bookType: String(line.type || ''),
          bookNumber: String(line.number || ''),
          serial: String(line.serial || ''),
          leaves: leavesText(line),
          leavesArray: Array.isArray(line.leaves) ? line.leaves : [],
          profileName: String(bill.profileName || profileOf(bill)?.name || ''),
          department: departmentOf(bill),
          billNo: String(bill.billNo || bill.originalBillNo || ''),
          date: String(bill.date || ''),
          dateKey: dateKey(bill.date),
          amount: Number(line.amount) || 0,
          reason: String(line.lostReason || ''),
          status: 'Lost',
          stockStatus: String(line.stockStatus || ''),
          document,
          documentId: document?.id || '',
          documentName: document?.name || '',
          documentMime: document?.mime || ''
        });
      }
    }
    return entries;
  }

  function lostIndex() {
    const index = new Map();
    for (const entry of lostEntries()) {
      if (!entry.bookId) continue;
      const current = index.get(entry.bookId);
      if (!current || !current.dateKey || !entry.dateKey || entry.dateKey >= current.dateKey) index.set(entry.bookId, entry);
    }
    return index;
  }

  function docPin(document) {
    const doc = typeof document === 'string' ? {id: document} : document;
    const id = doc?.id || '';
    const name = doc?.name || 'Lost Permission Document';
    const title = id ? 'Open ' + name : 'No permission document attached';
    return '<button type="button" class="v263-pin' + (id ? '' : ' is-empty') + '" data-v263-doc="' + esc(id) + '" title="' + esc(title) + '" aria-label="' + esc(title) + '">&#128206;</button>';
  }

  function lostHistoryHtml(bill) {
    const lines = (bill?.lines || []).filter(line => line.status === 'Lost');
    if (!lines.length) return '';
    return '<div class="card v263-lost-history"><h4>Lost Book Permission</h4>' + lines.map(line => {
      const document = documentOf(line);
      return '<div class="v263-lost-history-row"><div><strong>' + esc(line.type) + ' ' + esc(line.serial) + ' ' + esc(line.number) + '</strong><div>Leaves: ' + esc((line.leaves || []).join(', ') || 'Not recorded') + '</div><div>Reason: ' + esc(line.lostReason || 'Not recorded') + '</div></div><div class="v263-doc-cell">' + (document ? esc(document.name) + ' ' + docPin(document) : '<span class="v263-muted">No permission document attached</span>') + '</div></div>';
    }).join('') + '</div>';
  }

  async function uploadDocument(file) {
    if (!file) return null;
    if (file.size > 15 * 1024 * 1024) throw new Error('Lost Permission Document must be 15 MB or smaller.');
    const mime = fileMime(file);
    if (!mime) throw new Error('Attach a PDF, JPG, PNG, WebP or HEIC document.');
    if (!API()) throw new Error('Backend URL is not configured.');
    const response = await fetch(API() + '/api/lost-documents', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token(),
        'X-CM-Client': 'v252',
        'X-CM-Mime': mime,
        'X-CM-Filename': encodeURIComponent(file.name || 'lost-permission-document'),
        'Content-Type': mime
      },
      body: file
    });
    if (response.status === 401) {
      sessionStorage.removeItem(CM_TOKEN_KEY);
      throw new Error('Session expired. Please sign in again.');
    }
    if (!response.ok) {
      let message = 'Unable to upload the Lost Permission Document.';
      try { message = (await response.json()).error || message; } catch { /* Use the fallback. */ }
      throw new Error(message);
    }
    return (await response.json()).document || null;
  }

  function pickFile(mode) {
    return new Promise(resolve => {
      const input = document.createElement('input');
      input.type = 'file';
      input.style.display = 'none';
      if (mode === 'camera') {
        input.accept = 'image/*';
        input.setAttribute('capture', 'environment');
      } else if (mode === 'gallery') input.accept = 'image/*';
      else input.accept = 'application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif,.pdf';
      document.body.append(input);
      let settled = false;
      const finish = file => {
        if (settled) return;
        settled = true;
        input.remove();
        resolve(file || null);
      };
      input.onchange = () => finish(input.files?.[0] || null);
      input.oncancel = () => finish(null);
      window.addEventListener('focus', () => setTimeout(() => finish(input.files?.[0] || null), 1000), {once: true});
      input.click();
    });
  }

  function attachDocument(row) {
    return new Promise(resolve => {
      const dialog = document.createElement('dialog');
      dialog.className = 'v263-attach-dialog';
      dialog.innerHTML = '<div class="v263-attach-head"><strong>Attach Lost Permission Document</strong><button type="button" data-v263-attach-close aria-label="Close">&#10005;</button></div><div class="v263-attach-options"><button type="button" data-v263-attach="camera"><span>&#128247;</span><strong>Take Photo</strong><small>Capture a paper document</small></button><button type="button" data-v263-attach="gallery"><span>&#128444;</span><strong>Gallery</strong><small>Choose an existing image</small></button><button type="button" data-v263-attach="file"><span>&#128196;</span><strong>PDF / Document</strong><small>Choose a PDF or supported file</small></button></div>';
      document.body.append(dialog);
      let choosing = false;
      const close = () => {
        if (dialog.open) dialog.close();
        dialog.remove();
      };
      const choose = async mode => {
        choosing = true;
        close();
        const file = await pickFile(mode);
        if (!file) return resolve(null);
        try {
          showToast('Uploading Lost Permission Document...');
          const document = await uploadDocument(file);
          if (!document) throw new Error('Upload did not return a document.');
          row.lostDocument = document;
          row.lostDocumentId = document.id;
          row.lostDocumentName = document.name;
          showToast('Lost Permission Document attached.');
          resolve(document);
        } catch (error) {
          showToast(error.message || 'Unable to attach the document.');
          resolve(null);
        }
      };
      dialog.querySelector('[data-v263-attach-close]').onclick = () => dialog.close();
      dialog.querySelectorAll('[data-v263-attach]').forEach(button => {
        button.onclick = () => choose(button.dataset.v263Attach);
      });
      dialog.addEventListener('close', () => {
        if (!choosing) resolve(null);
        dialog.remove();
      }, {once: true});
      dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
      });
      dialog.showModal();
    });
  }

  async function fetchDocument(id) {
    if (!id) throw new Error('No Lost Permission Document attached.');
    if (!API()) throw new Error('Backend URL is not configured.');
    const response = await fetch(API() + '/api/lost-documents/' + encodeURIComponent(id), {headers: headers()});
    if (response.status === 401) {
      sessionStorage.removeItem(CM_TOKEN_KEY);
      throw new Error('Session expired. Please sign in again.');
    }
    if (!response.ok) {
      let message = 'Unable to open the Lost Permission Document.';
      try { message = (await response.json()).error || message; } catch { /* Use the fallback. */ }
      throw new Error(message);
    }
    return await response.blob();
  }

  function triggerDownload(blob, name) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name || 'lost-permission-document';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  async function openDocument(id, requestedName) {
    if (!id) return showToast('No Lost Permission Document attached.');
    const dialog = document.createElement('dialog');
    dialog.className = 'v263-doc-viewer';
    dialog.innerHTML = '<div class="v263-doc-viewer-head"><strong>' + esc(requestedName || 'Lost Permission Document') + '</strong><button type="button" data-v263-close aria-label="Close">&#10005;</button></div><div class="v263-doc-viewer-body"><div class="v263-muted">Loading document...</div></div><div class="v263-doc-viewer-foot"><button type="button" data-v263-download>Download</button></div>';
    document.body.append(dialog);
    let url = '';
    dialog.querySelector('[data-v263-close]').onclick = () => dialog.close();
    dialog.addEventListener('close', () => {
      if (url) URL.revokeObjectURL(url);
      dialog.remove();
    }, {once: true});
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.showModal();
    try {
      const blob = await fetchDocument(id);
      url = URL.createObjectURL(blob);
      const mime = blob.type || '';
      const body = dialog.querySelector('.v263-doc-viewer-body');
      body.innerHTML = mime.startsWith('image/')
        ? '<img src="' + url + '" alt="Lost Permission Document">'
        : (mime === 'application/pdf'
          ? '<iframe src="' + url + '" title="Lost Permission Document"></iframe>'
          : '<div class="v263-muted">Preview is not available for this file type. Use Download to open it.</div>');
      dialog.querySelector('[data-v263-download]').onclick = () => triggerDownload(blob, requestedName || 'lost-permission-document');
    } catch (error) {
      dialog.querySelector('.v263-doc-viewer-body').innerHTML = '<div class="v263-error">' + esc(error.message || 'Unable to open the document.') + '</div>';
    }
  }

  async function viewDocuments(entries) {
    if (!entries.length) return;
    const windows = entries.map(() => window.open('', '_blank'));
    for (let i = 0; i < entries.length; i += 1) {
      const entry = entries[i];
      const win = windows[i];
      if (!win) {
        showToast('Allow pop-ups to view the selected documents.');
        break;
      }
      try {
        const blob = await fetchDocument(entry.documentId);
        const url = URL.createObjectURL(blob);
        win.location.href = url;
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } catch (error) {
        win.close();
        showToast(error.message || 'Unable to open the document.');
      }
    }
  }

  async function downloadDocuments(entries) {
    for (const entry of entries) {
      try {
        triggerDownload(await fetchDocument(entry.documentId), entry.documentName);
      } catch (error) {
        showToast(error.message || 'Unable to download the document.');
      }
    }
  }

  async function printDocuments(entries) {
    if (!entries.length) return;
    const windows = entries.map(() => window.open('', '_blank'));
    for (let i = 0; i < entries.length; i += 1) {
      const entry = entries[i];
      const win = windows[i];
      if (!win) {
        for (const extra of windows.slice(i)) if (extra) extra.close();
        showToast('Allow pop-ups to print the selected documents.');
        break;
      }
      try {
        const blob = await fetchDocument(entry.documentId);
        const url = URL.createObjectURL(blob);
        const isImage = (blob.type || '').startsWith('image/');
        win.document.open();
        win.document.write('<!doctype html><html><head><title>' + esc(entry.documentName || 'Lost Permission Document') + '</title><style>html,body{margin:0;height:100%;background:#fff}iframe,img{width:100%;height:100%;border:0;object-fit:contain}</style></head><body>' + (isImage ? '<img src="' + url + '" onload="window.focus();window.print()">' : '<iframe src="' + url + '" onload="setTimeout(function(){window.focus();window.print()},400)"></iframe>') + '</body></html>');
        win.document.close();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } catch (error) {
        win.close();
        showToast(error.message || 'Unable to print the document.');
      }
    }
  }

  async function shareDocuments(entries) {
    try {
      const files = [];
      for (const entry of entries) {
        const blob = await fetchDocument(entry.documentId);
        files.push(new File([blob], entry.documentName || 'lost-permission-document', {type: blob.type || entry.documentMime || 'application/octet-stream'}));
      }
      if (navigator.canShare && navigator.canShare({files}) && navigator.share) {
        await navigator.share({files, title: reportTitle, text: 'Lost book permission documents'});
      } else {
        for (const file of files) triggerDownload(file, file.name);
        showToast('Sharing files is not supported here. The documents were downloaded instead.');
      }
    } catch (error) {
      if (error?.name !== 'AbortError') showToast(error.message || 'Unable to share the documents.');
    }
  }

  const unique = values => [...new Set(values.filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)));

  function filterHtml(prefix, entries) {
    const select = (id, label, values) => '<label>' + label + '<select id="' + prefix + id + '"><option value="">All</option>' + values.map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('') + '</select></label>';
    return '<div class="v263-filter-grid"><label>From<input id="' + prefix + 'From" type="date"></label><label>To<input id="' + prefix + 'To" type="date"></label><label>Profile<input id="' + prefix + 'Profile" placeholder="Profile name"></label>' + select('Department', 'Department', unique(entries.map(entry => entry.department))) + select('Type', 'Book Type', unique(entries.map(entry => entry.bookType))) + '<label>Book Number<input id="' + prefix + 'Number" placeholder="Book number"></label><label>Reason<input id="' + prefix + 'Reason" placeholder="Reason / note"></label><button type="button" class="v263-reset" id="' + prefix + 'Reset">Reset</button></div>';
  }

  function filterEntries(prefix, entries) {
    const value = id => String(document.getElementById(prefix + id)?.value || '').trim();
    const from = value('From'), to = value('To'), profile = value('Profile').toLowerCase(), department = value('Department'), type = value('Type'), number = value('Number').toLowerCase(), reason = value('Reason').toLowerCase();
    return entries.filter(entry => {
      if (from && (!entry.dateKey || entry.dateKey < from)) return false;
      if (to && (!entry.dateKey || entry.dateKey > to)) return false;
      if (profile && !entry.profileName.toLowerCase().includes(profile)) return false;
      if (department && entry.department !== department) return false;
      if (type && entry.bookType !== type) return false;
      if (number && !entry.bookNumber.toLowerCase().includes(number)) return false;
      if (reason && !entry.reason.toLowerCase().includes(reason)) return false;
      return true;
    });
  }

  function bindFilters(prefix, redraw) {
    for (const id of ['From', 'To', 'Profile', 'Department', 'Type', 'Number', 'Reason']) {
      const input = document.getElementById(prefix + id);
      if (!input) continue;
      input.oninput = redraw;
      input.onchange = redraw;
    }
    const reset = document.getElementById(prefix + 'Reset');
    if (reset) reset.onclick = () => {
      for (const id of ['From', 'To', 'Profile', 'Department', 'Type', 'Number', 'Reason']) {
        const input = document.getElementById(prefix + id);
        if (input) input.value = '';
      }
      redraw();
    };
  }

  function exportRows(entries) {
    return entries.map(entry => [entry.bookType, entry.bookNumber, entry.leaves, entry.profileName, entry.department, entry.billNo, entry.date, String(entry.amount), entry.reason, entry.status, entry.documentName || 'Not attached']);
  }

  function lostTable(entries) {
    if (!entries.length) return '<div class="v263-empty">No Lost Books match the selected filters.</div>';
    return '<div class="v263-table-wrap"><table class="v263-table"><thead><tr>' + reportHeaders.map(header => '<th>' + esc(header) + '</th>').join('') + '<th>Open</th></tr></thead><tbody>' + entries.map(entry => '<tr><td>' + esc(entry.bookType) + '</td><td>' + esc(entry.bookNumber) + '</td><td>' + esc(entry.leaves || 'Not recorded') + '</td><td>' + esc(entry.profileName) + '</td><td>' + esc(entry.department) + '</td><td>' + esc(entry.billNo) + '</td><td>' + esc(entry.date) + '</td><td>' + Number(entry.amount || 0).toLocaleString('en-IN', {maximumFractionDigits: 2}) + '</td><td>' + esc(entry.reason || 'Not recorded') + '</td><td><span class="v263-status">Lost</span></td><td>' + esc(entry.documentName || 'Not attached') + '</td><td class="v263-doc-cell">' + docPin(entry.document) + '</td></tr>').join('') + '</tbody></table></div>';
  }

  function lostBooksHtml() {
    const entries = lostEntries();
    return '<div class="prof-subcontent-box v263-lost-books"><div class="v263-section-head"><div><h3>Lost Books</h3><p>' + entries.length + ' Lost Book' + (entries.length === 1 ? '' : 's') + ' found. Pin indicates an attached permission document.</p></div></div>' + filterHtml('v263Book', entries) + '<div id="v263BookBody"></div></div>';
  }

  function bindLostBooks() {
    const body = document.getElementById('v263BookBody');
    if (!body) return;
    const redraw = () => {
      const entries = filterEntries('v263Book', lostEntries());
      body.innerHTML = renderSheetActionToolbar('v263_lost_books') + lostTable(entries) + '<div class="v263-total">Total Lost Books: <strong>' + entries.length + '</strong></div>';
      bindSheetActionEvents('v263_lost_books', reportTitle, reportHeaders, exportRows(entries));
      body.onclick = event => {
        const pin = event.target.closest('[data-v263-doc]');
        if (!pin) return;
        event.preventDefault();
        openDocument(pin.dataset.v263Doc);
      };
    };
    bindFilters('v263Book', redraw);
    redraw();
  }

  function documentsTable(entries, selected) {
    if (!entries.length) return '<div class="v263-empty">No Lost Permission Documents match the selected filters.</div>';
    return '<div class="v263-table-wrap"><table class="v263-table"><thead><tr><th><input type="checkbox" id="v263RepSelectAll" aria-label="Select all documents"></th><th>Book</th><th>Profile</th><th>Bill No.</th><th>Lost Date</th><th>Document</th><th></th></tr></thead><tbody>' + entries.map(entry => '<tr><td><input type="checkbox" data-v263-select="' + esc(entry.document.id) + '" ' + (selected.has(entry.document.id) ? 'checked' : '') + ' aria-label="Select document"></td><td>' + esc(entry.bookType) + ' ' + esc(entry.bookNumber) + '</td><td>' + esc(entry.profileName) + '</td><td>' + esc(entry.billNo) + '</td><td>' + esc(entry.date) + '</td><td>' + esc(entry.documentName) + '</td><td>' + docPin(entry.document) + '</td></tr>').join('') + '</tbody></table></div>';
  }

  function lostReport(filters, body) {
    const entries = lostEntries();
    filters.innerHTML = filterHtml('v263Rep', entries);
    body.innerHTML = '<div id="v263RepHost"></div>';
    const host = () => document.getElementById('v263RepHost');
    let tab = 'report';
    const selected = new Set();
    const chosen = documents => documents.filter(entry => selected.has(entry.document.id));
    const redraw = () => {
      const current = filterEntries('v263Rep', lostEntries());
      const documents = current.filter(entry => entry.document);
      for (const id of [...selected]) if (!documents.some(entry => entry.document.id === id)) selected.delete(id);
      const target = host();
      if (!target) return;
      let html = '<div class="v263-report-tabs"><button type="button" class="' + (tab === 'report' ? 'active' : '') + '" data-v263-tab="report">Lost Report</button><button type="button" class="' + (tab === 'docs' ? 'active' : '') + '" data-v263-tab="docs">Documents</button></div>';
      if (tab === 'report') {
        html += renderSheetActionToolbar('v263_lost_report') + lostTable(current) + '<div class="v263-total">Total Lost Books: <strong>' + current.length + '</strong> | Lost Amount: <strong>' + current.reduce((sum, entry) => sum + entry.amount, 0).toLocaleString('en-IN', {maximumFractionDigits: 2}) + '</strong></div>';
      } else {
        html += '<div class="v263-doc-actions"><button type="button" data-v263-doc-action="view">View Selected</button><button type="button" data-v263-doc-action="download">Download</button><button type="button" data-v263-doc-action="print">Print</button><button type="button" data-v263-doc-action="share">Share</button></div>' + documentsTable(documents, selected) + '<div class="v263-total">Documents: <strong>' + documents.length + '</strong> | Selected: <strong>' + chosen(documents).length + '</strong></div>';
      }
      target.innerHTML = html;
      target.onclick = event => {
        const tabButton = event.target.closest('[data-v263-tab]');
        if (tabButton) {
          tab = tabButton.dataset.v263Tab;
          redraw();
          return;
        }
        const action = event.target.closest('[data-v263-doc-action]')?.dataset.v263DocAction;
        if (action) {
          const documentsToUse = chosen(documents);
          if (!documentsToUse.length) return showToast('Select at least one Lost Permission Document.');
          if (action === 'view') viewDocuments(documentsToUse);
          if (action === 'download') downloadDocuments(documentsToUse);
          if (action === 'print') printDocuments(documentsToUse);
          if (action === 'share') shareDocuments(documentsToUse);
          return;
        }
        const pin = event.target.closest('[data-v263-doc]');
        if (pin) {
          event.preventDefault();
          openDocument(pin.dataset.v263Doc);
        }
      };
      const selectAll = target.querySelector('#v263RepSelectAll');
      if (selectAll) {
        selectAll.checked = documents.length > 0 && documents.every(entry => selected.has(entry.document.id));
        selectAll.onchange = () => {
          for (const entry of documents) {
            if (selectAll.checked) selected.add(entry.document.id);
            else selected.delete(entry.document.id);
          }
          redraw();
        };
      }
      target.querySelectorAll('[data-v263-select]').forEach(input => {
        input.onchange = () => {
          if (input.checked) selected.add(input.dataset.v263Select);
          else selected.delete(input.dataset.v263Select);
          redraw();
        };
      });
      if (tab === 'report') bindSheetActionEvents('v263_lost_report', reportTitle, reportHeaders, exportRows(current));
    };
    bindFilters('v263Rep', redraw);
    redraw();
  }

  const previousBwRows = bwRows;
  bwRows = function() {
    const rows = previousBwRows();
    const index = lostIndex();
    return rows.map(row => {
      const lost = index.get(String(row.id));
      if (!lost) return row;
      return {...row, lostReason: lost.reason, lostDocument: lost.document, lostDocumentId: lost.documentId, lostDocumentName: lost.documentName, lostBillNo: lost.billNo, lostDate: lost.date, lostDepartment: lost.department};
    });
  };

  const previousBindBooksWindow = bindBooksWindow;
  bindBooksWindow = function(issueMode = false) {
    previousBindBooksWindow(issueMode);
    const body = document.getElementById('bwBody');
    if (!body || body.dataset.v263Pins) return;
    body.dataset.v263Pins = '1';
    body.addEventListener('click', event => {
      const pin = event.target.closest('[data-v263-doc]');
      if (!pin) return;
      event.preventDefault();
      event.stopPropagation();
      openDocument(pin.dataset.v263Doc);
    });
  };

  const previousBindBillTab = bindBillTab;
  bindBillTab = function() {
    previousBindBillTab();
    const body = document.getElementById('blBody');
    if (!body || body.dataset.v263Pins) return;
    body.dataset.v263Pins = '1';
    body.addEventListener('click', event => {
      const pin = event.target.closest('[data-v263-doc]');
      if (!pin) return;
      event.preventDefault();
      openDocument(pin.dataset.v263Doc);
    });
  };

  const previousReports = v104Reports;
  v104Reports = function() {
    previousReports();
    const select = document.getElementById('r104Type');
    if (!select) return;
    if (!select.querySelector('option[value="lost263"]')) select.add(new Option(reportTitle, 'lost263'));
    const previousChange = select.onchange;
    select.onchange = function() {
      if (select.value !== 'lost263') return previousChange?.call(this);
      const filters = document.getElementById('r104Filters');
      const body = document.getElementById('r104Body');
      if (filters && body) lostReport(filters, body);
    };
  };

  window.v263DocPin = docPin;
  window.v263LostEntries = lostEntries;
  window.v263AttachLostDocument = attachDocument;
  window.v263OpenLostDocument = openDocument;
  window.v263LostHistoryHtml = lostHistoryHtml;
  window.v263LostBooksHtml = lostBooksHtml;
  window.v263BindLostBooks = bindLostBooks;
})();
