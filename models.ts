export type User = { id: number; name: string; email: string; age: number; active: boolean };

export function makeUser(overrides: Partial<User> = {}): User {
  return { id: 1, name: "Test User", email: "test@test.com", age: 30, active: true, ...overrides };
}