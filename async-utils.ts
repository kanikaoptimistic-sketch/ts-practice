//Helper 1:retry, for flaky operations
async function retry<T>(fn: () => Promise<T>, attempts: number): Promise<T> {
    for (let i = 1; i <= attempts; i++) {
      try {
        return await fn();                       // success → return straight away
      } catch (err) {
        console.log(`Attempt ${i} failed`);
        if (i === attempts) throw err;           // last attempt → give up and pass the error on
      }
    }
    throw new Error("unreachable");              // TypeScript needs this, though it never runs
  }


  
  //Test it with a fake flaky function, one that fails twice, then works:
  let calls = 0;
  async function flakyApi(): Promise<string> {
  calls++;
  if (calls < 3) throw new Error("Server busy");
  return "✅ Data loaded";
}

 console.log(await retry(flakyApi, 5));



 //Helper 2: withTimeout, so you don't wait forever
 function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
    const timer = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms)
    );
    return Promise.race([promise, timer]);
  }
  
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

   //Test it
   console.log(await withTimeout(fetchUser(1), 2000));   // ✅ finishes in 1s, inside 2s → "User 1: Kanika"

try {
  await withTimeout(fetchUser(1), 500);               // takes 1s, but the limit is 0.5s
} catch (err) {
  console.log("❌", (err as Error).message);           // ❌ Timed out after 500ms
}
