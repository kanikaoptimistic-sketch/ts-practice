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