import type strict from "node:assert/strict";

type Severity = "critical" | "major" | "minor";

class Bug {
  readonly id: string;
  title: string;
  severity: Severity;
  private status: "open" | "fixed";

  constructor(id: string, title: string, severity: Severity) {
    this.id = id;
    this.title = title;
    this.severity = severity;
    this.status = "open";
  }

  fix(): void {
    this.status = "fixed";
  }

  describe(): string {
    return `${this.id} (${this.severity}): ${this.title} [${this.status}]`;
  }
}

const bug = new Bug("BUG-1", "Login fails", "critical");
//bug.id = "BUG-999";       // should be an error: read-only
//bug.status = "fixed";     // should be an error: private
console.log(bug.describe());   // BUG-1 (critical): Login fails [open]
bug.fix();
console.log(bug.describe());   // BUG-1 (critical): Login fails [fixed]



//The bonus (parameter-property shortcut)
class Bug1 {
    private status: "open" | "fixed" = "open";   // not a constructor parameter, so declared on its own
  
    constructor(
      readonly id: string,
      public title: string,
      public severity: Severity,
    ) {}
  
    fix(): void { this.status = "fixed"; }
  
    describe(): string {
      return `${this.id} (${this.severity}): ${this.title} [${this.status}]`;
    }
  }
 


   //use of get
  class TestRun {
    constructor(public passed: number, public failed: number) {}
  
    get total(): number {
      return this.passed + this.failed;
    }
  
    get passRate(): number {
      return this.total === 0 ? 0 : Math.round((this.passed / this.total) * 100);
    }
  }
  
  const run = new TestRun(8, 2);
  console.log(run.total);      // 10   ← no () even though it's calculated
  console.log(run.passRate);   // 80
  
  run.failed = 6;
  console.log(run.passRate);   // 57   ← recalculated automatically




  //use of get in Bug Code
  class Bug2 {
    private status: "open" | "fixed" = "open";   // not a constructor parameter, so declared on its own
  
    constructor(
      readonly id: string,
      public title: string,
      public severity: Severity,
    ) {}
  
    fix(): void { this.status = "fixed"; }

    get isOpen():boolean
    {
       return this.status === "open"
    }
  
    describe(): string {
      return `${this.id} (${this.severity}): ${this.title} [${this.status}]`;
    }
  }
  const bug2=new Bug2("BUG-1", "Login fails", "critical");
  console.log(bug2.isOpen);
  bug2.fix();
  console.log(bug2.isOpen);



  //Inheritance Concept
  class BasePage {
    constructor(protected url: string) {}
  
    open(): string {
      return `Opening ${this.url}`;
    }
  }
  
  class LoginPage extends BasePage {
    constructor() {
      super("/login");               // call the PARENT's constructor first
    }
  
    login(user: string): string {
      return `Logging in as ${user}`;
    }
  }
  
  class InventoryPage extends BasePage {
    constructor() {
      super("/inventory");
    }
  
    addToCart(item: string): string {
      return `Added ${item} to cart`;
    }
  }
  
  const loginPage = new LoginPage();
  console.log(loginPage.open());           // Opening /login           ← inherited from BasePage
  console.log(loginPage.login("kanika"));  // Logging in as kanika     ← LoginPage's own method
  
  const inventory = new InventoryPage();
  console.log(inventory.open());           // Opening /inventory       ← same inherited method
  console.log(inventory.addToCart("bag")); // Added bag to cart



  //Using BasePage from above, create CartPage
  class BasePage1 {
    constructor(protected url: string) {}
  
    open(): string {
      return `Opening ${this.url}`;
    }
  }
  class CartPage extends BasePage1
  {
     constructor()
     {
        super("/cart");
     }
     checkout():string
     {
        return "Proceeding to checkout";
     }
     override open(): string {
        return `${super.open()} (cart)`;   // parent's message + extra text
      }
  }
  const cart = new CartPage();
  console.log(cart.open());      // Opening /cart (cart)
  console.log(cart.checkout());  // Proceeding to checkout


  
  
  //Absctract class example
  abstract class BasePage2 {
    abstract readonly path: string;        // every child MUST provide a path
    abstract isLoaded(): boolean;          // every child MUST implement this (no body here!)
  
    open(): string {                       // a normal method: shared by every child
      return `Opening ${this.path}`;
    }
  }
  
  class LoginPage1 extends BasePage {
    readonly path = "/login";              // ✅ provides the required path
  
    isLoaded(): boolean {                  // ✅ provides the required method
      return true;                         // (in Playwright: check the login button is visible)
    }
  }
  
  // const p = new BasePage();             // ❌ error: cannot create an instance of an abstract class
  const login = new LoginPage();
  console.log(login.open());               // Opening /login



  abstract class BaseTest {
    abstract readonly name: string;
    abstract run(): boolean;
  
    execute(): string {
      if (this.run()) {
        return `✅ ${this.name} passed`;
      }
      return `❌ ${this.name} failed`;
    }
  }

  class LoginTest extends BaseTest
  {
    readonly name="Login test";
    run():boolean
    {
        return true;
    }
  }
  class SearchTest extends BaseTest {
    readonly name = "Search test";
    run(): boolean {
      return false;
    }
  }
  console.log(new LoginTest().execute());    // ✅ Login test passed
  console.log(new SearchTest().execute());   // ❌ Search test failed
  

  
