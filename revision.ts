//reverse a string loop from the end and build a new string
function reverseString(str:string):string{
 const n=str.length;
 let newString:string="";
 for(let i=n-1;i>=0;i--)
 {
    newString+=str[i];
 }
 return newString;
}
console.log(reverseString("QA"));
console.log(reverseString("hello")); 
console.log(reverseString(""));
console.log(reverseString("B"));  


//verify if a String is Palindrome
function isPalindrome(str:string):boolean{
    const cleaned=str.toLowerCase().replaceAll(" ","");
    return cleaned===reverseString(cleaned); 

}
console.log(isPalindrome("QA"));
console.log(isPalindrome("abba"));
console.log(isPalindrome(""));


//reverse a String using Pointers
function reverseStringWithPointers(s: string[]): void
{
    let left = 0;
    let right = s.length-1;
    while (left < right) 
    {
        const temp = s[left]!;
        s[left] = s[right]!;
        s[right] = temp;
        left++;
        right--;
    }
}
const word=["h","e","l","l","o"];
reverseStringWithPointers(word);
console.log(word);

//verify whether a sring is Palindrome or not using pointers
function isPalindromeWithPointers(s: string): boolean
{
    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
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
console.log(isPalindromeWithPointers("Hellooooooo"));
console.log(isPalindromeWithPointers("A man, a plan, a canal: Panama"));
console.log(isPalindromeWithPointers("race a car"));                     
console.log(isPalindromeWithPointers(" "));                              
console.log(isPalindromeWithPointers("A b a"));                          
console.log(isPalindromeWithPointers("ab_a"));
