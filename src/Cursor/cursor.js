(() => {
  if (
    !window.matchMedia("(hover: hover)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return; 
  }

  const ring = document.createElement("div");
  const dot = document.createElement("div");
  document.body.appendChild(ring);
  document.body.appendChild(dot);
  ring.className = "custom-cursor-ring";
  dot.className = "custom-cursor-dot";

  let mouseX = -100, mouseY = -100;
  let posX = mouseX, posY = mouseY;
  let raf;

  function lerp(start, end, amt) {
    return (1 - amt) * start + amt * end;
  }

  function moveCursor(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }

  function animate() {
    posX = lerp(posX, mouseX, 0.15);
    posY = lerp(posY, mouseY, 0.15);

    ring.style.transform = `translate3d(${posX - 14}px, ${posY - 14}px, 0)`;
    dot.style.transform = `translate3d(${posX - 4}px, ${posY - 4}px, 0)`;

    raf = requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener("mousemove", moveCursor);

  window.addEventListener("mousedown", () => {
    const ripple = document.createElement("div");
    ripple.className = "custom-cursor-ripple";
    ripple.style.top = `${mouseY - 14}px`;
    ripple.style.left = `${mouseX - 14}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 400);
  });
})();
