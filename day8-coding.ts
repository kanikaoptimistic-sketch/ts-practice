//Problem: print the numbers from 1 to 100, but:

//for multiples of 3, print "Fizz" instead of the number;
//for multiples of 5, print "Buzz";
//for multiples of both 3 and 5, print "FizzBuzz".
function fizzBuzz():void{
for(let i=1;i<=100;i++)
{
 if(i%3===0 && i%5===0)
 {
    console.log("FizzBuzz");
 }
 else if(i%5===0)
 {
    console.log("Buzz");
 }
 else if(i%3===0)
 {
    console.log("Fizz");
 }
 else
 {
    console.log(i);
 }
}
}
fizzBuzz();


//merge two sorted arrays with two pointers
function mergeSorted(a: number[], b: number[]): number[] {
    const result: number[] = [];
    let i = 0;   // pointer for a
    let j = 0;   // pointer for b
  
    // 1. While both arrays have elements left, take the smaller one
    while (i < a.length && j < b.length) {
      if (a[i]! <= b[j]!) {
        result.push(a[i]!);
        i++;
      } else {
        result.push(b[j]!);
        j++;
      }
    }
  
    // 2. One array has run out, so add the rest of the other
    while (i < a.length) {
      result.push(a[i]!);
      i++;
    }
    while (j < b.length) {
      result.push(b[j]!);
      j++;
    }
  
    return result;
  }
  
  console.log(mergeSorted([1, 3, 5], [2, 4, 6]));  // [1, 2, 3, 4, 5, 6]
  console.log(mergeSorted([1, 2], [3, 4, 5]));     // [1, 2, 3, 4, 5]
  console.log(mergeSorted([], [1, 2]));            // [1, 2]


  //I keep two pointers, one at the start of each array, and an empty result array. I compare the elements at the two pointers, push the smaller one into the result, and move that pointer forward. When one array runs out, I add whatever is left in the other, since it's already sorted. Each element is visited once, so it's O(n + m), faster than joining the arrays and sorting again.