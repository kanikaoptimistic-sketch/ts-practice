//type of example
function describe(value: string | number | boolean): string {
    if (typeof value === "string") {
      return `Text with ${value.length} characters`;
    }
    if (typeof value === "number") {
      return `Number doubled: ${value * 2}`;
    }
    // what type must value be here?
    return `Boolean: ${value ? "yes" : "no"}`;
  }
  
  console.log(describe("QA"));   
  console.log(describe(21));     
  console.log(describe(true));


 //in eaxample 
type Bug  = { id: string; severity: string };
type Task = { id: string; assignee: string };

function summary(item: Bug | Task): string {
  if ("severity" in item) {
    return `Bug ${item.id} (${item.severity})`;
  }
  return `Task ${item.id} for ${item.assignee}`;
}

console.log(summary({ id: "BUG-1", severity: "critical" }));  // Bug BUG-1 (critical)
console.log(summary({ id: "T-7", assignee: "Kanika" }));      // Task T-7 for Kanika


//Discriminated Union example
type TestResult =
    { outcome: "pass"; durationMs: number }
   |{ outcome: "fail"; error: string }
   |{ outcome: "skip"; reason: string};

function report(r: TestResult): string {
 if(r.outcome==="pass")
 {
  return `Passed in ${r.durationMs} ms`;
 }
 else if(r.outcome==="fail")
 {
   return `Failed because of ${r.error}`
 }
 return `Skipped because of ${r.reason}`
}

console.log(report({ outcome: "pass", durationMs: 120 }));
console.log(report({ outcome: "fail", error: "Button not found" }));
console.log(report({ outcome: "skip", reason: "Feature flag off" }));


//Optional Prameters and read only Prameters example
type TestCase = {
  readonly id: string;   // can't be changed after creation
  title: string;
  owner?: string;        // optional: may be missing
};

const tc: TestCase = { id: "TC-101", title: "Login with SSO" };   // ✅ no owner is fine

tc.title = "Login with SSO (updated)";   // ✅ allowed
// tc.id = "TC-999";                     // ❌ error: id is read-only

function ownerLabel(t: TestCase): string {
  // t.owner is string | undefined, so check it first (narrowing again!)
  return t.owner ? `Owned by ${t.owner}` : "Unassigned";
}

console.log(ownerLabel(tc));                              // Unassigned
console.log(ownerLabel({ ...tc, owner: "Kanika" }));      // Owned by Kanika


//Function types and rest Parameters
type Reporter = (name: string) => void;

const consoleReporter: Reporter = (name) => console.log(`Finished: ${name}`);

function runAll(reporter: Reporter, ...tests: string[]): void {
  for (const t of tests) {
    reporter(t);
  }
}

runAll(consoleReporter, "Login", "Search", "Checkout");
// Finished: Login
// Finished: Search
// Finished: Checkout


//typeguard example
type Bugs = { id: string; severity: "critical" | "major" | "minor" };

function isBug(x: unknown): x is Bugs {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x &&
    "severity" in x &&
    typeof x.id === "string" &&
    typeof x.severity === "string" &&
    ["critical", "major", "minor"].includes(x.severity)

  );
}

const inputs: unknown[] = [
  { id: "BUG-1", severity: "critical" },   // valid
  { id: 42, severity: "major" },           // id is a number
  "just a string",                         // not an object
  null,                                    // null
  { id: "BUG-2" },                        // severity is missing
  { id: "BUG-3", severity: "blocker" },
];

for (const item of inputs) {
  if (isBug(item)) {
    // ✅ TypeScript now KNOWS item is a Bug
    console.log(`Valid bug: ${item.id} (${item.severity})`);
  } else {
    console.log("Not a bug:", item);
  }
}


//API response as a discriminated union
type ApiResponse<T> =
    { status: "ok"; data: T }
  | { status: "error"; message: string };

  function handleUsers(res: ApiResponse<string[]>): string {
   if (res.status==="ok")
   {
    if (res.data.length===0)
    {
      return "No users found";
    }
    return `Loaded ${res.data.length} users: ${res.data.join(", ")}`;;
    }
    return `Request failed: ${res.message}`;
  }

 console.log(handleUsers({ status: "ok", data: ["Kanika", "Riya", "Aman"] }));
// Loaded 3 users: Kanika, Riya, Aman
console.log(handleUsers({ status: "ok", data: [] }));
// No users found
console.log(handleUsers({ status: "error", message: "401 Unauthorized" }));
// Request failed: 401 Unauthorized
console.log(handleUsers({ status: "error", message:  "500 Server Error" }));
// Request failed: 500 Internal Server error




