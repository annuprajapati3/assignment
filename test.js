const { mergeTimeRanges } = require('./my-module.js');

const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold1 = 200;
console.log(mergeTimeRanges(ranges1, threshold1));
// Expected: [ [1000, 2000], [2500, 4100], [8000, 9500] ]

