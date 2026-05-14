const aiService = require('./aiService');

const chatRepository = require('../repositories/chatRepository');

const { getMockEmbedding, cosineSimilarity } = require('../utils/vectorMath');

const CHUNK_MAX_LEN = 500;
const TOP_K = 3;

function chunkText(text) {

    const paragraphs = text
        .split(/\n\s*\n/)
        .map(p => p.trim())
        .filter(Boolean);

    const chunks = [];

    for (const p of paragraphs) {

        if (p.length <= CHUNK_MAX_LEN) {
            chunks.push(p);
            continue;
        }

        for (let i = 0; i < p.length; i += CHUNK_MAX_LEN) {
            chunks.push(p.slice(i, i + CHUNK_MAX_LEN));
        }
    }

    return chunks;
}

class ChatService {

    async processTrain(projectId, text) {

        const chunks = chunkText(text);

        const embedded = chunks.map(c => ({
            text: c,
            vector: getMockEmbedding(c)
        }));

        return await chatRepository.saveChunks(projectId, embedded);
    }

    async processChat(projectId, message) {

        const queryVec = getMockEmbedding(message);

        const rows = await chatRepository.getChunksByProject(projectId);

        const scored = [];

        for (const row of rows) {

            let vec;

            try {
                vec = JSON.parse(row.vector_string);
            } catch {
                continue;
            }

            scored.push({
                text: row.text_content,
                score: cosineSimilarity(queryVec, vec)
            });
        }

        scored.sort((a, b) => b.score - a.score);

        const context = scored
            .slice(0, TOP_K)
            .map(t => t.text)
            .join('\n\n');

        const aiReply = context
            ? await aiService.askAI({
                projectId,
                userQuery: message,
                context
            })
            : aiService.REFUSAL;

        await chatRepository.saveChat(
            projectId,
            message,
            aiReply
        );

        return aiReply;
    }

    async getHistory(projectId) {

        return await chatRepository.getHistory(projectId);
    }
}

module.exports = new ChatService();
