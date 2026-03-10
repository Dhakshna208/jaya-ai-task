const Groq = require('groq-sdk');
const dotenv = require('dotenv');

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const decomposeTask = async (taskTitle) => {
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: 'You are a smart productivity assistant. Break down the task into 5 actionable sub-tasks. Respond ONLY with a JSON object: {"subtasks": ["task1", "task2", "task3", "task4", "task5"]}.'
                },
                {
                    role: 'user',
                    content: `Break down this task: "${taskTitle}"`
                }
            ],
            model: 'llama-3.1-8b-instant',
            temperature: 0.1,
            response_format: { type: 'json_object' }
        });

        const content = chatCompletion.choices[0].message.content;
        const data = JSON.parse(content);
        return data.subtasks || [];
    } catch (error) {
        console.error('Groq AI Error:', error);
        throw error;
    }
};

const analyzeDay = async (tasks) => {
    try {
        const taskList = tasks.map(t => `- ${t.title} (Priority: ${t.priority})`).join('\n');
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: 'You are a elite productivity strategist. Analyze the user\'s task list and provide a single, powerful 2-sentence piece of advice on how to conquer the day. Be punchy and encouraging.'
                },
                {
                    role: 'user',
                    content: `Here are my tasks for today:\n${taskList}\nWhat's my move?`
                }
            ],
            model: 'llama-3.1-8b-instant',
            temperature: 0.7,
        });

        return chatCompletion.choices[0].message.content;
    } catch (error) {
        console.error('Groq Analysis Error:', error);
        throw error;
    }
};

const parseNaturalLanguageTask = async (text) => {
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: 'You are a smart task extractor. Extract title, category (tag), and priority (low, medium, high, urgent). Respond ONLY with a JSON object: {"title": "...", "priority": "...", "tag": "..."}.'
                },
                {
                    role: 'user',
                    content: `Extract task info from: "${text}"`
                }
            ],
            model: 'llama-3.1-8b-instant',
            temperature: 0.1,
            response_format: { type: 'json_object' }
        });

        return JSON.parse(chatCompletion.choices[0].message.content);
    } catch (error) {
        console.error('Groq Parsing Error:', error);
        throw error;
    }
};

module.exports = { decomposeTask, analyzeDay, parseNaturalLanguageTask };
