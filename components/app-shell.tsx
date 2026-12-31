'use client';
import { useEffect, useState } from 'react';
type InstallEvent = Event & { prompt: () => Promise<void> };
export function AppShell() {
  const [install, setInstall] = useState<InstallEvent>();
  useEffect(() => {
    if (
      process.env.NODE_ENV !== 'production' ||
      !('serviceWorker' in navigator) ||
      !window.isSecureContext
    )
      return;
    const ready = (event: Event) => {
      event.preventDefault();
      setInstall(event as InstallEvent);
    };
    const clear = () => setInstall(undefined);
    window.addEventListener('beforeinstallprompt', ready);
    window.addEventListener('appinstalled', clear);
    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .catch(() => console.warn('Offline access unavailable'));
    return () => {
      window.removeEventListener('beforeinstallprompt', ready);
      window.removeEventListener('appinstalled', clear);
    };
  }, []);
  if (!install) return null;
  return (
    <div className="installStudio">
      <button
        type="button"
        onClick={() => {
          void install.prompt();
          setInstall(undefined);
        }}
      >
        Install studio app
      </button>
    </div>
  );
}
