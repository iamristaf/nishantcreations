// Runs before React hydrates — prevents white flash on dark mode
export function ThemeScript() {
  const script = `
    (function() {
      try {
        var stored = localStorage.getItem('nc-theme');
        if (stored === 'dark') {
          document.documentElement.classList.add('dark');
        } else if (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          document.documentElement.classList.add('dark');
        }
      } catch(e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}