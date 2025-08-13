
const RedisService = require('../services/redis');
const CommentsService = require('../services/comments');
const CastService = require('../services/cast');

module.exports = {

    // GET /cast
    getCastData: async (req, res) => {
        try {
            const castData = await CastService.fetchAndUpdateCastDataCache();
            const result = await CastService.mergeCastWithComments(castData);
            res.send(result);
        } catch (error) {
            console.error('Fail to get cast data', error);
            res.status(500).json({ error });
        }
    },

    // PUT cast/:id --> TODO: cast/:id/comment
    updateCastMemberComment: async (req, res) => {
        const { id } = req.params;
        const { comment } = req.body;

        try {

            const comments = await CommentsService.readCommentsFile()
            comments[id] = comment;

            CommentsService.writeToCommentsFile(comments);

            res.send("Success")
        } catch (error) {
            console.error("Error while updating cast member comment", error);
            res.status(500).send({ error })
        }
    },

    // DELETE /cast/:id
    removeCastMemberFromCache: async (req, res) => {
        const { id } = req.params;
        try {
            const cachedCast = await RedisService.getCastCache();

            if (cachedCast) {
                const filteredData = cachedCast.filter((i) => i.person.id !== Number(id));
                RedisService.setCastCache(filteredData) // CHECK - is the old expiry time stays?
                return res.send(filteredData);
            }
        } catch (error) {
            console.error(`Fail to get cast data of ${id}`, error);
            res.status(500).json({ error });

        }
    }

}
