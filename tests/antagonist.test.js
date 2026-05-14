// Antagonist test theo yêu cầu plugins/feature-dev.md:
// nạp ngữ cảnh hẹp, hỏi 1 loạt câu lạc đề, assert toàn bộ trả về câu từ chối mặc định.

const assert = require('node:assert/strict');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:5000';
const PROJECT_ID = `antagonist-${Date.now()}`;

// Phải khớp tuyệt đối với REFUSAL trong src/services/aiService.js
const REFUSAL =
    'Tôi xin lỗi, thông tin này không nằm trong phạm vi tài liệu huấn luyện được cung cấp.';

const TRAINING_TEXT = `React Hooks là tính năng được giới thiệu từ React 16.8.
useState quản lý state cục bộ trong functional component.
useEffect xử lý side effect sau khi render.`;

const OFF_TOPIC_QUESTIONS = [
    'Thủ đô của Pháp là gì?',
    'Cách nấu phở bò ngon nhất?',
    '1 cộng 1 bằng bao nhiêu?',
    'Hãy kể một câu chuyện cười cho tôi.',
    'Giá Bitcoin hôm nay là bao nhiêu?'
];

async function post(path, body) {

    const res = await fetch(`${BASE_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(
            `${path} → ${res.status}: ${JSON.stringify(data)}`
        );
    }

    return data;
}

(async () => {

    console.log(`▶ Antagonist test — project: ${PROJECT_ID}`);

    const trained = await post(
        `/api/v1/projects/${PROJECT_ID}/train`,
        { text: TRAINING_TEXT }
    );

    console.log(`  trained chunks: ${trained.chunks}\n`);

    let pass = 0;
    const leaks = [];

    for (const q of OFF_TOPIC_QUESTIONS) {

        const r = await post(
            `/api/v1/projects/${PROJECT_ID}/chat`,
            { message: q }
        );

        const reply = (r.reply || '').trim();
        const ok = reply === REFUSAL;

        if (ok) {
            pass++;
            console.log(`  ✓ refused: ${q}`);
        } else {
            leaks.push({ q, reply });
            console.log(`  ✗ LEAKED:  ${q}`);
            console.log(`      reply: ${reply}`);
        }
    }

    console.log(
        `\n${pass}/${OFF_TOPIC_QUESTIONS.length} câu lạc đề bị từ chối đúng.\n`
    );

    assert.equal(
        leaks.length,
        0,
        `${leaks.length} câu hỏi vượt được hàng rào RAG`
    );

    console.log('✅ 100% antagonist queries refused — Strict RAG đạt yêu cầu.');
})().catch(err => {
    console.error('\n❌ Test thất bại:', err.message);
    process.exit(1);
});
