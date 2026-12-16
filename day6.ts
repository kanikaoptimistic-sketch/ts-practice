//creating a promise (to see how it works)
function fetchUser(id: number): Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id > 0) {
          resolve(`User ${id}: Kanika`);       // success → fulfilled
        } else {
          reject(new Error("Invalid user id")); // failure → rejected
        }
      }, 1000);
    });
  }
//   console.log("Requesting user...");

// fetchUser(1)
//   .then(user => console.log("✅", user))           // runs if it succeeds
//   .catch(err => console.log("❌", err.message));   // runs if it fails

// fetchUser(-1)
//   .then(user => console.log("✅", user))
//   .catch(err => console.log("❌", err.message));

// console.log("Requests sent, carrying on...");


// //use of async/await for the above function
// async function main() {                //goes in front of a function to say "this function contains await". You can only use await inside an async function.
//     const user = await fetchUser(1);   // wait here until the promise is fulfilled
//     console.log("✅", user);
//   }
//   main();


// //second example
//   async function main1() {
//     console.log("Requesting user...");
//     const user = await fetchUser(1);         // ⏸ waits 1 second here
//     console.log("✅", user);                  // runs only after the user arrives
//     console.log("Now carrying on...");       // and this comes after that
//   }
//   main1();

  
//   //Third example
//   async function main2() {
//     const user=await fetchUser(2);
//     console.log("✅", user);
//     const user1=await fetchUser(3);
//     console.log("✅", user1);
//     console.log("Both users loaded");
//   }
//   main2();


  //try and catch example
  // The exercise: one new function
   async function safeLoad(id: number): Promise<string> {
    try {
      return await fetchUser(id);   // success → return the user
    } catch {
      return "Unknown user";        // failure → return a fallback instead of crashing
    }
  }
  
  // Calling it to test
  console.log(await safeLoad(5));    // User 5: Kanika
  console.log(await safeLoad(-5));   // Unknown user


  //Sequential execution
  console.time("sequential");
  const a = await fetchUser(1);   // 1 second…
  const b = await fetchUser(2);   // …then another 1 second
  console.timeEnd("sequential");  // sequential: ~2000ms


  //Parallel Execution using Promise All
  console.time("parallel");
  const [c, d] = await Promise.all([fetchUser(1), fetchUser(2)]);   // both start together
  console.log(c, d);
  console.timeEnd("parallel");    // parallel: ~1000ms


  //Use Promise.allSettled on [fetchUser(10), fetchUser(0), fetchUser(20)], and print how many succeeded and how many failed
  const results = await Promise.allSettled([fetchUser(10), fetchUser(0), fetchUser(20)]);
  const succeeded = results.filter(r => r.status === "fulfilled").length;
  const failed = results.filter(r => r.status === "rejected").length;
  console.log(`${succeeded} succeeded, ${failed} failed`);
// 2 succeeded, 1 failed
  
  