const MODEL = 'openai/gpt-oss-20b'; // Groq's fastest current model (900+ tokens/sec). Llama 3.1 8B / 3.3 70B are deprecated on Groq as of June 2026.

const fallbackReply = (messages) => {
    const question = String(messages.at(-1)?.content || '').toLowerCase();
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(question)) {
        return "Hi! I'm Vince's portfolio assistant. Ask me about his skills, projects, experience, or contact details.";
    }
    if (question.includes('skill') || question.includes('technology') || question.includes('stack')) {
        return "Vince works with C++, Java, Python, HTML, CSS, JavaScript, and Flutter. He is especially interested in web and mobile development.";
    }
    if (question.includes('experience') || question.includes('intern') || question.includes('highly succeed') || question.includes('hackathon') || question.includes('organization')) {
        return "Vince is a QA Intern at Highly Succeed Inc. He also joins hackathons and innovation challenges and is a member of the ACM Organization at FEU Tech.";
    }
    if (question.includes('contact') || question.includes('email') || question.includes('github')) {
        return "You can contact Vince at marianovince03@gmail.com, visit github.com/Bins05, or follow darryl_mriano on Instagram.";
    }
    if (question.includes('project') || question.includes('portfolio')) {
        return "Vince is building web and mobile application projects while exploring emerging technologies. His RedxChess experience is also available on the Play page.";
    }
    return "I'm Vince's portfolio assistant. Ask me about Vince's skills, experience, projects, or how to contact him.";
};

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { messages } = req.body || {};
    const apiKey = process.env.GROQ_API_KEY;

    if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Messages must be a non-empty array' });
    }

    if (!apiKey) {
        return res.status(200).json({
            choices: [{ message: { role: 'assistant', content: fallbackReply(messages) } }],
            fallback: true
        });
    }

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: MODEL,
                messages,
                temperature: 0.7,
                max_tokens: 300
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('Groq API Error:', data);
            return res.status(response.status).json({
                error: data?.error?.message || 'Failed to fetch from Groq'
            });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error('Groq API Error:', error);
        return res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
}
