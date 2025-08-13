require('dotenv').config();
module.exports = {
  port: process.env.PORT || 5000,
  cacheTtlSec: Number(process.env.CACHE_TTL_MS || 60*5),
  paths: {
    ids: require('path').join(__dirname, '..', 'data', 'ids.json'),
    comments: require('path').join(__dirname, '..', 'data', 'comments.txt'),
  },
};