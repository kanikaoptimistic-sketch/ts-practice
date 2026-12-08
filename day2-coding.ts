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



  
  