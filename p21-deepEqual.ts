function deepEqual(a: any, b: any): boolean {
    if(a===b)
        return true;
    else if (typeof a!=='object' || typeof b!=='object' ||a ===null || b===null)
        return false;
    else if(Array.isArray(a)!==Array.isArray(b))
        return false;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
        if (!deepEqual(a[key], b[key])) return false;
      }
      return true;
    }


  console.log(deepEqual(1, 1));                                  // true
  console.log(deepEqual('a', 'b'));                              // false
  console.log(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 }));        // true  (key order doesn't matter)
  console.log(deepEqual({ a: 1 }, { a: 1, b: 2 }));              // false (different number of keys)
  console.log(deepEqual({ user: { city: 'Delhi' } }, { user: { city: 'Delhi' } }));  // true (nested)
  console.log(deepEqual([1, 2, 3], [1, 2, 3]));                  // true
  console.log(deepEqual([1, 2], [2, 1]));                        // false (array order matters)
  console.log(deepEqual(null, {}));                              // false