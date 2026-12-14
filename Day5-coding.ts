//find second larget number from an array
function secondLargest(nums: number[]): number | null {
    let largest = -Infinity;
    let second = -Infinity;
    for (const n of nums) {
      if (n > largest) {
        second = largest;      // the old largest moves down
        largest =n;
      } else if (n > second && n !== largest) {
        second = n;
      }
    }
    return second === -Infinity ? null : second;
  }
   console.log(secondLargest([10, 5, 8, 20, 15]))   // 15
   console.log(secondLargest([5, 5, 3]))            // 3   ← duplicates of the largest don't count
   console.log(secondLargest([7]))                 // null (no second number)



   //you're given n distinct numbers taken from the range 0 to n. Exactly one number from that range is missing. Return it.
   function missingNumber(nums: number[]): number {
    const n = nums.length;
    const expected = n * (n + 1) / 2;
    const actual = nums.reduce((sum, x) => sum + x, 0);
    return expected - actual;
  }
  
  console.log(missingNumber([3, 0, 1]));                     // 2
  console.log(missingNumber([0, 1]));                        // 2
  console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));   // 8