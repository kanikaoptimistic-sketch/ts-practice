# Week 1 notes: TypeScript basics

1. **Type inference:** TypeScript guesses the type from the value, so `let count = 5` is already a `number` and I don't need to write `: number`. I still write types on function parameters and return values.


2. **Union and literal types:** A union (string | number) means the value can be one type or the other
A literal type ("pass" | "fail") means the value must be exactly one of these strings, and any other string is an error.


3. **type vs interface:**  type cannot be re-opened to add new properties vs an interface which is always extendable,type can describe unions ("pass" | "fail"), which an interface can't. Rule of thumb: use interface for object shapes and type for unions.


4.**any vs unknown:** any switches off type checking. You can call anything on it, and mistakes crash at runtime
unknown makes you check the type first before using it.
let a: any = 5;      a.toUpperCase();   // no error now, crashes when run
let u: unknown = 5;  u.toUpperCase();   // ❌ TypeScript error: check first
if (typeof u === "string") u.toUpperCase();  // ✅ allowed after checking


5. **enum vs string union:** enum SeverityEnum { Critical = "critical", Major = "major" }   // used as SeverityEnum.Critical
type Severity = "critical" | "major" | "minor";                // used as "critical"
An enum creates an extra object in the compiled code


6. **Optional and default parameters:** So here basically ?in lastName?: says that last name is optional and percent = 10 means that by default the value of percentage is equal to 10
One extra fact: a parameter with a default value is automatically optional.


7. **=== vs ==:**  === (strict equality) compares value and type, with no conversion.
== converts types first, which causes surprises: 5 == "5" is true, and 0 == "" is true.
Always use ===


8. **const vs let:** const is used when the value assigned to a constant is never going to change, howver let is used when the assigned value to a vaiable can be changed


9. **Record<K, V>:** Record<Severity, number> This basically means we need to count the bugs based on the different severity types eg Minor Major etc
Record<K, V> is an object type whose keys are K and whose values are V. With Record<Severity, number>, TypeScript makes sure the object has every severity as a key (critical, major, minor), each with a number value


10. **Why `!` with noUncheckedIndexedAccess:**TypeScript treats s[i] as string | undefined, because the index might be outside the array. The ! tells TypeScript "I know this index exists". It's safe in two pointers because left and right always stay inside the array. Otherwise, check with if (x !== undefined) instead.















