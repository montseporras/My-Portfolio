// Subtle "code rain" drawn behind the page.
(() => {
  const canvas = document.querySelector(".code-rain");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;

  const tokens = ["0", "1", "{", "}", "<", ">", "/", ";", "=", "(", ")", "[", "]", "#", "$", "&", "*", "+"];
  const colors = ["178, 149, 255", "110, 231, 200"];
  const size = 15;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  let streams = [];
  let width = 0;
  let height = 0;
  let last = 0;
  let frame = 0;

  const newStream = (x, anywhere) => {
    const length = 8 + Math.floor(Math.random() * 14);
    return {
      x,
      y: anywhere ? Math.random() * height : -Math.random() * height,
      speed: 18 + Math.random() * 42,
      color: pick(colors),
      chars: Array.from({ length }, () => pick(tokens)),
    };
  };

  const draw = (seconds) => {
    ctx.clearRect(0, 0, width, height);
    streams.forEach((stream, index) => {
      stream.y += stream.speed * seconds;
      if (Math.random() < 0.04) stream.chars[Math.floor(Math.random() * stream.chars.length)] = pick(tokens);

      stream.chars.forEach((char, i) => {
        const alpha = i === 0 ? 0.65 : 0.26 * (1 - i / stream.chars.length);
        ctx.fillStyle = `rgba(${stream.color}, ${alpha})`;
        ctx.fillText(char, stream.x, stream.y - i * size * 1.25);
      });

      if (stream.y - stream.chars.length * size * 1.25 > height) streams[index] = newStream(stream.x, false);
    });
  };

  const loop = (time) => {
    // about 30 frames per second is enough and saves battery
    if (time - last > 33) {
      draw(Math.min((time - last) / 1000, 0.05));
      last = time;
    }
    frame = requestAnimationFrame(loop);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    if (reduceMotion.matches) draw(0);
    else frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.font = `${size}px "JetBrains Mono", monospace`;
    const gap = width < 720 ? 44 : 56;
    streams = Array.from({ length: Math.ceil(width / gap) }, (_, i) => newStream(i * gap + 12, true));
    start();
  };

  let lastWidth = 0;
  window.addEventListener("resize", () => {
    // ignore height-only changes (mobile address bar)
    if (window.innerWidth !== lastWidth || window.innerHeight > height) {
      lastWidth = window.innerWidth;
      resize();
    }
  });
  reduceMotion.addEventListener("change", start);
  lastWidth = window.innerWidth;
  resize();
})();
