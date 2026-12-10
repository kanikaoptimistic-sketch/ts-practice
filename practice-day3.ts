import { readFileSync } from "node:fs";
import { join } from "node:path";

//1. Describe the shape of the API response
type ApiUser = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
};

type UsersPage = {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: ApiUser[];
};

// 2. Read the file as text, then turn the text into an object
const page = JSON.parse(readFileSync("users.json", "utf-8")) as UsersPage;
const apiUsers = page.data;

console.log(`Loaded ${apiUsers.length} users from page ${page.page}`);
// Loaded 6 users from page 2

//Get an array of every user's email
const userEmails=apiUsers.map(u=>u.email);
console.log(userEmails);


//Find the user whose id is 10 and print their full name (first + last). If there's no such user, print "Not found"
const user=apiUsers.find(u=>u.id===10)
if(user)
{
  console.log(`${user.first_name} ${user.last_name}`);
}
else {
  console.log("Not found");
}

//Do all emails end with @reqres.in
const allReqresEmails = apiUsers.length > 0 && apiUsers.every(u => u.email.endsWith("@reqres.in"));
console.log(allReqresEmails);


//Full names, sorted A to Z
const sortedNames = apiUsers
  .map(({ first_name, last_name }) => `${first_name} ${last_name}`)
  .sort((a, b) => a.localeCompare(b));
console.log(sortedNames);
// [ 'Byron Fields', 'George Edwards', 'Lindsay Ferguson', 'Michael Lawson', 'Rachel Howell', 'Tobias Funke' ]


//Unique email domains (map + Set)
//Take the part of each email after the @, then keep only the unique values
const emailDomains = apiUsers.map(u => u.email.split("@")[1]);
const uniqueDomains = [...new Set(emailDomains)];
console.log(uniqueDomains);   // [ 'reqres.in' ]


//Group by the first letter of the last name (reduce, which is new)
const groups: Record<string, string[]> = {};      // empty object: letter → list of names

for (const user of apiUsers) {
  const letter = user.last_name[0]!;              // first character, e.g. "L"

  if (!groups[letter]) {                          // no bucket for this letter yet?
    groups[letter] = [];                          //   → create an empty bucket
  }

  groups[letter].push(user.last_name);            // put the name into its bucket
}

console.log(groups);


//Group by the first letter of the first name
const newgroup:Record<string,string[]>={};
for(const user of apiUsers)
{
  const letter=user.first_name[0]!;
  if(!newgroup[letter])
  {
     newgroup[letter]=[];
  }
   newgroup[letter].push(user.first_name);
}
console.log(newgroup);


//verify two strings are anagrams
//Anagrams use exactly the same letters, the same number of times, in a different order
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;          // quick exit
  const sortedS = s.split("").sort().join("");
  const sortedT = t.split("").sort().join("");
  return sortedS === sortedT;
}

console.log(isAnagram("listen", "silent"));   // true
console.log(isAnagram("hello", "world"));     // false
console.log(isAnagram("ab", "abc"));          // false (different lengths)
console.log(isAnagram("", "")); 


//reverse the order of words in a sentence
function reverseWords(sentence: string): string {
  return sentence.split(" ").reverse().join(" ");
}

console.log(reverseWords("I love QA testing"));   // testing QA love I
console.log(reverseWords("hello"));               // hello
console.log(reverseWords(""));                    // (empty line)                   // "" (empty)
console.log(reverseWords("  QA   is   fun  "));   // should be "fun is QA"


//In my own words: given an array of numbers nums, return true if any value appears at least twice, and false if every value is unique.
function containsDuplicate(nums: number[]): boolean {
  const removeDuplicate=[...new Set(nums)];
  if(nums.length!==removeDuplicate.length)
  {
   return true;
  }
  else{
   return false;
  }
}

console.log(containsDuplicate([1, 2, 3, 1]));   // true
console.log(containsDuplicate([1, 2, 3, 4]));   // false


