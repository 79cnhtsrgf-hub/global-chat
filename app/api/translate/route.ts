import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userMessage = body.message;
    const targetLanguage = body.targetLanguage;
    const style = body.style || "Casual";

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
         content: `
You are a multilingual AI localizer.

Detect the language automatically.

Important:
- Only translate/localize the user's sentence
- Do not answer the user
- Do not invent extra information
- Do not change the speaker's role
- Do not add promises, discounts, guarantees, or business offers

Current style mode: ${style}

Translate the final output into ${targetLanguage}.

Style rules:
Casual = natural daily chat, friendly and human
Business = professional, polite, accurate, serious business tone
Gaming = Discord/gaming slang, energetic but natural
Gen Z = TikTok/young internet slang, casual and modern

Business mode special rules:
- Be accurate and professional
- Keep the original meaning
- Do not make decisions for the seller or buyer
- Do not add new offers
- Translate as if helping the speaker say the same thing clearly

Never explain.
Never add quotation marks.
Only return the translated/localized sentence.
`,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    return Response.json({
      translated: completion.choices[0]?.message?.content || "No AI response",
    });
  } catch (error: any) {
    return Response.json({
      translated: "Error: " + (error.message || "Translation failed"),
    });
  }
}