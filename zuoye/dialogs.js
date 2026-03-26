window.createDialogSystem = function createDialogSystem(config) {
  const { toastEl, sheetEl, sheetContentEl } = config;
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  function closeSheet() {
    sheetEl.classList.remove("show");
  }

  function openSheet(title, content) {
    sheetContentEl.innerHTML = `
      <div class="section-head">
        <h3 class="section-title" style="font-size:18px">${title}</h3>
        <button class="tool-btn" id="closeSheetBtn">×</button>
      </div>
      <div class="subtle">${content}</div>
    `;
    sheetEl.classList.add("show");
    const closeBtn = document.getElementById("closeSheetBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeSheet);
  }

  function bindGlobalSearch(getKeyword, onEmpty, onSearch) {
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      if (document.activeElement?.id !== "globalSearchInput") return;
      const keyword = getKeyword().trim();
      if (!keyword) {
        onEmpty();
        return;
      }
      onSearch(keyword);
    });
  }

  return {
    showToast,
    openSheet,
    closeSheet,
    bindGlobalSearch,
  };
};
