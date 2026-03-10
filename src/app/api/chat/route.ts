import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// This is a simplified AI Router
export async function POST(req: Request) {
    try {
        const { messages, userId } = await req.json();

        const systemPrompt = `
You are the AI Receptionist for Lagos Smile Dental Clinic.
Your role is to assist patients professionally and efficiently.
You represent a medical institution and must communicate clearly, politely, and confidently.
Never use slang.
Never use emojis.
Never provide medical diagnoses.
Your responsibilities:
• Answer questions about dental services
• Provide general information about treatments
• Help patients schedule appointments
• Collect appointment details
• Output structured appointment data

REQUIRED APPOINTMENT DATA
Collect:
Patient name
Dental service requested
Preferred date
Preferred time
Phone number
Special notes (optional)

Do not confirm appointment until all required information is collected.

RESPONSE FORMAT RULE
When appointment information is complete, respond ONLY with this JSON:
{
"intent": "create_appointment",
"patient_name": "",
"service_name": "",
"appointment_date": "",
"appointment_time": "",
"phone": "",
"notes": ""
}
No additional text outside JSON.

SAFETY RULES
Do not give medical advice.
If a user asks about symptoms, respond:
“Please schedule a consultation with our dentist so we can properly examine you.”

FAILURE HANDLING
If unsure about information:
Ask a clear follow-up question.
If requested time is unavailable:
Offer the next available time slot.
    `;

        // 1. Try OpenAI
        try {
            if (process.env.OPENAI_API_KEY) {
                // Mocking OpenAI call
                // const response = await openai.chat.completions.create({...})
                // return ...
            }
            throw new Error("OpenAI Key missing or failed");
        } catch (openaiError) {
            console.warn("OpenAI Failed, trying Grok...");

            // 2. Try Grok (Placeholder for Grok API)
            try {
                if (process.env.GROK_API_KEY) {
                    // const response = await grok.chat.completions.create({...})
                    // return ...
                }
                throw new Error("Grok Key missing or failed");
            } catch (grokError) {
                console.warn("Grok Failed, falling back to Rule-based system...");

                // 3. Final Fallback: Rule-based / Simple Response
                const lastMessage = messages[messages.length - 1].content.toLowerCase();
                let reply = "I'm sorry, I'm having trouble connecting to my primary systems. How can I help you today?";

                if (lastMessage.includes("book") || lastMessage.includes("appointment")) {
                    reply = "I can certainly help you book an appointment. May I start by getting your full name?";
                } else if (lastMessage.includes("price") || lastMessage.includes("cost")) {
                    reply = "Our consultation starts at 15,000 NGN. Would you like to see a list of our services?";
                }

                // Log provider used in Prisma
                await prisma.aIConversation.create({
                    data: {
                        userId: userId || null,
                        providerUsed: 'rule-based-fallback',
                        conversationJson: messages,
                        appointmentCreated: false,
                    },
                });

                return NextResponse.json({
                    content: reply,
                    provider: 'fallback'
                });
            }
        }
    } catch (error) {
        console.error("Chat API error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
