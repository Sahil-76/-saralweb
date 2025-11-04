/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: Sort by start time
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  // Step 2: Initialize first range
  let [currentStart, currentEnd] = sorted[0];
  const merged = [];

  // Step 3: Merge overlapping, touching, or near ranges
  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];

    if (start <= currentEnd || start - currentEnd < threshold) {
      // Merge
      currentEnd = Math.max(currentEnd, end);
    } else {
      // Push current and start new one
      merged.push([currentStart, currentEnd]);
      currentStart = start;
      currentEnd = end;
    }
  }

  // Step 4: Push the last range
  merged.push([currentStart, currentEnd]);

  return merged;
};

module.exports = { mergeTimeRanges };
