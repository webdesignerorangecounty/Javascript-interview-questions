function middleNodeVal(head) {
  let s = head,
    f = head;
  while (f && f.next) {
    s = s.next;
    f = f.next.next;
  }
  return s ? s.val : null;
}

module.exports = { middleNodeVal };
