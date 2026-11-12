
//// Reverse a string without using .reverse()
function reverse(sentence:string):string{
 let result="";
 for(let i=sentence.length-1;i>=0;i--){
    result+=sentence[i];
 }
return result;
}
console.log(reverse("Apple"));
console.log(reverse("QA"));
console.log(reverse("")); 


// Check if a string is a palindrome (ignore case and spaces)
function ispalindrome(str:string):boolean{
const cleaned=str.toLowerCase().replaceAll(" ","");    
return cleaned === reverse(cleaned);
  }
console.log(ispalindrome("MADAM"));
console.log(ispalindrome("Apple"));


//Reverse String: you get an array of characters (string[]), and must reverse it in place: change the same array, return nothing, and use no new array.
function reverseString(s: string[]): string[] {
    let left=0;
    let right=s.length-1;
    while(left<right){
        const temp=s[left]!;
        s[left]=s[right]!;
        s[right]=temp;
        left++;
        right--;
    }
  return s;
}
console.log(reverseString(["a","b","c","d"]));


//Valid Palindrome using pointers
function isPalindrome(s: string): boolean {
    const cleaned=s.toLowerCase().replace(/[^a-z0-9]/g, "");
    let left=0;
    let right=cleaned.length-1;
    while(left<right)
    {
        if(cleaned[left]!==cleaned[right]) return false;
        left++;
        right--;
    } 
  return true;
}
console.log(isPalindrome("MADAM"));


