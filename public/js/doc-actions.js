function setupDocActions() {
  // Resolver imágenes de /uploads/ bajo BASE_PATH en entornos como GitHub Pages
  const iconHref = document.querySelector('link[rel="icon"]')?.getAttribute('href') || '';
  const currentBase = iconHref.replace(/favicon\.svg$/, '');
  const cleanBase = currentBase.replace(/\/$/, '');
  if (cleanBase) {
    document.querySelectorAll('.markdown-body img').forEach((img) => {
      const src = img.getAttribute('src');
      if (src && src.startsWith('/uploads/')) {
        img.setAttribute('src', `${cleanBase}${src}`);
      }
    });
  }

  const copyStatus = document.getElementById('copy-status');
  const showCopiedMessage = () => {
    if (!copyStatus) return;
    copyStatus.style.display = 'block';
    setTimeout(() => {
      copyStatus.style.display = 'none';
    }, 2500);
  };

  const copyPublicBtn = document.getElementById('btn-copy-url');
  if (copyPublicBtn) {
    copyPublicBtn.addEventListener('click', async () => {
      let url = copyPublicBtn.getAttribute('data-url') || '';
      if (typeof window !== 'undefined' && window.location) {
        const rel = copyPublicBtn.getAttribute('data-relative') || '';
        url = rel ? new URL(rel, window.location.origin).href : window.location.href;
      }
      if (url) {
        await navigator.clipboard.writeText(url);
        showCopiedMessage();
      }
    });
  }

  const copyRawBtn = document.getElementById('btn-copy-raw');
  if (copyRawBtn) {
    copyRawBtn.addEventListener('click', async () => {
      let rawUrl = copyRawBtn.getAttribute('data-url') || '';
      if (typeof window !== 'undefined' && window.location) {
        const rel = copyRawBtn.getAttribute('data-relative') || '';
        rawUrl = rel ? new URL(rel, window.location.origin).href : rawUrl;
      }
      if (rawUrl) {
        await navigator.clipboard.writeText(rawUrl);
        showCopiedMessage();
      }
    });
  }
}

setupDocActions();
