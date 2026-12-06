type Severity="critical"|"major"|"minor"
type BugStatus="open"| "in-progress" | "fixed" | "closed"
type TestStatus="pass" | "fail" | "blocked" | "not-run"


type TestCase={
testCaseId:string;
testCaseTitle:string;
testSteps:string[];
expectedResult:string;
testStatus:TestStatus;
}

type Bug={
    bugId:string;
    title:string
    bugStatus:BugStatus;
    bugSeverity:Severity;
    testCaseId:string;
}

type TestRun={
RunId:string;
name:string;
date:string;
testCases:TestCase[];
bugs:Bug[];
}

const bugs:Bug[]=[
{bugId:"Bug1",title:"Login failed",bugStatus:"open",bugSeverity:"critical",testCaseId:"TC1"},
{bugId:"Bug2",title:"Contact Page not opening",bugStatus:"in-progress",bugSeverity:"critical",testCaseId:"TC2"},
{bugId:"Bug3",title:"Submit button works on second click",bugStatus:"fixed",bugSeverity:"major",testCaseId:"TC3"},
{bugId:"Bug4",title:"Page Refreshes automatically after 5 seconds",bugStatus:"closed",bugSeverity:"minor",testCaseId:"TC1"},
{bugId:"Bug5",title:"Logout button doesnt redirect to Login Page",bugStatus:"open",bugSeverity:"critical",testCaseId:"TC2"},
];

const testCases:TestCase[]=[
{ testCaseId: "TC1", testCaseTitle: "Check Login", testSteps: ["Open login page", "Enter valid credentials"], expectedResult: "User lands on home", testStatus: "fail" },
{ testCaseId: "TC2", testCaseTitle: "Check Profile Page", testSteps: ["Click on Profile Tab", "Check Profile Page"], expectedResult: "Profile Page should get open", testStatus: "blocked" },
{ testCaseId: "TC3", testCaseTitle: "Check People Tab", testSteps: ["Click People Tab", "Check People Page"], expectedResult: "User lands on People Tab", testStatus: "blocked" }
]

const testRun:TestRun={
    RunId: "RUN1",
    name: "Sprint 1 Regression",
    date: "2026-11-13",
    testCases,
    bugs,
};

function countBugsBySeverity(bugs:Bug[]):Record<Severity,number>
  {
    const count:Record<Severity,number>={critical:0,major:0,minor:0};
    for(const bug of bugs)
        {
            count[bug.bugSeverity]++;
        }
        return count;
      }

      console.log(countBugsBySeverity([]));
      console.log(countBugsBySeverity(testRun.bugs));



      function countBugsByStatus(bugs:Bug[]):Record<BugStatus,number>
  {
    const count:Record<BugStatus,number>={open:0,"in-progress":0,fixed:0,closed:0};
    for(const bug of bugs)
        {
            count[bug.bugStatus]++;
        }
        return count;
      }

      console.log(countBugsByStatus([]));
      console.log(countBugsByStatus(testRun.bugs));

      
      function getPassRate(run: TestRun): number {
        if (run.testCases.length === 0) return 0;
        const passed = run.testCases.filter(tc => tc.testStatus === "pass").length;
        return Math.round((passed / run.testCases.length) * 100);
      }
      console.log(`Pass rate: ${getPassRate(testRun)}%`);
      