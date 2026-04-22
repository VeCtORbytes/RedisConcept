const rateLimit = require("./concepts/sliding-window-rate-limit");
const getUser = require("./concepts/cache-aside");

async function test() {
  console.log("\n--- Rate Limiting ---");
  for (let i = 1; i <= 7; i++) {
    await rateLimit("user1");
  }

  console.log("\n--- Cache Aside ---");
  await getUser("1"); // first → DB
  await getUser("1"); // second → cache
}

test();