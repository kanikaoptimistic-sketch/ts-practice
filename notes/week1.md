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


11.Narrowing:typeof narrowing: typeof x === "string" checks the type at runtime, and TypeScript narrows x to string inside that block. Watch out: typeof null and typeof [] are both "object"


12.in and instanceof: "prop" in obj narrows plain objects by checking for a property. obj instanceof Class narrows objects made with new (e.g. Error, Date). instanceof doesn't work with types or interfaces.


13.Discriminated union:A union of object types that share one property (e.g. status or kind) with a different literal value in each. Checking that property narrows to the right type. I'd use it for API responses: { status: "ok"; data } | { status: "error"; message }
Where would you use a discriminated union in tests?"
"For API responses that can succeed or fail. With a status field as the discriminant, TypeScript forces me to handle the error case before I access the data, so my test code can't crash on a failed response."


14.Optional and readonly properties: owner?: string may be missing (it's string | undefined, so check it first). readonly id: string can't be changed after the object is created.

15.Types vs values: Types ("a" | "b", type X) are deleted at runtime, so checks inside a function must use real values, e.g. ["a", "b"].includes(x).

16.Type guard: function isBug(x: unknown): x is Bug checks the shape at runtime and tells TypeScript to narrow x to Bug when it returns true.

17.?? (nullish coalescing): x ?? 0 means "use x, or 0 if x is null or undefined". It's used to start a counter: counts[ch] = (counts[ch] ?? 0) + 1.

18:fn vs fn(): without brackets you refer to the function. With brackets, you call it. If the output shows [Function: ...], you forgot the ().

19.every on an empty array returns true, because there's nothing to fail. In a test, that means an API returning no data would pass an 'every item is valid' assertion. So I always assert the list isn't empty before using every
every on an empty array is true. In tests, assert length > 0 first, or an empty API response passes silently (a false positive).

20.reduce is powerful but harder to read than a for loop. Many senior engineers prefer a plain loop for complex logic. It's fine to say:
"I'd use reduce for simple totals; for anything complex, a for loop is clearer for the next person reading it.

21.reduce for min/max: the start value matters. Use 0 for max of positives, and Infinity for min, never a magic number like 500.

22.Destructuring: const { name, age } = user pulls properties into variables (names must match). Rename with { name: userName }, and add a default with { role = "viewer" }. Arrays go by position: const [first] = arr. In parameters, function f({ age }: User) is the same pattern as Playwright's async ({ page }) =>


23.Set and Map: new Set(arr) removes duplicates, and .size, .has(), .add() work on it. To check for duplicates: new Set(arr).size !== arr.length. new Map() is a key → value lookup with .set(), .get(), .has(), and .get() returns undefined if the key is missing

24."A closure is a function that remembers the variables from the scope where it was created, even after that outer function has returned. I've used it for things like a test-data factory that keeps a private counter, so every call generates a unique email, without exposing the counter to the rest of the code.

25:Class basics: class Bug (PascalCase) is the blueprint, and const bug = new Bug(...) (camelCase) is an instance. The constructor runs on new, and this means "this particular object". Methods are functions that belong to the class

26.Inside a class, always use this, never an outside variable name. A function with a return type must return on every path; return condition; handles both cases at once

27.Inheritance: class LoginPage extends BasePage reuses BasePage's methods. super(...) calls the parent's constructor (first, before this). override replaces a parent method, and super.method() calls the parent's version inside it. protected is visible to child classes but not outside.

28.Abstract class vs interface: an abstract class can't be created with new. Its abstract members must be written by each child, and normal methods are shared (extends, only one parent). An interface is only a contract with no code (implements, a class can implement many).

29.Polymorphism: the same method call (execute()) behaves differently depending on which child class the object is

30.Composition vs inheritance: "is a" → extends (shared base behaviour); "has a" → a component as a property (this.header = new HeaderComponent(page)). Prefer composition to avoid deep inheritance chains

31:Generics: function first<T>(arr: T[]): T | undefined has <T> as a type placeholder that TypeScript fills in from what you pass. It's one function for any type, and it keeps type safety, unlike any

32.Utility types: Partial<T> makes everything optional (PATCH bodies, test-data overrides like makeUser({ age: 45 })). Omit<T, "id"> is everything except id (POST bodies). Pick<T, "a" | "b"> is only those fields.


33.Generics let me write one function or class that works with any type, while keeping full type safety. I write a type placeholder like <T>, and TypeScript fills it in from how it's used.

For example, I built a generic DataFactory<T> for test data. The same class creates users and bookings: new DataFactory<User>(...) and new DataFactory<Booking>(...). It also uses Partial<T>, so overrides can only use fields that really exist on that type.

It's better than any, because any switches off type checking, while a generic keeps every result properly typed."

The three parts that make it strong:

What: one piece of code for any type, still type-safe.
Example: your own DataFactory<T>.
Contrast: why not just use any?


34.Pick Vs Omit Vs Partial:
"All three build a new type from an existing one.
Partial<T> makes every field optional. I use it for PATCH request bodies, and for test-data overrides like factory.build({ active: false }).
Pick<T, 'a' | 'b'> keeps only the fields I list, which is useful for small payloads like login data with just email and password.
Omit<T, 'id'> keeps everything except the fields I list. I use it for POST bodies, because the server generates the id.
The benefit is that if the main type changes, all these derived types update automatically."

The QA examples are what make it stand out: Partial → PATCH and overrides, Pick → small payloads, Omit → POST without an id. They show you've used them, not just memorised them.


35."keyof gives the union of a type's property names, so keyof User is 'id' | 'name' | 'email'. In my helper pluck<T, K extends keyof T>(items, key), the key must be a real property. If I write pluck(users, 'phone') and User has no phone, TypeScript shows an error before the test runs, instead of silently returning undefined. And if a field is renamed in the model, every test using the old name turns red immediately, so I catch it at compile time, not as a flaky failure in CI."

The two key points: errors are caught before running, not as silent undefineds, and renames are caught everywhere at once.


36.Async: a promise is pending → fulfilled or rejected. await pauses inside an async function until the promise is done. try/catch handles rejections, and finally always runs (cleanup). In Playwright, every action needs await, or steps run out of order and tests become flaky


37.Parallel promises: Promise.all([...]) runs them together and fails if any one fails (use it when you need all of them). Promise.allSettled([...]) never rejects and reports each result's status (use it for a report of successes and failures)


38.fetch and HTTP errors: fetch only rejects on network failure. A 404 or 500 still resolves, so always check res.ok or res.status. With allSettled, r.status is "fulfilled"/"rejected" (the promise), and r.value.status is the HTTP code.


39.event loop: single-threaded, slow tasks handed off, callbacks queued, run when free (A D C B). all vs allSettled: everything must succeed vs a report of each. await: keeps steps in order; without it, tests are flaky or pass falsely; the no-floating-promises lint rule catches it

40.git merge combines another branch into my current branch, all locally. git pull is git fetch plus git merge: it downloads the latest commits from the remote and merges them into my current branch. I pull before starting work so I'm building on my teammates' latest code."

41.A fast-forward merge happens when the target branch has no new commits, so Git just moves the pointer forward. If both branches have new commits, Git creates a merge commit, and if they changed the same lines, I get a conflict." That links straight to Part 3

42.A conflict happens when two branches change the same lines. Git marks both versions in the file. I talk to the developer if needed, decide the correct final code, remove the markers, then git add and git commit to complete the merge. Before pushing, I run the tests to make sure nothing broke.

43.git reset moves the branch back and removes commits from history, so I use it only for local commits I haven't pushed. git revert creates a new commit that undoes an earlier one without rewriting history, so it's safe on shared branches like main. Teammates just pull the revert commit.

















