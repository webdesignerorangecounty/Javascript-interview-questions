function minMeetingRooms(intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b),
    ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let rooms = 0,
    e = 0;
  for (const s of starts) {
    if (s < ends[e]) rooms++;
    else e++;
  }
  return rooms;
}

module.exports = { minMeetingRooms };
