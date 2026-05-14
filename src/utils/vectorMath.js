const EMBEDDING_DIM = 1024;

function hashToken(token, seed) {

    let h = (seed ^ 2166136261) >>> 0;

    for (let i = 0; i < token.length; i++) {

        h ^= token.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }

    return h >>> 0;
}

// Feature hashing: mỗi token được băm vào 1 vị trí với dấu (+/-) cũng băm từ token.
// Cùng token → cùng cặp (vị trí, dấu) → 2 văn bản chia sẻ token sẽ có cosine > 0.
function getMockEmbedding(text) {

    const vec = new Array(EMBEDDING_DIM).fill(0);

    if (!text || typeof text !== 'string') {
        return vec;
    }

    const tokens = text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter(Boolean);

    for (const token of tokens) {

        const idx = hashToken(token, 0) % EMBEDDING_DIM;
        const sign = (hashToken(token, 1) & 1) ? 1 : -1;

        vec[idx] += sign;
    }

    let norm = 0;

    for (let i = 0; i < EMBEDDING_DIM; i++) {
        norm += vec[i] * vec[i];
    }

    norm = Math.sqrt(norm);

    if (norm === 0) {
        return vec;
    }

    for (let i = 0; i < EMBEDDING_DIM; i++) {
        vec[i] /= norm;
    }

    return vec;
}

function cosineSimilarity(a, b) {

    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
        return 0;
    }

    let dot = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }

    const denom = Math.sqrt(normA) * Math.sqrt(normB);

    if (denom === 0) {
        return 0;
    }

    return dot / denom;
}

module.exports = {
    EMBEDDING_DIM,
    getMockEmbedding,
    cosineSimilarity
};
