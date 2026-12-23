(() => {
  if (window.__uxiaSidebarTabs) return;
  window.__uxiaSidebarTabs = true;

  const activeTab = () => document.querySelector('#navbar .nav-tabs-item[data-active]')?.href;
  let previousTab = activeTab();

  // Mintlify unmounts descendants of closed groups but remembers their state.
  // Reset those descendants the first time their parent opens after a tab switch.
  function resetChildren(event) {
    const button = event.currentTarget;
    if (button.getAttribute('aria-expanded') === 'false') {
      requestAnimationFrame(() => resetGroups(button.closest('li')));
    }
  }

  function resetGroups(root) {
    if (!root?.isConnected) return;
    const buttons = root.querySelectorAll(':scope li > button[aria-expanded]');
    // Close children first, using the native controls to keep ARIA and UI in sync.
    for (const button of [...buttons].reverse()) {
      if (button.getAttribute('aria-expanded') === 'true') button.click();
      button.addEventListener('click', resetChildren, { once: true });
    }
  }

  window.addEventListener('mintlify:navigate', () => {
    const tab = activeTab();
    if (!tab || tab === previousTab) return;
    previousTab = tab;
    document.querySelectorAll('#sidebar .sidebar-group, #mobile-nav .sidebar-group').forEach(resetGroups);
  });
})();
