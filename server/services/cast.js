const axios = require('axios');
const RedisService = require('./redis');
const CommentsService = require('./comments');

module.exports = {
    mergeCastWithComments: async (cast)=> {
        try {
            
            const comments = await CommentsService.readCommentsFile()
            const mergedCast = cast.map((member)=> ({
                ...member,
                person: {
                    ...member.person, 
                    comment: comments[member.person.id]
                }
            }))
            return mergedCast;
        } catch (err) {
            console.error("Failed to merge cast with comments", err)
            throw err;
        }
    },
    fetchAndUpdateCastDataCache: async () => {
        try{
            const cachedCast = await RedisService.getCastCache();
            if (cachedCast) {
                console.log("Cast data already exists in the cache")
                return cachedCast
            }
    
            console.log('Data is not in cache, fetching data and updating cache')
            const response = await axios.get('https://api.tvmaze.com/shows/1/cast');
            const { data } = response;
           
            RedisService.setCastCache(data, process.env.CACHE_TTL_SEC)
            return data;
        } catch(error) {
            console.error('Fail to update cast data cache', error);
            throw error;
        }
    }
}