require('dotenv').config();
// const OpenAI = require('openai');
// const openai = new OpenAI({ apiKey: process.env.openai_api_key });

const chat = async (req, res) => {
    const { message, context } = req.body;

    // Mock Response for prototype
    // In production, uncomment OpenAI code below

    let reply = "I'm your AI cooking assistant. How can I help you today?";

    if (message.toLowerCase().includes('substitute')) {
        reply = "For substitutions, you can often use yogurt instead of cream, or maple syrup instead of honey. What specifically are you looking to substitute?";
    } else if (message.toLowerCase().includes('step')) {
        reply = "Cooking steps are usually sequential. Make sure to prep your ingredients first!";
    } else if (context && context.recipeTitle) {
        reply = `I see you're cooking ${context.recipeTitle}. That's a great choice! Need help with a specific step?`;
    }

    // OpenAI Implementation (Commented out)
    /*
    try {
        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a helpful cooking assistant." }, { role: "user", content: message }],
            model: "gpt-3.5-turbo",
        });
        reply = completion.choices[0].message.content;
    } catch (error) {
        console.error(error);
    }
    */

    res.json({ reply });
};

module.exports = { chat };
