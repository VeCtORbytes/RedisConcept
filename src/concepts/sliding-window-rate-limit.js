// Sliding Window Rate Limiting
// Allows max 5 requests per 60 seconds using Redis Sorted Set

const redis = require("../config/redis");

const WINDOW_SIZE = 60 * 1000; // 60 seconds
const MAX_REQUESTS = 5;

async function rateLimit(userId) {
  const key = `rate_limit:${userId}`;
  const now = Date.now();

  // Add current request timestamp
  await redis.zadd(key, now, now);

  // Remove requests older than 60 seconds
  await redis.zremrangebyscore(key, 0, now - WINDOW_SIZE);

  // Count remaining requests
  const count = await redis.zcard(key);

  // Set expiry (cleanup)
  await redis.expire(key, 60);

  if (count > MAX_REQUESTS) {
    console.log(` Blocked for ${userId}`);
    return false;
  }

  console.log(` Allowed for ${userId} (${count})`);
  return true;
}

module.exports = rateLimit;