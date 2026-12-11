// The original scripts use synchronous getItem during initialization. Start them
// only after the remote snapshot has loaded, preserving their original order.
(async () => {
  const root = document.getElementById('appRoot');
  root.textContent = 'Loading saved data…';
  try {
    await Promise.all([cmStorage.ready, cmAuth.ready]);
    root.textContent = '';
    const scripts = [];
    for (let i = 1; i <= 28; i++) {
      const path = '/js/original-' + String(i).padStart(2, '0') + '.js';
      scripts.push(new Promise((resolve, reject) => {
        const script = document.createElement('script');
        // Ordered execution with concurrent downloads avoids 28 network waterfalls.
        script.async = false;
        script.src = path;
        script.onload = resolve;
        script.onerror = () => reject(new Error('Could not load ' + path));
        document.body.append(script);
      }));
    }
    await Promise.all(scripts);
    const script = document.createElement('script');
    script.src = '/js/session.js';
    document.body.append(script);
  } catch (error) {
    if (!document.getElementById('cmStorageError')) root.textContent = error.message;
  }
})();
