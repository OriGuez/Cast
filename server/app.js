
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { getCastData, updateCastMemberComment, removeCastMemberFromCache } = require('./controllers/castController');
const CastService = require ('./services/cast')
const RedisService = require('./services/redis')
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT;

async function startServer() {
    await RedisService.connectClient();
    // here it initially loads the cache for cast members (bonus)
    await CastService.fetchAndUpdateCastDataCache(); 

    //routes
    app.get('/cast', getCastData);
    
    app.put('/cast/:id/comment', updateCastMemberComment);

    app.delete('/cast/:id', removeCastMemberFromCache)

    app.get('/health', (req, res) => {
        res.json({ ok: true });
    });

    app.listen(PORT, () => {
        console.log(`Running on http://localhost:${PORT}`);
      });
  }
  
startServer().catch(console.error);




