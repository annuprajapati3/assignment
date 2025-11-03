const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];
  const sorted = ranges.sort((a, b) => a[0] - b[0]);

  const ans = [];
  let [Start, End] = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    if (nextStart <= End + threshold) {
      End = Math.max(End, nextEnd);
    } else {
      ans.push([Start, End]);
      [Start, End] = [nextStart, nextEnd];
    }
  }

  
  ans.push([Start, End]);

  return ans;
};

module.exports = {
  mergeTimeRanges
};
