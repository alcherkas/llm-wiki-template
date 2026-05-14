document$.subscribe(() => {
  const key = "wiki-progress";
  const state = JSON.parse(localStorage.getItem(key) || "{}");
  const path = location.pathname;

  document
    .querySelectorAll("li.task-list-item input[type=checkbox]")
    .forEach((cb, i) => {
      const id = `${path}#${i}`;
      cb.disabled = false;
      if (state[id]) cb.checked = true;
      cb.addEventListener("change", () => {
        state[id] = cb.checked;
        localStorage.setItem(key, JSON.stringify(state));
      });
    });
});
