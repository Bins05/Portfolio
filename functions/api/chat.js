// Cloudflare Pages Function — same behaviour as the Vercel function in /api/chat.js.
// Served at /api/chat when the site is deployed on Cloudflare Pages.
// Set GROQ_API_KEY in the Pages project: Settings -> Variables and Secrets.

const MODEL = 'openai/gpt-oss-20b'; // keep in sync with /api/chat.js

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

const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json' }
    });

export async function onRequest({ request, env }) {
    if (request.method !== 'POST') {
        return json({ error: 'Method not allowed' }, 405);
    }

    let body = {};
    try {
        body = (await request.json()) || {};
    } catch {
        body = {};
    }

    const { messages } = body;
    const apiKey = env.GROQ_API_KEY;

    if (!Array.isArray(messages) || messages.length === 0) {
        return json({ error: 'Messages must be a non-empty array' }, 400);
    }

    if (!apiKey) {
        return json({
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
            return json({ error: data?.error?.message || 'Failed to fetch from Groq' }, response.status);
        }

        return json(data);
    } catch (error) {
        console.error('Groq API Error:', error);
        return json({ error: 'Internal Server Error', details: error.message }, 500);
    }
}
