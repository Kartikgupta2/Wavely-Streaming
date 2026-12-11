const open = (kind, o) => new Promise((resolve) => window.dispatchEvent(new CustomEvent('wv-dialog', { detail: { kind, ...o, resolve } })));
export const askText = (o) => open('text', o);      // resolves to the text, or null if cancelled
export const askConfirm = (o) => open('confirm', o); // resolves to true / false
