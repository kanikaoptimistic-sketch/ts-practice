//flatten a nested array
//I loop through the items. Numbers go straight into the result; for nested arrays, I call the same function recursively and spread its output into the result. It handles any depth, and each element is visited once, so it's O(n)
type Nested = number | Nested[];

function flatten(arr: Nested[]): number[] {
  const result: number[] = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));   // inner array → flatten it (recursion), add its numbers
    } else {
      result.push(item);               // a plain number → add it
    }
  }

  return result;
}

console.log(flatten([1, [2, 3], 4]));             // [1, 2, 3, 4]
console.log(flatten([1, [2, [3, [4, 5]]], 6]));   // [1, 2, 3, 4, 5, 6]
console.log(flatten([]));                         // []


//write a function that takes a list of objects and a key, and groups the objects by that key's value
//I loop once through the items, read the key's value as the group name, create an empty array the first time I see a group, and push each item into its group. It's generic, with K extends keyof T, so it works on any object type and TypeScript rejects keys that don't exist. It runs in O(n).
function groupBy<T, K extends keyof T>(items: T[], key: K): Record<string, T[]> {
    const groups: Record<string, T[]> = {};
  
    for (const item of items) {
      const groupName = String(item[key]);        // e.g. "high"
  
      if (!groups[groupName]) {                   // 1. no array for this group yet?
        groups[groupName] = [];                   //    → create an empty one
      }
      groups[groupName]!.push(item);              // 2. add the item to its group
    }
  
    return groups;
  }
  
  const bugs = [
    { id: 1, title: 'Login fails',      severity: 'high' },
    { id: 2, title: 'Typo on footer',   severity: 'low'  },
    { id: 3, title: 'Cart badge wrong', severity: 'high' },
  ];
  
  console.log(groupBy(bugs, 'severity'));