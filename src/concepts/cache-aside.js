// Cache Aside Pattern
// Fetch from cache first, if miss → fetch from DB → store in cache

const redis = require("../config/redis");

// Fake DB function (simulate real DB call)
async function getUserFromDB(userId) {
  console.log(" Fetching from DB...");
  return { id: userId, name: "Sarthak" };
}

async function getUser(userId) {
  const key = `user:${userId}`;

  // 1. Try cache
  const cachedData = await redis.get(key);

  if (cachedData) {
    console.log("Cache hit");
    return JSON.parse(cachedData);
  }

  // 2. Cache miss → fetch from DB
  console.log(" Cache miss");
  const data = await getUserFromDB(userId);

  // 3. Store in Redis with TTL
  await redis.set(key, JSON.stringify(data), "EX", 60);

  return data;
}

module.exports = getUser;