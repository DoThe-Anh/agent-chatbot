const db = require('../config/database');

class ChatRepository {

    async saveChunks(projectId, chunks) {

        if (!chunks || chunks.length === 0) {
            return 0;
        }

        const rows = chunks.map(c => [
            projectId,
            c.text,
            JSON.stringify(c.vector)
        ]);

        const sql = `
            INSERT INTO document_chunks
            (
                project_id,
                text_content,
                vector_string
            )
            VALUES ?
        `;

        const [result] = await db.query(sql, [rows]);

        return result.affectedRows;
    }

    async getChunksByProject(projectId) {

        const sql = `
            SELECT text_content, vector_string
            FROM document_chunks
            WHERE project_id = ?
        `;

        const [rows] = await db.execute(sql, [projectId]);

        return rows;
    }

    async saveChat(projectId, userMessage, aiReply) {

        const sql = `
            INSERT INTO chat_messages
            (
                project_id,
                user_message,
                ai_reply
            )
            VALUES (?, ?, ?)
        `;

        await db.execute(sql, [
            projectId,
            userMessage,
            aiReply
        ]);
    }

    async getHistory(projectId) {

        const sql = `
            SELECT *
            FROM chat_messages
            WHERE project_id = ?
            ORDER BY created_at ASC
        `;

        const [rows] = await db.execute(sql, [projectId]);

        return rows;
    }
}

module.exports = new ChatRepository();