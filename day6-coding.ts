//given an array of numbers nums and a target, return the indices (positions) of the two numbers that add up to target. There's exactly one answer, and you can't use the same element twice
function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();    // number → index
    for (let i = 0; i < nums.length; i++) {
      const num = nums[i]!;
      const complement = target-num;
      if (seen.has(complement)) {
        return [seen.get(complement)!, i];
      }
      seen.set(num,i);
    }
    return [];   // no pair found (LeetCode guarantees there is one)
  }
  
  console.log(twoSum([2, 7, 11, 15], 9));   // [0, 1]
  console.log(twoSum([3, 2, 4], 6));        // [1, 2]
  console.log(twoSum([3, 3], 6));           // [0, 1]


  //Brute force is O(n²). I use a hash map of value to index, and check whether target minus the current number is already in it. That's one pass, O(n)