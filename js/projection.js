(function attachProjection(global) {
class HomographyProjection {
  constructor(correspondences) {
    if (!Array.isArray(correspondences) || correspondences.length < 4) {
      throw new Error("Can toi thieu 4 diem tuong ung de tinh homography.");
    }

    this.correspondences = correspondences;
    this.matrix = computeHomography(correspondences);
    this.inverseMatrix = invert3x3(this.matrix);
  }

  worldToScreen(x, y) {
    return applyHomography(this.matrix, x, y);
  }

  screenToWorld(x, y) {
    return applyHomography(this.inverseMatrix, x, y);
  }

  matrixRows() {
    return [
      this.matrix.slice(0, 3),
      this.matrix.slice(3, 6),
      this.matrix.slice(6, 9),
    ];
  }
}

function computeHomography(correspondences) {
  const equations = [];
  const values = [];

  for (const point of correspondences.slice(0, 4)) {
    const X = point.world.x;
    const Y = point.world.y;
    const x = point.screen.x;
    const y = point.screen.y;

    equations.push([X, Y, 1, 0, 0, 0, -x * X, -x * Y]);
    values.push(x);
    equations.push([0, 0, 0, X, Y, 1, -y * X, -y * Y]);
    values.push(y);
  }

  const h = solveLinearSystem(equations, values);
  return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
}

function solveLinearSystem(matrix, vector) {
  const n = vector.length;
  const augmented = matrix.map((row, index) => [...row, vector[index]]);

  for (let pivot = 0; pivot < n; pivot += 1) {
    let bestRow = pivot;

    for (let row = pivot + 1; row < n; row += 1) {
      if (Math.abs(augmented[row][pivot]) > Math.abs(augmented[bestRow][pivot])) {
        bestRow = row;
      }
    }

    if (Math.abs(augmented[bestRow][pivot]) < 1e-10) {
      throw new Error("Cac diem hieu chinh gan nhu suy bien, khong tinh duoc ma tran.");
    }

    [augmented[pivot], augmented[bestRow]] = [augmented[bestRow], augmented[pivot]];

    const pivotValue = augmented[pivot][pivot];
    for (let column = pivot; column <= n; column += 1) {
      augmented[pivot][column] /= pivotValue;
    }

    for (let row = 0; row < n; row += 1) {
      if (row === pivot) {
        continue;
      }

      const factor = augmented[row][pivot];
      for (let column = pivot; column <= n; column += 1) {
        augmented[row][column] -= factor * augmented[pivot][column];
      }
    }
  }

  return augmented.map((row) => row[n]);
}

function invert3x3(m) {
  const [
    a, b, c,
    d, e, f,
    g, h, i,
  ] = m;

  const determinant =
    a * (e * i - f * h) -
    b * (d * i - f * g) +
    c * (d * h - e * g);

  if (Math.abs(determinant) < 1e-12) {
    throw new Error("Ma tran homography khong kha nghich.");
  }

  return [
    (e * i - f * h) / determinant,
    (c * h - b * i) / determinant,
    (b * f - c * e) / determinant,
    (f * g - d * i) / determinant,
    (a * i - c * g) / determinant,
    (c * d - a * f) / determinant,
    (d * h - e * g) / determinant,
    (b * g - a * h) / determinant,
    (a * e - b * d) / determinant,
  ];
}

function applyHomography(matrix, x, y) {
  const denominator = matrix[6] * x + matrix[7] * y + matrix[8];

  if (Math.abs(denominator) < 1e-12) {
    return { x: Number.NaN, y: Number.NaN };
  }

  return {
    x: (matrix[0] * x + matrix[1] * y + matrix[2]) / denominator,
    y: (matrix[3] * x + matrix[4] * y + matrix[5]) / denominator,
  };
}

global.HomographyProjection = HomographyProjection;
})(window);
