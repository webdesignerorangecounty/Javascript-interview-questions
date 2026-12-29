function kthSmallestMatrix(mat, k) {
  return mat.flat().sort((a, b) => a - b)[k - 1];
}

module.exports = { kthSmallestMatrix };
