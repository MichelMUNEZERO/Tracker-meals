<script>
  import { onMount } from 'svelte';
  import { localeStore } from '$lib/stores/locale.js';
  import { translate } from '$lib/i18n.js';

  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  const attributes = ['placeholder', 'aria-label', 'title'];

  function rememberText(node) {
    if (!textSources.has(node)) textSources.set(node, node.nodeValue || '');
    const source = textSources.get(node);
    const trimmed = source.trim();
    if (!trimmed) return;
    const translated = translate(localeStore.get(), trimmed);
    const start = source.indexOf(trimmed);
    const end = start + trimmed.length;
    const value = `${source.slice(0, start)}${translated}${source.slice(end)}`;
    if (node.nodeValue !== value) node.nodeValue = value;
  }

  function rememberAttributes(element) {
    for (const attribute of attributes) {
      if (!element.hasAttribute(attribute)) continue;
      let sources = attributeSources.get(element);
      if (!sources) {
        sources = {};
        attributeSources.set(element, sources);
      }
      if (!(attribute in sources)) sources[attribute] = element.getAttribute(attribute) || '';
      element.setAttribute(attribute, translate(localeStore.get(), sources[attribute]));
    }
  }

  function localize(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) rememberText(node);
    if (root.nodeType === Node.ELEMENT_NODE) rememberAttributes(root);
    root.querySelectorAll?.('*').forEach(rememberAttributes);
  }

  onMount(() => {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'characterData') rememberText(mutation.target);
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) rememberText(node);
          else if (node.nodeType === Node.ELEMENT_NODE) localize(node);
        });
      }
    });

    const stop = localeStore.subscribe(() => localize());
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    localize();

    return () => {
      stop();
      observer.disconnect();
    };
  });
</script>
