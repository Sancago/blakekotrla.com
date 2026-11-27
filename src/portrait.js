// Project the mesh once. Only redraw the still image when the frame changes size.
const canvas = document.querySelector(".portrait-orbit");
const context = canvas.getContext("2d");

if (context) {
  const columns = 64;
  const rows = 18;
  const tilt = 0.94;
  const roll = -0.47;
  const copper = ["#914821", "#b96023", "#dd7426", "#f99031", "#ffab50"];
  const points = [];
  const faces = [];

  for (let u = 0; u <= columns; u++) {
    points[u] = [];
    const around = 2 * Math.PI * u / columns;
    for (let v = 0; v <= rows; v++) {
      const tube = 2 * Math.PI * v / rows;
      const radius = 0.78 + 0.27 * Math.cos(tube);
      const x = radius * Math.cos(around);
      const y = radius * Math.sin(around);
      const z = 0.27 * Math.sin(tube);
      const tiltedY = y * Math.cos(tilt) - z * Math.sin(tilt);
      points[u][v] = {
        x: 0.52 + 0.54 * (x * Math.cos(roll) - tiltedY * Math.sin(roll)),
        y: 0.45 + 0.66 * (x * Math.sin(roll) + tiltedY * Math.cos(roll)),
        depth: y * Math.sin(tilt) + z * Math.cos(tilt),
      };
    }
  }

  for (let u = 0; u < columns; u++) {
    for (let v = 0; v < rows; v++) {
      const corners = [points[u][v], points[u + 1][v], points[u + 1][v + 1], points[u][v + 1]];
      const depth = corners.reduce((sum, point) => sum + point.depth, 0) / 4;
      const light = (1 + Math.sin((v + 0.5) * 2 * Math.PI / rows + 0.7)) / 2;
      const wire = u >= 44 || u < 12;
      faces.push({ corners, depth, fill: wire ? "#262620" : copper[Math.round(light * 4)], wire });
    }
  }

  // Paint from back to front so the copper surface occludes the far side of the loop.
  faces.sort((a, b) => a.depth - b.depth);
  function drawOrbit() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    context.lineWidth = ratio * (0.4 + canvas.clientWidth / 1050);
    context.lineJoin = "round";
    for (const face of faces) {
      context.beginPath();
      const [first, ...rest] = face.corners;
      context.moveTo(first.x * width, first.y * height);
      for (const point of rest) context.lineTo(point.x * width, point.y * height);
      context.closePath();
      context.fillStyle = face.fill;
      context.fill();
      context.strokeStyle = face.wire ? "#c88549" : "#73401f";
      context.stroke();
    }
    canvas.parentElement.classList.add("has-orbit");
  }
  drawOrbit();
  if ("ResizeObserver" in window) new ResizeObserver(drawOrbit).observe(canvas);
}
