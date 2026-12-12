
//find the duplicates in an array
//One pass with two Sets: seen tracks what I've met, and dupes collects repeats. O(n) time, O(n) space.ß
function findDuplicates(nums: number[]): number[] {
    const seen = new Set<number>();
    const dupes = new Set<number>();
    for (const n of nums) {
      if ((seen.has(n))) {
        dupes.add(n);
      } else {
        seen.add(n);
      }
    }
    return [...dupes];
  }
  console.log(findDuplicates([1, 2, 3, 2, 4, 3, 3]));   // [ 2, 3 ]
  console.log(findDuplicates([1, 2, 3]));               // []
  console.log(findDuplicates([])); 


  //remove duplicates while keeping the order
  //Sshortcut for this is can be achieved with this const unique = [...new Set(nums)];
  //We are trying with different approach as well
  function removeDuplicates(nums: number[]): number[] {
    const seen = new Set<number>();
    const result: number[] = [];
    for (const n of nums) {
      if (!seen.has(n)) {          // NOT seen before?
        seen.add(n);       // remember it
        result.push(n);     // keep it in the answer
      }
    }
    return result;
  }
  
  console.log(removeDuplicates([3, 1, 3, 2, 1, 4]));   // [ 3, 1, 2, 4 ]
  console.log(removeDuplicates([5, 5, 5]));            // [ 5 ]
  console.log(removeDuplicates([]));                   // []



  //given an array nums, move all the 0s to the end, while keeping the order of the non-zero numbers the same. You must do it in place: change the array itself, return nothing, and create no new array (just like Reverse String)
  function moveZeroes(nums: number[]): void {
        let write = 0;
      
        // Phase 1: move every non-zero number forward
        for (let i = 0; i < nums.length; i++) {
          if (nums[i] !== 0) {
            nums[write] = nums[i]!;   // ✅ move it forward, to position `write`
            write++;
          }
        }
      
        // Phase 2: fill the rest with zeros
        for (let i = write; i < nums.length; i++) {
          nums[i] = 0;
        }
      }
      
      const arr = [0, 1, 0, 3, 12];
      moveZeroes(arr);
      console.log(arr);   // [ 1, 3, 12, 0, 0 ]