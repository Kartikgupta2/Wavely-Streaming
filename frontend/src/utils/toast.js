export const toast = (m, type = 'info') => window.dispatchEvent(new CustomEvent('wv-toast', { detail: { m, type } }));
