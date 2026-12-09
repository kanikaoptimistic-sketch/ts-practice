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











