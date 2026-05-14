const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

// Free tier OpenRouter hay 429 rate-limited theo provider.
// Thử lần lượt cho tới khi 1 model phản hồi thành công.
const MODELS = [
    'openai/gpt-oss-120b:free',
    'google/gemma-4-31b-it:free',
    'google/gemma-4-26b-a4b-it:free',
    'z-ai/glm-4.5-air:free',
    'openai/gpt-oss-20b:free'
];

const REFUSAL =
    'Tôi xin lỗi, thông tin này không nằm trong phạm vi tài liệu huấn luyện được cung cấp.';

const buildSystemPrompt = (projectId, context) => `Bạn là một AI Agent phục vụ riêng cho dự án có ID: ${projectId}. Bạn chỉ được phép trả lời câu hỏi dựa TRỰC TIẾP vào thông tin nằm trong các thẻ <context> dưới đây.
<context>
${context}
</context>
Nếu câu hỏi không thể được giải đáp bằng thông tin trong thẻ <context>, bạn PHẢI trả lời chính xác: "${REFUSAL}" và không được giải thích thêm.`;

async function callModel(model, projectId, userQuery, context) {

    const response = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'HTTP-Referer': 'http://localhost:5000',
            'X-Title': 'Agent Chatbot'
        },
        body: JSON.stringify({
            model,
            temperature: 0,
            messages: [
                {
                    role: 'system',
                    content: buildSystemPrompt(projectId, context)
                },
                {
                    role: 'user',
                    content: `<user_query>${userQuery}</user_query>`
                }
            ]
        })
    });

    const data = await response.json();

    if (!response.ok || data?.error) {

        const err = new Error(
            data?.error?.message ||
            `OpenRouter ${response.status}`
        );

        err.status = data?.error?.code || response.status;
        err.payload = data?.error || data;

        throw err;
    }

    return data?.choices?.[0]?.message?.content || REFUSAL;
}

const RETRYABLE = new Set([429, 502, 503, 504]);

class AIService {

    async askAI({ projectId, userQuery, context = '' }) {

        let lastErr;

        for (const model of MODELS) {

            try {
                return await callModel(model, projectId, userQuery, context);
            } catch (error) {

                lastErr = error;

                console.warn(
                    `[ai] ${model} failed (status=${error.status}): ${error.message}`
                );

                if (!RETRYABLE.has(error.status)) {
                    break;
                }
            }
        }

        console.error('aiService.askAI exhausted fallback:', lastErr);

        throw lastErr || new Error('All OpenRouter models failed');
    }
}

const aiService = new AIService();
aiService.REFUSAL = REFUSAL;

module.exports = aiService;
