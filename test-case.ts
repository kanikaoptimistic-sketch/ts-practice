type Severity="critical" | "major" | "minor";
type BugStatus = "open" | "in-progress" | "fixed" | "closed";
type TestStatus = "pass" | "fail" | "blocked" | "not-run";

type TestCase ={
    id:string;
    title:string;
    steps:string[];
    expectedResult: string;
    status:TestStatus;
};

type Bug={
    id: string;
    title: string;
    severity: Severity;
    status: BugStatus;
    testCaseId: string;
};


type TestRun = {
    id: string;
    name: string;
    date: string;
    testCases: TestCase[];
    bugs: Bug[];
  };

  const bugs: Bug[] = [
    { id: "BUG-1", title: "Login fails with valid SSO user", severity: "critical", status: "open", testCaseId: "TC-101" },
    { id: "BUG-2", title: "Feed does not refresh after post", severity: "major", status: "in-progress", testCaseId: "TC-102" },
    { id: "BUG-3", title: "Admin can't restrict content by department", severity: "major", status: "open", testCaseId: "TC-103" },
    { id: "BUG-4", title: "Typo on settings page", severity: "minor", status: "fixed", testCaseId: "TC-102" },
    { id: "BUG-5", title: "Tooltip misaligned on mobile", severity: "minor", status: "open", testCaseId: "TC-102" },
  ];

  const testCases: TestCase[] = [
    { id: "TC-101", title: "Login with SSO", steps: ["Open login page", "Click SSO", "Enter valid credentials"], expectedResult: "User lands on home feed", status: "fail" },
    { id: "TC-102", title: "Create a post", steps: ["Open feed", "Write post", "Click Publish"], expectedResult: "Post appears at top of feed", status: "fail" },
    { id: "TC-103", title: "Restrict content by attribute", steps: ["Login as admin", "Set audience = HR", "Login as non-HR user"], expectedResult: "Non-HR user cannot see content", status: "pass" },
  ];

  const sprintRun: TestRun = {
    id: "RUN123",
    name: "Sprint 45 Regression",
    date: "2026-11-13",
    testCases,
    bugs,
  };

  function countBugsBySeverity(bugs:Bug[]):Record<Severity,number>
  {
    const counts:Record<Severity,number>={critical:0,major:0,minor:0};
    for(const bug of bugs)
    {
        counts[bug.severity]++;
    }
    return counts;
  }
  console.log(countBugsBySeverity(sprintRun.bugs));
  console.log(countBugsBySeverity([]));

  
  function countBugsByStatus(bugs:Bug[]):Record<BugStatus,number>{
  const counts:Record<BugStatus,number>={open:0,"in-progress":0,fixed:0,closed:0};
  for(const bug of bugs)
  {
    counts[bug.status]++;
  }
  return counts;
  }
  console.log(countBugsByStatus(sprintRun.bugs));




