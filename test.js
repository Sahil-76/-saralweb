const { mergeTimeRanges } = require('./mergeTimeRanges');

const testCases = [
  {
    name: "Merge small gap (threshold 2)",
    ranges: [[0, 5], [10, 15], [16, 20]],
    threshold: 2,
    expected: [[0, 5], [10, 20]]
  },
  {
    name: "Merge touching ranges",
    ranges: [[0, 5], [5, 10], [10, 15]],
    threshold: 0,
    expected: [[0, 15]]
  },
  {
    name: "Merge with gaps under threshold (threshold = 5)",
    ranges: [[1, 3], [8, 10], [15, 18]],
    threshold: 5,
    expected: [[1, 3], [8, 10], [15, 18]]
  },
  {
    name: "Unsorted input",
    ranges: [[5, 10], [1, 3], [3, 5]],
    threshold: 0,
    expected: [[1, 10]]
  },
  {
    name: "Empty input",
    ranges: [],
    threshold: 10,
    expected: []
  }
];

let allPassed = true;

testCases.forEach(({ name, ranges, threshold, expected }) => {
  const result = mergeTimeRanges(ranges, threshold);
  const pass = JSON.stringify(result) === JSON.stringify(expected);

  console.log(`\n🔹 ${name}`);
  console.log(`Input:`, JSON.stringify(ranges), `Threshold:`, threshold);
  console.log(`Output:`, result);
  console.log(`Expected:`, expected);
  console.log(pass ? "✅ Test Passed" : "❌ Test Failed");

  if (!pass) allPassed = false;
});

console.log("\n-------------------------------");
console.log(allPassed ? "🎉 All tests passed!" : "⚠️ Some tests failed.");
