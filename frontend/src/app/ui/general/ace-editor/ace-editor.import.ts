import ace from 'ace-builds';
import xmlMode from 'ace-builds/src-noconflict/mode-xml';
import theme from 'ace-builds/src-noconflict/theme-nord_dark';

// Use dynamic import() on this file to reduce main bundle size
export function initAce(nativeElement: HTMLElement) {
  ace.config.set('fontSize', '14px');

  const aceEditor = ace.edit(nativeElement);
  aceEditor.setTheme(theme);
  /**
   * Don't use web worker (syntax checking), as it would need to load from
   * a separate url, hard to setup in angular.
   * Basic editing is all we need anyway.
   */
  aceEditor.session.setUseWorker(false);
  aceEditor.session.setMode(new xmlMode.Mode());

  return aceEditor;
}
