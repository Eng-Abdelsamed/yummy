export const dom = (function () {
  const isNode = v => v instanceof Node;
  const toNodeList = v => {
    if (!v) return [];
    if (isNode(v)) return [v];
    if (typeof v === 'string') return Array.from(document.querySelectorAll(v));
    if (NodeList.prototype.isPrototypeOf(v) || Array.isArray(v)) return Array.from(v);
    return [];
  };

  function select(selector, root = document) {
    return root.querySelector(selector);
  }
  function selectAll(selector, root = document) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  function on(target, eventName, handler, options) {
    if (typeof target === 'string') {
      const nodes = selectAll(target);
      nodes.forEach(n => n.addEventListener(eventName, handler, options));
      return () => nodes.forEach(n => n.removeEventListener(eventName, handler, options));
    } else {
      const nodes = toNodeList(target);
      nodes.forEach(n => n.addEventListener(eventName, handler, options));
      return () => nodes.forEach(n => n.removeEventListener(eventName, handler, options));
    }
  }

  function off(target, eventName, handler, options) {
    toNodeList(target).forEach(n => n.removeEventListener(eventName, handler, options));
  }

  function addClass(target, cls) { toNodeList(target).forEach(n => n.classList.add(cls)); }
  function removeClass(target, cls) { toNodeList(target).forEach(n => n.classList.remove(cls)); }
  function toggleClass(target, cls) { toNodeList(target).forEach(n => n.classList.toggle(cls)); }

  function setHTML(target, html) { toNodeList(target).forEach(n => n.innerHTML = html); }
  function setText(target, text) { toNodeList(target).forEach(n => n.textContent = text); }

  function show(target, displayStyle = '') {
    toNodeList(target).forEach(el => {
      el.classList.remove('hidden');
      el.classList.add('visible');
      if (displayStyle) el.style.display = displayStyle;
    });
  }

  function hide(target) {
    toNodeList(target).forEach(el => {
      el.classList.remove('visible');
      el.classList.add('hidden');
    });
  }

  function createFromHTML(htmlString) {
    const t = document.createElement('template');
    t.innerHTML = htmlString.trim();
    return t.content.firstChild;
  }

  return { select, selectAll, on, off, addClass, removeClass, toggleClass, setHTML, setText, show, hide, createFromHTML };
})();
