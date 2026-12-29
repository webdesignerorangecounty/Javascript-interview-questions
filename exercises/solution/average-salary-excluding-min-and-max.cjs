function averageSalary(sal) {
  const min = Math.min(...sal),
    max = Math.max(...sal),
    sum = sal.reduce((a, b) => a + b, 0);
  return (sum - min - max) / (sal.length - 2);
}

module.exports = { averageSalary };
