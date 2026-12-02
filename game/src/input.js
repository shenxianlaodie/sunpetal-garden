// Keyboard and mouse input. The game reads this one object each frame;
// it remembers clicks as one-frame events so a click acts exactly once.

export function createInput(canvas) {
  const keys = new Set();
  const pressed = new Set();
  const mouse = { x: 0, y: 0, clicked: false, clickX: 0, clickY: 0 };

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  window.addEventListener('keydown', (event) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
      event.preventDefault();
    }
    if (!keys.has(event.key)) pressed.add(event.key);
    keys.add(event.key);
  });
  window.addEventListener('keyup', (event) => keys.delete(event.key));

  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(event);
    mouse.x = point.x;
    mouse.y = point.y;
  });
  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(event);
    mouse.x = point.x;
    mouse.y = point.y;
    mouse.clicked = true;
    mouse.clickX = point.x;
    mouse.clickY = point.y;
  });

  return {
    isDown(key) { return keys.has(key); },
    wasPressed(key) { return pressed.has(key); },
    consumeClick() {
      if (!mouse.clicked) return null;
      mouse.clicked = false;
      return { x: mouse.clickX, y: mouse.clickY };
    },
    mousePosition() { return { x: mouse.x, y: mouse.y }; },
    endFrame() { pressed.clear(); },
  };
}
