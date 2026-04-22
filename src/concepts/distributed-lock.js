// Distributed Lock using Redis
// Ensures only one process executes a critical section at a time

const redis = require("../config/redis");

async function processOrder(userId) {
  const lockKey = `lock:order:${userId}`;
  const lockValue = Date.now().toString();

  // Try acquiring lock
  const isLocked = await redis.set(lockKey, lockValue, "NX", "EX", 10);

  if (!isLocked) {
    console.log(` Order already processing for ${userId}`);
    return;
  }

  try {
    console.log(`Lock acquired for ${userId}`);

    // Simulate critical operation
    await new Promise((res) => setTimeout(res, 2000));

    console.log(` Order processed for ${userId}`);
  } finally {
    // Release lock
    await redis.del(lockKey);
    console.log(`Lock released for ${userId}`);
  }
}

module.exports = processOrder;