(() => {
  'use strict';
  const normalize = (s) => (s || '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
  const labels = {
    block: /^(?:bloco de codigo(?: de varias linhas)?|codigo em bloco|code block|multi[- ]line code block|monospace block)(?:\s*\(.*\))?$/,
    inline: /^(?:codigo(?: em linha| inline)?|code|inline code|monospace|monoespacado)(?:\s*\(.*\))?$/
  };
  const selector = 'button, [role="button"]';
  function visible(el) {
    return el.getClientRects().length > 0 &&
      getComputedStyle(el).visibility !== 'hidden' &&
      !el.disabled && el.getAttribute('aria-disabled') !== 'true';
  }
  function matches(el, pattern) {
    return ['aria-label', 'data-tooltip', 'data-tooltip-text', 'title', 'mattooltip']
      .some(attr => pattern.test(normalize(el.getAttribute(attr))));
  }
  function findButton(editor, pattern) {
    // Search the nearest ancestor containing a matching toolbar control.
    for (let root = editor.parentElement; root && root !== document.body; root = root.parentElement) {
      const candidates = [...root.querySelectorAll(selector)].filter(el => visible(el) && matches(el, pattern));
      if (candidates.length === 1) return candidates[0];
      if (candidates.length > 1) return null;
    }
    return null;
  }
  const formatting = /^(?:(?:mostrar|abrir|exibir) (?:as )?(?:opcoes de )?formatacao|opcoes de formatacao|formatacao(?: de texto)?|formatar(?: texto)?|formatting options|show formatting(?: options)?|format(?: text|ting)?)(?:\s*\(.*\))?$/;
  let busy = false;
  document.addEventListener('keydown', async (event) => {
    if (event.ctrlKey || !event.altKey || event.shiftKey || event.metaKey || event.getModifierState('AltGraph') || event.repeat || event.isComposing || !['KeyM','KeyN'].includes(event.code)) return;
    const editor = event.target instanceof Element ? event.target.closest('[contenteditable="true"], [contenteditable="plaintext-only"]') : null;
    if (!editor || !editor.isContentEditable) return;
    const selection = document.getSelection();
    if (!selection || !selection.rangeCount || !editor.contains(selection.anchorNode) || !editor.contains(selection.focusNode)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (busy) return;
    busy = true;
    const range = selection.getRangeAt(0).cloneRange();
    const pattern = labels[event.code === 'KeyM' ? 'inline' : 'block'];
    try {
      let button = findButton(editor, pattern);
      if (!button) {
        const toggle = findButton(editor, formatting);
        if (toggle) {
          toggle.click();
          for (let i = 0; i < 15 && !button; i++) {
            await new Promise(resolve => setTimeout(resolve, 40));
            button = findButton(editor, pattern);
          }
        }
      }
      if (!button || !editor.isConnected || !editor.contains(range.startContainer) || !editor.contains(range.endContainer)) {
        console.info('[Chat Code Shortcuts] Botão não encontrado ou seleção indisponível. Abra a barra de formatação manualmente e tente novamente.');
        return;
      }
      // Do not steal focus if the user has moved to a different editor.
      const active = document.activeElement;
      if (active && active !== document.body && active.closest('[contenteditable="true"]') && !editor.contains(active)) return;
      editor.focus({preventScroll:true});
      selection.removeAllRanges();
      selection.addRange(range);
      button.click();
    } finally { busy = false; }
  }, true);
})();
