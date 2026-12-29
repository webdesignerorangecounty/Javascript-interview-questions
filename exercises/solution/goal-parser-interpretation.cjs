function interpretGoal(cmd) {
  return cmd.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
}

module.exports = { interpretGoal };
