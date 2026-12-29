function reverseWordsChars(s) {
  return s
    .split(' ')
    .map((w) => w.split('').reverse().join(''))
    .join(' ');
}

module.exports = { reverseWordsChars };
