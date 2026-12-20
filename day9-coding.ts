//count vowels and consonants
function countLetters(str: string): { vowels: number; consonants: number } {
    const lower = str.toLowerCase();
    let vowels = 0;
    let consonants = 0;
  
    for (const ch of lower) {
      if ("aeiou".includes(ch)) {
        vowels++;
      } else if (ch >= "a" && ch <= "z") {
        consonants++;
      }
      // anything else (space, number, symbol) is ignored
    }
  
    return { vowels, consonants };
  }
  
  console.log(countLetters("Kanika"));        // { vowels: 3, consonants: 3 }
  console.log(countLetters("Hello World!"));  // { vowels: 3, consonants: 7 }
  console.log(countLetters("123 !?"));        // { vowels: 0, consonants: 0 }


  //capitalise the first letter of each word
  function makeCapital(str: string): string {
    const arr: string[] = str.split(" ");
  
    for (let i = 0; i < arr.length; i++) {
      const word = arr[i]!;              // the current word, e.g. "hello"
      if (!word) continue;               // edge case: skip empty words ("" or double spaces)
      arr[i] = word[0]!.toUpperCase() + word.slice(1);   // "H" + "ello" → "Hello"
    }
  
    return arr.join(" ");                // put the words back together with spaces
  }
  
  console.log(makeCapital("hello playwright world"));  // Hello Playwright World
  console.log(makeCapital("kanika arora"));            // Kanika Arora
  console.log(makeCapital(""));                        // (empty string)
