class DataFactory<T> {
    constructor(private defaults: T) {}          // the default values for this type
  
    build(overrides: Partial<T> = {}): T {
      return { ...this.defaults, ...overrides };   // defaults, then replace what the test cares about
    }
  
    buildMany(count: number): T[] {
      const items: T[] = [];
      for (let i = 0; i < count; i++) {
        items.push(this.build());
      }
      return items;
    }
  }

type User = { id: number; name: string; email: string; active: boolean };

const userFactory = new DataFactory<User>({
  id: 1, name: "Test User", email: "test@test.com", active: true,
});

console.log(userFactory.build());                     // all defaults
console.log(userFactory.build({ active: false }));    // only `active` changes
console.log(userFactory.buildMany(2));                // 2 default users

type Booking = { firstname: string; lastname: string; totalprice: number; depositpaid: boolean };

const bookingFactory = new DataFactory<Booking>({
  firstname: "Kanika", lastname: "Arora", totalprice: 150, depositpaid: true,
});

console.log(bookingFactory.build({ totalprice: 500 }));