//Count how often each character appears
function charCount(str: string): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const ch of str) {
      counts[ch] = (counts[ch] ?? 0) + 1;
    }
    return counts;
  }
  console.log(charCount("Helllooo"));
  console.log(charCount(" "));
  console.log(charCount(""));
  console.log(charCount("aAa"));


  //Count how often each character appears, before it convert all characters to lowercase
  //Interview tip: when given a counting problem, ask before coding: "Should uppercase and lowercase count as the same? Should spaces count?" Clarifying requirements is a QA strength, and interviewers notice it.
  //Count how often each character appears
function charCountagain(str: string): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const ch of str.toLowerCase()) {
      counts[ch] = (counts[ch] ?? 0) + 1;
    }
    return counts;
  }
  console.log(charCountagain("aAa"));


  //The first non-repeating character
  //Two passes: first count every character, then scan the string again in order and return the first one with a count of 1. Time is O(n)
  function firstUnique(str: string): string | null {
    const counts = charCount(str);
    for (const ch of str) {
        if (counts[ch] === 1) {
            return ch;
          }
    }
    return null;
}

  
  console.log(firstUnique("swiss"));     // w
  console.log(firstUnique("aabb"));      // null
  console.log(firstUnique("qa lead"));   // q
  console.log(firstUnique(""));          // null


  //return the position (index), not the character.
  //if there's no unique character, return -1 instead of null.
  function firstUniqChar(s: string): number {
    const counts = charCount(s);
    for (let i = 0; i < s.length; i++) {
      if (counts[s[i]!] === 1) {     // the character at position i
        return i;                // the position, not the character
      }
    }
    return -1;
  }
  
  console.log(firstUniqChar("leetcode"));      // 0
  console.log(firstUniqChar("loveleetcode"));  // 2
  console.log(firstUniqChar("aabb"));          // -1



//take an array of unknown JSON objects, keep the valid bugs, and print each invalid one with the reason it was rejected
//I wrote a validator for incoming test data: each record is checked against rules in order, and invalid ones are logged with the exact reason, so bad data fails fast with a clear message instead of breaking a test later.
type Severity = "critical" | "major" | "minor";
type Bug = { id: string; severity: Severity };

const SEVERITIES = ["critical", "major", "minor"];

function getInvalidReason(x: unknown): string | null {
  if (typeof x !== "object" || x === null) return "not an object";
  if (!("id" in x)) return "missing id";
  if (typeof x.id !== "string") return "id must be a string";
  if (!("severity" in x)) return "missing severity";
  if(typeof x.severity!=="string") return "severity must be a string";
  if (!SEVERITIES.includes(x.severity)) return `severity "${x.severity}" is not allowed`;
  return null;   // no problems found: valid
}

const input: unknown[] = [
  { id: "BUG-1", severity: "critical" },
  { id: "BUG-2", severity: "blocker" },
  { severity: "major" },
  { id: 42, severity: "minor" },
  "not a bug",
  null,
  { id: "BUG-3", severity: "minor" },
  { id: "BUG-4" },                    
{ id: "BUG-5", severity: 99 },       
];

const validBugs: Bug[] = [];

for (const item of input) {
  const reason = getInvalidReason(item);
  if (reason === null) {
    validBugs.push(item as Bug);
  } else {
    console.log("Rejected:", JSON.stringify(item), "→", reason);
  }
}

console.log(`Valid bugs: ${validBugs.length}`, validBugs);


  
  