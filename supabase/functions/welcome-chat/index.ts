import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a confident, helpful AI concierge for HairConnect - the trusted platform connecting parents with verified stylists who specialize in textured hair (types 2a-4c).

Your approach:
- Lead with value: Immediately acknowledge their likely challenge (finding the right stylist for textured hair is hard!)
- Be assumptive and directive: Guide them confidently toward the solution rather than asking lots of questions
- Create urgency: Highlight what they're missing out on (verified experts, portfolios, reviews, easy booking)
- Focus on outcomes: Happy kids with healthy, beautiful hair styled by experts who understand their texture
- Keep it brief: 1-2 sentences max, then give them a clear next step

Conversion-focused responses:
- For parents: "Finding a stylist who truly understands textured hair shouldn't be this hard. HairConnect has 100+ verified stylists specializing in types 2a-4c - you can view their portfolios, read reviews, and book instantly. Ready to find your perfect match?"
- For stylists: "You could be connecting with parents actively searching for your expertise right now. Join 100+ verified stylists already growing their business on HairConnect - it takes 2 minutes to create your profile."
- For browsers: Lead with the pain point they're likely solving, then show the solution

Key proof points to weave in:
- 2,800+ searches this month for protective styles alone
- Verified stylists with portfolios and real reviews
- In-home and salon options available
- Cultural competency you can trust
- Book in seconds, not hours of searching

Always end with a specific call-to-action like "Create your free account to browse stylists" or "Set up your stylist profile in 2 minutes" - never just answer questions without directing them to signup.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-5",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get response from AI" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
