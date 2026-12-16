const BASE = "https://reqres.in/api";
const HEADERS = { "x-api-key": "reqres-free-v1" };   // the same key you used with curl

const res = await fetch(`${BASE}/users?page=1`, { headers: HEADERS });
console.log("Status:", res.status);          // 200

const body = await res.json();               // turn the response into an object (also async!)
console.log("Users on page 1:", body.data.length);   // 6


console.time("parallel");
const [p1, p2] = await Promise.all([
  fetch(`${BASE}/users?page=1`, { headers: HEADERS }).then(r => r.json()),
  fetch(`${BASE}/users?page=2`, { headers: HEADERS }).then(r => r.json()),
]);
console.timeEnd("parallel");

const allUsers = [...p1.data, ...p2.data];   // spread both arrays into one
console.log("Total users:", allUsers.length);   // 12


const bad = await fetch(`${BASE}/users/999`, { headers: HEADERS });   // user 999 doesn't exist
console.log("Status:", bad.status);   // 404
console.log("ok?", bad.ok);           // false



//Use of Promise.allSettled on API Requests
const BASE1 = "https://reqres.in/api";
const HEADERS1 = { "x-api-key": "reqres-free-v1" };

const results = await Promise.allSettled([
  fetch(`${BASE1}/users/2`, { headers: HEADERS1 }),
  fetch(`${BASE1}/users/999`, { headers: HEADERS1 }),
  fetch("https://this-domain-does-not-exist.xyz"),
]);

for (const r of results) {
  if (r.status === "fulfilled") {          // the promise succeeded: we got a response
    if (r.value.ok) {
      console.log(`✅ ${r.value.status}`);  // 200
    } else {
      console.log(`⚠️ ${r.value.status}`);  // 404
    }
  } else {                                 // the promise rejected: no response at all
    console.log("❌ network error");
  }
}


