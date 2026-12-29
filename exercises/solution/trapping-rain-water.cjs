function trap(height) {
  let l = 0,
    r = height.length - 1,
    lMax = 0,
    rMax = 0,
    water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      lMax = Math.max(lMax, height[l]);
      water += lMax - height[l++];
    } else {
      rMax = Math.max(rMax, height[r]);
      water += rMax - height[r--];
    }
  }
  return water;
}

module.exports = { trap };
