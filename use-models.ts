import { makeUser, type User } from "./models.js";

const tester: User = makeUser({ name: "Kanika" });
console.log(tester);