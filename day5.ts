//Write a generic function last<T>(arr: T[]): T | undefined that returns the last item of an array
function last<T>(arr: T[]): T | undefined {
    return arr[arr.length-1];
  }
  
  console.log(last([1, 2, 3]));         // 3
  console.log(last(["QA", "Lead"]));    // Lead
  console.log(last([]));                // undefined


  
  //use of KeyOf
  type User = { id: number; name: string; email: string; age: number; active: boolean };
  
  const users: User[] = [
    { id: 1, name: "Kanika", email: "kanika@test.com", age: 34, active: true },
    { id: 2, name: "Riya",   email: "riya@test.com",   age: 28, active: false},
    { id: 3, name: "Aman",   email: "aman@test.com",   age: 41, active: true },
    { id: 4, name: "Sara",   email: "sara@test.com",   age: 25, active: true },
  ];
  
  function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
    return items.map(item => item[key]);
  }
  
  const names = pluck(users, "name");    // string[]: [ 'Kanika', 'Riya', ... ]
  const ids = pluck(users, "id");        // number[]: [ 1, 2, ... ]
  // pluck(users, "salary");             // ❌ error: "salary" is not a key of User
  const emails=pluck(users,"email");
  console.log(emails);
  const ages=pluck(users,"age");
  console.log(ages);



  function makeUser(overrides: Partial<User> = {}): User {
    return {
      id: 1,
      name: "Test User",
      email: "test@test.com",
      age: 30,
      active: true,
      ...overrides,
    };
  }


  // 1. Partial: test-data builder
const admin = makeUser({ name: "Admin", age: 45 });
console.log(admin);   // other fields keep their defaults

// 2. Omit: create request without id
type CreateUserRequest = Omit<User, "id">;
const newUser: CreateUserRequest = { name: "Riya", email: "riya@test.com", age: 28, active: true };
