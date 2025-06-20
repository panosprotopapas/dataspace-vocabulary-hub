// See https://stackoverflow.com/questions/400212/how-do-i-copy-to-the-clipboard-in-javascript
export function copyToClipboard(str: string): Promise<void> {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(str);
  } else {
    // fallback
    const el = document.createElement('textarea');
    el.value = str;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    return Promise.resolve();
  }
}
