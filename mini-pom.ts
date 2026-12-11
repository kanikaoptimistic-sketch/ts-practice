interface Page {
    goto(url: string): void;
    click(selector: string): void;
    fill(selector: string, value: string): void;
  }
  
  class FakePage implements Page {
    goto(url: string): void { console.log(`→ goto ${url}`); }
    click(selector: string): void { console.log(`→ click ${selector}`); }
    fill(selector: string, value: string): void { console.log(`→ fill ${selector} with "${value}"`); }
  }


  abstract class BasePage{
  constructor(protected readonly page: Page){}

  abstract readonly path:string;

  open():void{
    this.page.goto(this.path);
  }
  }

  class LoginPage extends BasePage
  {
    readonly path="/login";

    login(user: string, password: string):void
    {
        this.page.fill("#username", user);
        this.page.fill("#password", password);
        this.page.click("#login-button");
    }
  }

  class InventoryPage extends BasePage
  {
    readonly path="/inventory";

    addToCart(item: string):void
    {
        this.page.click(`#add-${item}`);
    }
  }
  const page = new FakePage();
  const loginPage = new LoginPage(page);
  loginPage.open();
  loginPage.login("standard_user", "secret_sauce");

  const inventory = new InventoryPage(page);
  inventory.open();
  inventory.addToCart("backpack");
  