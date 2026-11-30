import { plotlyDarkLayout, plotlyLightLayout } from './theme.js';

window.addEventListener('load', () => {
  if (!window.Plotly) return;

  const theme = document.documentElement.dataset.theme === 'dark' ? plotlyDarkLayout : plotlyLightLayout;
  for (const code of document.querySelectorAll('pre > code.language-plotly')) {
    const { data, layout = {} } = JSON.parse(code.textContent);
    const chart = document.createElement('div');
    code.parentElement.after(chart);
    code.parentElement.classList.add('hidden');
    window.Plotly.react(chart, data, {
      ...layout,
      template: { ...theme, ...layout.template },
    });
  }
}, { once: true });
