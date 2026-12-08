(() => {
  const basicContainer = document.querySelector("#basicChips");
  const basicCount = document.querySelector("#basicCount");
  const selectedContainer = document.querySelector("#selectedChips");
  const selectedCount = document.querySelector("#selectedCount");
  const emptySelection = document.querySelector("#emptySelection");
  const premiumContainer = document.querySelector("#premiumChips");
  const selectedTopics = new Set();

  function updateBasicCount() {
    const count = basicContainer.querySelectorAll('[aria-pressed="true"]').length;
    basicCount.textContent = `${count} / 6 selected`;
  }
  basicContainer.addEventListener("click", event => {
    const chip = event.target.closest(".basic-chip");
    if (!chip) return;
    const active = chip.getAttribute("aria-pressed") === "true";
    chip.setAttribute("aria-pressed", String(!active));
    updateBasicCount();
  });

  function renderSelectedChips() {
    selectedContainer.replaceChildren();
    selectedTopics.forEach(topic => {
      const chip = document.createElement("span");
      chip.className = "selected-chip";
      chip.dataset.selectedChip = topic;
      const label = document.createElement("span");
      label.textContent = topic;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove-chip";
      remove.setAttribute("aria-label", `Remove ${topic}`);
      remove.textContent = "×";
      chip.append(label, remove);
      selectedContainer.append(chip);
    });
    selectedCount.textContent = `${selectedTopics.size} SELECTED`;
    emptySelection.hidden = selectedTopics.size > 0;
    premiumContainer.querySelectorAll(".premium-chip").forEach(chip => {
      const active = selectedTopics.has(chip.dataset.chip);
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
      chip.querySelector(".chip-action").textContent = active ? "✓" : "+";
    });
  }

  premiumContainer.addEventListener("click", event => {
    const chip = event.target.closest(".premium-chip");
    if (!chip) return;
    const topic = chip.dataset.chip;
    if (selectedTopics.has(topic)) selectedTopics.delete(topic);
    else selectedTopics.add(topic);
    renderSelectedChips();
  });

  selectedContainer.addEventListener("click", event => {
    const removeButton = event.target.closest(".remove-chip");
    if (!removeButton) return;
    const chip = removeButton.closest(".selected-chip");
    if (!chip || chip.classList.contains("is-removing")) return;
    const topic = chip.dataset.selectedChip;
    chip.classList.add("is-removing");
    window.setTimeout(() => {
      selectedTopics.delete(topic);
      renderSelectedChips();
    }, 220);
  });

  updateBasicCount();
  renderSelectedChips();
})();