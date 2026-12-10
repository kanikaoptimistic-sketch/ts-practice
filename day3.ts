//Different Array Methods
//use of map
type User = { id: number; name: string; email: string; age: number; active: boolean };

const users: User[] = [
  { id: 1, name: "Kanika", email: "kanika@test.com", age: 34, active: true },
  { id: 2, name: "Riya",   email: "riya@test.com",   age: 28, active: false},
  { id: 3, name: "Aman",   email: "aman@test.com",   age: 41, active: true },
  { id: 4, name: "Sara",   email: "sara@test.com",   age: 25, active: true },
];


//get all the emails
const emails = users.map(user => user.email);
console.log(emails);


//build display labels
const labels = users.map(user => `${user.name} (${user.age})`);
console.log(labels);
// [ 'Kanika (34)', 'Riya (28)', 'Aman (41)', 'Sara (25)' ]


//an array of just the names
const names=users.map(user=> user.name);
console.log(names);

//upperNames: the names in CAPITALS
const upperNames=users.map(user=>user.name.toUpperCase());
console.log(upperNames);


//ids: an array of the ids → [1, 2, 3, 4]
const ids=users.map(user=>user.id);
console.log(ids);


//use of filter
//users over 30
const over30 = users.filter(user => user.age > 30);
console.log(over30.length);   // 2 (Kanika and Aman)


//Give me the names of active users
const activeNames = users
  .filter(user => user.active)
  .map(user => user.name);
console.log(activeNames);   // [ 'Kanika', 'Aman', 'Sara' ]


//inactiveUsers: users who are not active
const inactiveNames=users.filter(user=>!user.active).map(user=>user.name);
console.log(inactiveNames);


//under30Count: how many users are under 30. Expected: 2
const under30Count=users.filter(user=>user.age<30).length;
console.log(under30Count);

//the emails of users who are active and over 30
const activeOver30Emails=users.filter(user=>user.active && user.age>30).map(user=>user.email);
console.log(activeOver30Emails);


//find, which gets the first item that matches
const aman = users.find(user => user.name === "Aman");
console.log(aman);
// { id: 3, name: 'Aman', email: 'aman@test.com', age: 41, active: true }

const nobody = users.find(user => user.name === "Zoya");
console.log(nobody);   // undefined


const user = users.find(u => u.id === 3);
// console.log(user.name);   ❌ error: 'user' is possibly 'undefined'

if (user) {
  console.log(user.name);   // ✅ Aman
} else {
  console.log("User not found");
}


//write a function that uses find and returns the user's email, or "Not found" if there's no user with that id
function getUserEmail(userId: number): string
{
const user=users.find(u=>u.id===userId);
if (user)
{
    return user.email;
}
    return "Not found";
}
console.log(getUserEmail(2));    // riya@test.com
console.log(getUserEmail(99));   // Not found


//firstInactive: use find to get the first inactive user, then print their name.
const inactiveUser=users.find(u=>u.active===false);
if(inactiveUser)
{
    console.log(inactiveUser.name);
}
else
{
  console.log("No user is Inactive");
}

//some
const anyInactive = users.some(user => !user.active);
console.log(anyInactive);    // true (Riya is inactive)

const allActive = users.every(user => user.active);
console.log(allActive);      // false (Riya breaks it)

const allHaveEmail = users.every(user => user.email.includes("@"));
console.log(allHaveEmail);   // true


//anyUnder18: is any user under 18? (Predict: true or false?)
const hasUserUnder18=users.some(user=>user.age<18)
console.log(hasUserUnder18);


//allOver20: are all users over 20?
const allOver20=users.every(user=>user.age>20)
console.log(allOver20);

//allEmailsValid
const allEmailsValid=users.every(user=>user.email.endsWith("@test.com"))
console.log(allEmailsValid);

//reduce
//totalAge: the sum of all ages. Expected: 128
const sumOfAges=users.reduce((sum, user)=>sum+user.age,0);
console.log(sumOfAges);

//oldestAge: the highest age. Expected: 41
const oldestAge = users.reduce((max, user) => Math.max(max, user.age), 0);
console.log(oldestAge);   // 41


//averageAge: totalAge divided by the number of users. Expected: 32.
const averageAge = users.length === 0 ? 0 : sumOfAges / users.length;
console.log(averageAge);


//youngestAge: the youngest Age. Expected:25
const youngestAge = users.reduce((min, user) => Math.min(min, user.age), Infinity);
console.log(youngestAge);   // 25

//sort
//Trap 1: the default sort compares as text
//Without instructions, sort turns everything into strings and sorts alphabetically: "1", "10", "100", "9", just like words in a dictionary. This is a classic interview question.
const nums = [10, 9, 1, 100];
console.log(nums.sort());   // [ 1, 10, 100, 9 ]  ❌ not numeric order!

//The fix: a compare function (a, b) => a - b
console.log(nums.sort((a, b) => a - b));   // [ 1, 9, 10, 100 ]  ✅ ascending
console.log(nums.sort((a, b) => b - a));   // [ 100, 10, 9, 1 ]  ✅ descending

//sorting objects by a property
const byAge = [...users].sort((a, b) => a.age - b.age);
console.log(byAge.map(u => u.name));   // [ 'Sara', 'Riya', 'Kanika', 'Aman' ]


//sorting by text: use localeCompare
const byName = [...users].sort((a, b) => a.name.localeCompare(b.name));
console.log(byName.map(u => u.name));  // [ 'Aman', 'Kanika', 'Riya', 'Sara' ]


//oldestFirst: by age, descending. Expected: ['Aman', 'Kanika', 'Riya', 'Sara']
const byOldestAge=[...users].sort((a,b)=>b.age-a.age);
console.log(byOldestAge.map(u=>u.name));
console.log(users.map(u=>u.name));

//nameZtoA: by name, Z to A. Expected: ['Sara', 'Riya', 'Kanika', 'Aman']
const nameZtoA = [...users].sort((a, b) => b.name.localeCompare(a.name));
console.log(nameZtoA.map(u => u.name));
// [ 'Sara', 'Riya', 'Kanika', 'Aman' ]


//Destructuring
//From users[2]! (Aman), destructure id and email and print them
const { id, email } = users[2]!;
console.log(id, email);   // 3 aman@test.com


//Destructure name renamed to fullName from users[1]! and print it. Expected: Riya
const{name:fullName}=users[1]!;
console.log(fullName);

//Use array destructuring to get the first and last user's names. Hint: const [firstUser] = users; and users[users.length - 1] for the last.
const { name: firstUserName } = users[0]!;
const { name: lastUserName } = users[users.length - 1]!;
console.log(firstUserName, lastUserName);   // Kanika Sara


function isAdult({ age }: User): boolean {
  return age >= 18;
}
console.log(isAdult(users[0]!));   // true (Kanika, 34)


function describeUser({name,age}: User): string {
  return `${name} is ${age}`;
}
console.log(describeUser(users[0]!));


//set
//Set: a collection of unique values
//A Set automatically removes duplicates:
const severities = new Set(["critical", "major", "critical", "minor", "major"]);
console.log(severities);        // Set(3) { 'critical', 'major', 'minor' }
console.log(severities.size);   // 3 (Set uses .size, not .length)

severities.has("major");      // true: is this value in the set? (very fast)
severities.add("trivial");    // add a value (ignored if it's already there)
severities.delete("minor");   // remove a value

const severities1 = new Set(["critical", "major", "critical", "minor", "major"]);
console.log(severities1);        // Set(3) { 'critical', 'major', 'minor' }
console.log(severities1.size);   // 3 (Set uses .size, not .length)

//The classic one-liner: remove duplicates from an array:
const idss = [1, 2, 2, 3, 3, 3];
const uniqueIds = [...new Set(idss)];
console.log(uniqueIds);   // [ 1, 2, 3 ]


//Where you'll use it in QA: "check the API returned no duplicate IDs"
const allIds = users.map(u => u.id);
const hasDuplicates = new Set(allIds).size !== allIds.length;
console.log(hasDuplicates);   // false


const userById = new Map<number, string>();
userById.set(1, "Kanika");
userById.set(2, "Riya");

console.log(userById.get(1));    // Kanika
console.log(userById.has(3));    // false
console.log(userById.size);      // 2


const emailById = new Map(users.map(u => [u.id, u.email]));
console.log(emailById.get(3));   // aman@test.com

//uniqueAges: given const ages = [34, 28, 34, 41, 28, 25];, use a Set to get the unique ages as an array. Expected: [34, 28, 41, 25]
const ages=[34, 28, 34, 41, 28, 25];
const uniqueAges=[...new Set(ages)];
console.log(uniqueAges);

//hasDuplicateEmail: write a one-liner that returns true if users has any duplicate email. Expected: false. Then add a 5th user with kanika@test.com and check that it becomes true
function hasDuplicateEmail(list: User[]): boolean {
  const emails = list.map(u => u.email);
  return new Set(emails).size !== emails.length;
}

console.log(hasDuplicateEmail(users));   // false

const usersWithDupe = [...users, { id: 5, name: "Test", email: "kanika@test.com", age: 30, active: true }];
console.log(hasDuplicateEmail(usersWithDupe));   // true


//nameById: build a Map from users where the key is id and the value is name. Then print nameById.get(4). Expected: Sara
const nameById = new Map<number, string>();   // empty Map: keys are numbers, values are strings

for (const user of users) {
  nameById.set(user.id, user.name);           // add one pair: id → name
}

console.log(nameById.get(4));   // Sara


//write same thing using map
const nameByIdUsingMap = new Map(users.map(u => [u.id, u.name]));
console.log(nameByIdUsingMap.get(4));   // Sara
console.log(nameByIdUsingMap.get(99) ?? "Not found");   // Not found


//Generating unique test users is a real need, because each test needs a fresh email so they don't clash:
function makeUserFactory(prefix: string) {
  let id = 0;
  return () => {
    id++;
    return { id, email: `${prefix}${id}@test.com` };
  };
}

const newTestUser = makeUserFactory("qa_user_");
console.log(newTestUser());   // { id: 1, email: 'qa_user_1@test.com' }
console.log(newTestUser());   // { id: 2, email: 'qa_user_2@test.com' }


//Write makeRetryTracker(maxAttempts: number). It returns a function that, each time it's called
function makeRetryTracker(maxAttempts: number): () => string {
  let attempts = 0;                       // private, remembered between calls

  return function () {                    // return a FUNCTION
    attempts++;                           // 1. count this attempt
    if (attempts > maxAttempts) {              // 2. over the limit?
      return "No attempts left";
    }
    return `Attempt ${attempts} of ${maxAttempts}`;   // 3. build the message INSIDE
  };
}

const tryLogin = makeRetryTracker(3);
console.log(tryLogin());   // Attempt 1 of 3
console.log(tryLogin());   // Attempt 2 of 3
console.log(tryLogin());   // Attempt 3 of 3
console.log(tryLogin());   // No attempts left


















