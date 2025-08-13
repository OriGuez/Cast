const redis = require('redis');
const client = redis.createClient();
const CAST_KEY = 'cast';

client.on('error', (err) => {
    console.error('Redis Client Error', err);
  })

const connectClient = async ()=>{
if (!client.isOpen){
    await client.connect();
}
console.log('redis is connected')
}

const getCastCache = async () => {
    const cachedCast = await client.get(CAST_KEY);
    if (cachedCast) {
        console.log("Cast data already exists in the cache")
        return JSON.parse(cachedCast);
    }
    return cachedCast;
}

const setCastCache = async (data, exiprationTime) => {
    const ttl = await client.ttl(CAST_KEY); // how much time the cache have until it will expire currently
    const expirationInMin = Number(exiprationTime)

    client.set(CAST_KEY, JSON.stringify(data));

    if (expirationInMin || ttl) {
        client.expire(CAST_KEY, expirationInMin || ttl)
    }
}

module.exports = { connectClient, getCastCache, setCastCache  };