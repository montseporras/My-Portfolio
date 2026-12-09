// Types the name in the hero, one key at a time.
(() => {
  const title = document.querySelector(".hero h1");
  if (!title || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const name = title.textContent.trim();
  const typed = document.createElement("span");
  const rest = document.createElement("span"); // invisible, keeps the space so nothing jumps
  typed.className = "typed";
  rest.className = "untyped";
  typed.setAttribute("aria-hidden", "true");
  rest.setAttribute("aria-hidden", "true");
  rest.textContent = name;
  title.setAttribute("aria-label", name);
  title.classList.add("is-typing");
  title.replaceChildren(typed, rest);

  let length = 0;
  const type = () => {
    length += 1;
    typed.textContent = name.slice(0, length);
    rest.textContent = name.slice(length);
    // uneven rhythm, like a real keyboard, with a longer pause between words
    if (length < name.length) setTimeout(type, name[length - 1] === " " ? 320 : 80 + Math.random() * 110);
  };

  setTimeout(type, 600);
})();
