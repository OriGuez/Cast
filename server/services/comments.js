const fs  = require('fs/promises')

module.exports = {
    readCommentsFile: async () => {
        const commentsFile = await fs.readFile(process.env.PATH_TO_COMMENTS_FILE, 'utf-8');
        console.log("commentsFile", commentsFile)
        const comments = commentsFile ? JSON.parse(commentsFile) : {};
        return comments;
    },
    writeToCommentsFile: async (comments)=> {
        const commentsFormatted = JSON.stringify(comments, null, 2);

        await fs.writeFile(process.env.PATH_TO_COMMENTS_FILE, commentsFormatted, 'utf-8');
    }
}