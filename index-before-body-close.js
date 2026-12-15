/* Add this script immediately before </body> in index.html */
<script>
(() => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' })
        .catch(error => console.error('PWA service worker registration failed:', error));
    });
  }

  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (document.getElementById('sic-install-app')) return;
    const button = document.createElement('button');
    button.id = 'sic-install-app';
    button.type = 'button';
    button.textContent = 'Install app';
    button.setAttribute('aria-label', 'Install STAY IN CONTROL');
    button.style.cssText = 'position:fixed;z-index:30;right:18px;bottom:calc(88px + env(safe-area-inset-bottom,0px));border:0;border-radius:999px;padding:12px 18px;background:#286b5b;color:#fff;font:600 14px system-ui;box-shadow:0 6px 22px rgba(10,25,18,.2)';
    button.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      button.remove();
    });
    document.body.appendChild(button);
  });

  window.addEventListener('appinstalled', () => {
    const button = document.getElementById('sic-install-app');
    if (button) button.remove();
    installPrompt = null;
  });
})();
</script>
