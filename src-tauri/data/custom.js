window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});const hookClick = async (e) => {
  const origin = e.target.closest('a');
  const isBaseTargetBlank = document.querySelector(
    'head base[target="_blank"]'
  );

  console.log('origin', origin, isBaseTargetBlank);

  if (
    (origin && origin.href && origin.target === '_blank') ||
    (origin && origin.href && isBaseTargetBlank)
  ) {
    e.preventDefault();
    console.log('handle origin', origin);

    const url = origin.href;
    const WebviewWindow =
      window.__TAURI__?.webviewWindow?.WebviewWindow ||
      window.__TAURI__?.window?.WebviewWindow;

    if (WebviewWindow) {
      const label =
        'pp-win-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);

      const win = new WebviewWindow(label, {
        url,
        title: new URL(url).hostname,
        icon: 'icons/icon.png',
        width: 1280,
        height: 860,
        minWidth: 900,
        minHeight: 600,
        resizable: true,
        center: true
      });

      win.once('tauri://error', () => {
        window.open(url, '_blank');
      });
    } else {
      window.open(url, '_blank');
    }
  } else {
    console.log('not handle origin', origin);
  }
};

document.addEventListener('click', hookClick, true);
