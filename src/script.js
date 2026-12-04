function reveal() {
  document.body.classList.add("loaded");
  try {
    sessionStorage.seen = "1";
  } catch (e) {}
}

addEventListener("load", () => {
  document.fonts.ready.then(() => setTimeout(reveal, Math.max(0, 900 - performance.now())));
});

setTimeout(reveal, 4000);