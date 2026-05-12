const DEFAULT_IMAGE_SRC = "assets/DUT.jpg";
const WORLD_WIDTH = 40;
const WORLD_DEPTH = 28;

const DEFAULT_POINTS = [
  { id: "A", label: "Trái gần", screen: { x: 160, y: 1510 }, world: { x: 0, y: 0 } },
  { id: "B", label: "Phải gần", screen: { x: 2018, y: 1508 }, world: { x: WORLD_WIDTH, y: 0 } },
  { id: "C", label: "Phải xa", screen: { x: 1705, y: 1235 }, world: { x: WORLD_WIDTH, y: WORLD_DEPTH } },
  { id: "D", label: "Trái xa", screen: { x: 900, y: 1238 }, world: { x: 0, y: WORLD_DEPTH } },
];

const canvas = document.querySelector("#projectionCanvas");
const ctx = canvas.getContext("2d");
const coordinateLabel = document.querySelector("#coordinateLabel");
const hoverReadout = document.querySelector("#hoverReadout");
const clickReadout = document.querySelector("#clickReadout");
const pointsTable = document.querySelector("#pointsTable");
const matrixOutput = document.querySelector("#matrixOutput");
const imageInput = document.querySelector("#imageInput");
const toggleGridButton = document.querySelector("#toggleGrid");
const editModeButton = document.querySelector("#editMode");
const resetPointsButton = document.querySelector("#resetPoints");

const image = new Image();
let points = clonePoints(DEFAULT_POINTS);
let projection = null;
let showGrid = true;
let editMode = false;
let selectedPointIndex = 0;
let hoverWorld = null;
let clickWorld = null;
let pointerCanvas = null;

image.addEventListener("load", () => {
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  rebuildProjection();
  drawScene();
});

image.addEventListener("error", () => {
  drawPlaceholder();
});

image.src = DEFAULT_IMAGE_SRC;

imageInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  image.onload = () => {
    URL.revokeObjectURL(objectUrl);
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    rebuildProjection();
    drawScene();
  };
  image.src = objectUrl;
});

toggleGridButton.addEventListener("click", () => {
  showGrid = !showGrid;
  toggleGridButton.textContent = showGrid ? "Ẩn lưới" : "Hiện lưới";
  toggleGridButton.setAttribute("aria-pressed", String(showGrid));
  drawScene();
});

editModeButton.addEventListener("click", () => {
  editMode = !editMode;
  editModeButton.textContent = editMode ? "Đang hiệu chỉnh" : "Hiệu chỉnh điểm";
  editModeButton.setAttribute("aria-pressed", String(editMode));
  drawScene();
});

resetPointsButton.addEventListener("click", () => {
  points = clonePoints(DEFAULT_POINTS);
  selectedPointIndex = 0;
  hoverWorld = null;
  clickWorld = null;
  rebuildProjection();
  drawScene();
});

canvas.addEventListener("pointermove", (event) => {
  if (!projection) {
    return;
  }

  pointerCanvas = eventToCanvasPoint(event);
  hoverWorld = projection.screenToWorld(pointerCanvas.x, pointerCanvas.y);
  updateFloatingLabel(event, hoverWorld);
  updateReadouts();
  drawScene();
});

canvas.addEventListener("pointerleave", () => {
  pointerCanvas = null;
  hoverWorld = null;
  coordinateLabel.hidden = true;
  updateReadouts();
  drawScene();
});

canvas.addEventListener("click", (event) => {
  if (!projection) {
    return;
  }

  const position = eventToCanvasPoint(event);

  if (editMode) {
    points[selectedPointIndex].screen = position;
    selectedPointIndex = (selectedPointIndex + 1) % points.length;
    rebuildProjection();
  }

  clickWorld = projection.screenToWorld(position.x, position.y);
  updateReadouts();
  drawScene();
});

function rebuildProjection() {
  try {
    projection = new HomographyProjection(points);
    renderPointsTable();
    renderMatrix();
  } catch (error) {
    projection = null;
    matrixOutput.textContent = error.message;
  }
}

function drawScene() {
  if (!image.complete || !canvas.width || !canvas.height) {
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

  if (projection && showGrid) {
    drawPerspectiveGrid();
  }

  drawCalibrationPoints();

  if (pointerCanvas && projection) {
    drawPointerMarker(pointerCanvas);
  }
}

function drawPerspectiveGrid() {
  ctx.save();
  ctx.lineWidth = Math.max(1.5, canvas.width / 950);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
  ctx.shadowBlur = 3;

  for (let x = 0; x <= WORLD_WIDTH; x += 4) {
    drawProjectedPolyline([
      { x, y: 0 },
      { x, y: WORLD_DEPTH },
    ]);
  }

  for (let y = 0; y <= WORLD_DEPTH; y += 4) {
    drawProjectedPolyline([
      { x: 0, y },
      { x: WORLD_WIDTH, y },
    ]);
  }

  ctx.lineWidth = Math.max(3, canvas.width / 520);
  ctx.strokeStyle = "rgba(92, 255, 153, 0.78)";
  drawProjectedPolyline([
    { x: 0, y: 0 },
    { x: WORLD_WIDTH, y: 0 },
    { x: WORLD_WIDTH, y: WORLD_DEPTH },
    { x: 0, y: WORLD_DEPTH },
    { x: 0, y: 0 },
  ]);
  ctx.restore();
}

function drawProjectedPolyline(worldPoints) {
  ctx.beginPath();
  worldPoints.forEach((worldPoint, index) => {
    const screen = projection.worldToScreen(worldPoint.x, worldPoint.y);
    if (index === 0) {
      ctx.moveTo(screen.x, screen.y);
    } else {
      ctx.lineTo(screen.x, screen.y);
    }
  });
  ctx.stroke();
}

function drawCalibrationPoints() {
  ctx.save();
  points.forEach((point, index) => {
    const radius = index === selectedPointIndex && editMode ? 13 : 10;
    ctx.beginPath();
    ctx.arc(point.screen.x, point.screen.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = index === selectedPointIndex && editMode ? "#b3422b" : "#176f48";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.font = "700 26px Arial";
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "rgba(0, 0, 0, 0.65)";
    ctx.lineWidth = 5;
    ctx.strokeText(point.id, point.screen.x + 16, point.screen.y - 14);
    ctx.fillText(point.id, point.screen.x + 16, point.screen.y - 14);
  });
  ctx.restore();
}

function drawPointerMarker(position) {
  ctx.save();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(position.x - 12, position.y);
  ctx.lineTo(position.x + 12, position.y);
  ctx.moveTo(position.x, position.y - 12);
  ctx.lineTo(position.x, position.y + 12);
  ctx.stroke();
  ctx.restore();
}

function renderPointsTable() {
  pointsTable.innerHTML = "";

  points.forEach((point, index) => {
    const row = document.createElement("tr");
    row.className = index === selectedPointIndex ? "is-selected" : "";
    row.innerHTML = `
      <td>${point.id} - ${point.label}</td>
      <td>${formatNumber(point.screen.x, 0)}</td>
      <td>${formatNumber(point.screen.y, 0)}</td>
      <td>${formatNumber(point.world.x, 1)}</td>
      <td>${formatNumber(point.world.y, 1)}</td>
    `;
    row.addEventListener("click", () => {
      selectedPointIndex = index;
      renderPointsTable();
      drawScene();
    });
    pointsTable.append(row);
  });
}

function renderMatrix() {
  matrixOutput.textContent = projection
    .matrixRows()
    .map((row) => row.map((value) => value.toFixed(6).padStart(12, " ")).join(" "))
    .join("\n");
}

function updateFloatingLabel(event, world) {
  coordinateLabel.hidden = false;
  coordinateLabel.textContent = formatWorld(world);

  const shellRect = canvas.parentElement.getBoundingClientRect();
  const left = event.clientX - shellRect.left;
  const top = event.clientY - shellRect.top;
  const labelWidth = coordinateLabel.offsetWidth || 170;
  const clampedLeft = Math.min(Math.max(left, 8), Math.max(8, shellRect.width - labelWidth - 8));
  const clampedTop = Math.min(Math.max(top, 18), Math.max(18, shellRect.height - 18));

  coordinateLabel.style.left = `${clampedLeft}px`;
  coordinateLabel.style.top = `${clampedTop}px`;
}

function updateReadouts() {
  hoverReadout.textContent = hoverWorld ? formatWorld(hoverWorld) : "--";
  clickReadout.textContent = clickWorld ? formatWorld(clickWorld) : "--";
}

function eventToCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

function drawPlaceholder() {
  canvas.width = 1200;
  canvas.height = 720;
  ctx.fillStyle = "#e8ece8";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#1b1f1d";
  ctx.font = "28px Arial";
  ctx.fillText("Khong tim thay assets/DUT.jpg. Hay chon anh tu may.", 70, 110);
}

function clonePoints(source) {
  return source.map((point) => ({
    ...point,
    screen: { ...point.screen },
    world: { ...point.world },
  }));
}

function formatWorld(point) {
  return `X: ${formatNumber(point.x, 1)} m, Y: ${formatNumber(point.y, 1)} m`;
}

function formatNumber(value, digits) {
  return Number.isFinite(value) ? value.toFixed(digits) : "--";
}
