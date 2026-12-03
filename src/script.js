addEventListener("load", () => {
  const wait = Math.max(0, 900 - performance.now());
  setTimeout(() => document.body.classList.add("loaded"), wait);
});