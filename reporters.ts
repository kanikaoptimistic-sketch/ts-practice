type TestResult = { name: string; passed: boolean; durationMs: number };

abstract class Reporter {
  abstract onTestEnd(result: TestResult): void;   // each reporter decides HOW to report
}

class JsonReporter extends Reporter {
    private results: TestResult[] = [];
  
    onTestEnd(result: TestResult): void {
     this.results.push(result);
    }
  
    print(): void {
      console.log(JSON.stringify(this.results, null, 2));   // null, 2 = pretty-print with indentation
    }
  }
  class ConsoleReporter extends Reporter {
    onTestEnd(result: TestResult): void {
      const icon = result.passed ? "✅" : "❌";
      console.log(`${icon} ${result.name} (${result.durationMs}ms)`);
    }
  }

  
  class TestRunner {
    constructor(private reporters: Reporter[]) {}
  
    report(result: TestResult): void {
      for (const reporter of this.reporters) {
        reporter.onTestEnd(result);
      }
    }
  }
  
  const json = new JsonReporter();
  const runner = new TestRunner([new ConsoleReporter(), json]);
  
  runner.report({ name: "Login", passed: true, durationMs: 120 });
  runner.report({ name: "Search", passed: false, durationMs: 340 });
  
  json.print();