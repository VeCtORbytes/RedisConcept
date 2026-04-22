const rateLimit = require("./concepts/sliding-window-rate-limit");
const getUser = require("./concepts/cache-aside");
const processOrder = require("./concepts/distributed-lock");

async function test() {
  console.log("\n--- Rate Limiting ---");
  for (let i = 1; i <= 7; i++) {
    await rateLimit("user1");
  }

  console.log("\n--- Cache Aside ---");
  await getUser("1");
  await getUser("1");

  console.log("\n--- Distributed Lock ---");

  // Simulate multiple requests at same time
  await Promise.all([
    processOrder("user1"),
    processOrder("user1"),
    processOrder("user1"),
  ]);
}

test();