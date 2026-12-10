import { readFileSync } from "node:fs";
import { join } from "node:path";

//1. Describe the shape of the API response
type ApiUser = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
};

type UsersPage = {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: ApiUser[];
};


// 2. Read the file as text, then turn the text into an object
const page = JSON.parse(readFileSync("users.json", "utf-8")) as UsersPage;
const apiUsers = page.data;

console.log(`Loaded ${apiUsers.length} users from page ${page.page}`);
// Loaded 6 users from page 2


function buildReport(page: UsersPage): string {
    const users = page.data;
    const lines: string[] = [];          // each line of the report goes in here
  
    lines.push("===== USERS REPORT =====");
    lines.push(`Total users: ${page.data.length}`);
    lines.push(`Page: ${page.page} of ${page.total_pages}`);

    lines.push("");                         // empty line for spacing
    lines.push("Emails (sorted):");
  
    const sortedEmails = users.map(u => u.email).sort();
    for (const email of sortedEmails) {
      lines.push(`  - ${email}`);
    }
    
    lines.push("");
    lines.push("Grouped by first letter of last name:");
  
    // 1. Build the groups (same as Practice #6)
    const groups: Record<string, string[]> = {};
    for (const user of users) {
      const letter = user.last_name[0]!;
      if (!groups[letter]) {
        groups[letter] = [];
      }
      groups[letter].push(user.last_name);
    }
  
    // 2. Print each group, letters in A to Z order
    const letters = Object.keys(groups).sort();
    for (const letter of letters) {
        lines.push(`  ${letter}: ${groups[letter]!.join(", ")}`);
    }
  
    lines.push("========================");

    return lines.join("\n");             // "\n" = new line between each item
  }
  
  console.log(buildReport(page));
  const emptyPage: UsersPage = { page: 3, per_page: 6, total: 12, total_pages: 2, data: [] };
  console.log(buildReport(emptyPage));
  