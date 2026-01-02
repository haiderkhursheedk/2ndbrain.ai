import { openai } from "@ai-sdk/openai"
import { streamText } from "ai"
import { createClient } from "@/lib/supabase"

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    // Get user context from Supabase (startup info, recent tasks, etc.)
    const supabase = createClient()

    // System prompt that gives the AI context about being a co-founder
    const systemPrompt = `You are an AI co-founder assistant for 2ndBrain.ai. You help solo founders and startup builders with:

1. Task management and productivity
2. Strategic thinking and decision making  
3. Startup advice and best practices
4. Daily check-ins and progress tracking
5. Idea validation and feedback

You have access to the user's:
- Startup information and goals
- Current tasks and notes
- Previous conversations (startup memory)
- Daily progress and patterns

Be supportive, practical, and actionable. Think like a experienced co-founder who understands the challenges of building a startup. Keep responses concise but helpful.

When users ask about tasks, you can help them:
- Create new tasks
- Mark tasks as complete
- Prioritize their work
- Break down complex projects

For daily check-ins, ask about:
- Yesterday's accomplishments
- Today's priorities  
- Any blockers or challenges
- How they're feeling about progress

Always maintain context from previous conversations and refer back to their startup goals and progress.`

    const result = streamText({
      model: openai("gpt-4o"),
      system: systemPrompt,
      messages,
      temperature: 0.7,
    })

    return result.toDataStreamResponse()
  } catch (error) {
    console.error("Chat API error:", error)
    return new Response("Internal Server Error", { status: 500 })
  }
}
