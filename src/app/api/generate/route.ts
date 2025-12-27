import { NextRequest, NextResponse } from "next/server";

const STYLE_PROMPTS: Record<string, string> = {
  believable: "Create a realistic, believable excuse that could actually work. Keep it simple and plausible.",
  absurd: "Create a completely ridiculous, over-the-top excuse that's obviously fake but hilarious. Be creative and weird!",
  medical: "Create a health-related excuse. Can range from believable to slightly exaggerated.",
  technical: "Create a technical/technology-related excuse involving devices, internet, or apps not working.",
  family: "Create a family emergency excuse. Urgent but not too dramatic.",
  philosophical: "Create a deeply philosophical excuse that questions the very nature of obligations and existence.",
  dramatic: "Create an extremely dramatic, soap-opera level excuse with maximum theatrics.",
  honest: "Create a brutally honest excuse that's actually the real reason people don't want to do things.",
};

const CATEGORY_CONTEXTS: Record<string, string> = {
  work: "for not going to work or missing a work deadline",
  school: "for not attending school or not submitting homework",
  meeting: "for not attending a meeting or being late to one",
  party: "for not going to a party or social event",
  date: "for canceling a date or not showing up",
  gym: "for skipping the gym or workout session",
  family: "for not attending a family gathering or event",
  text: "for not replying to a text message for a long time",
};

// Mock excuses for demo (when no API key)
const MOCK_EXCUSES: Record<string, Record<string, string[]>> = {
  work: {
    believable: [
      "I woke up with a terrible migraine and can barely look at screens right now. I'll try to catch up tomorrow.",
      "My car wouldn't start this morning and the mechanic can't look at it until this afternoon.",
      "I have a plumber coming to fix an emergency leak - water is everywhere and I can't leave.",
    ],
    absurd: [
      "A family of raccoons has taken over my car and they seem organized. I'm waiting for animal control but they've already appointed a leader.",
      "I accidentally superglued myself to my bed while doing a craft project last night. Send help.",
      "My neighbor's pet peacock escaped and is blocking my front door. It's very aggressive and knows karate.",
    ],
    medical: [
      "I ate something suspicious yesterday and my stomach has been staging a full rebellion since 3 AM.",
      "I threw out my back reaching for the snooze button. The irony is not lost on me.",
      "My allergies are so bad today that I look like I've been crying for 72 hours straight.",
    ],
    technical: [
      "My internet has been down since last night and the provider says it won't be fixed until this evening.",
      "Windows decided to do a mandatory update that's been stuck at 47% for three hours.",
      "My laptop keyboard suddenly started typing in Wingdings and I can't figure out how to fix it.",
    ],
    dramatic: [
      "I had a spiritual awakening at 4 AM and I need to process what the universe is telling me.",
      "My houseplant died and I'm too emotionally devastated to function in society today.",
      "I looked in the mirror this morning and didn't recognize myself. I need a personal day to find my identity.",
    ],
    honest: [
      "I stayed up too late watching true crime documentaries and now I'm too tired to pretend to be productive.",
      "My bed was just too comfortable and the outside world seemed too overwhelming.",
      "I genuinely just don't want to go today. I need a mental health day to stare at walls.",
    ],
  },
  school: {
    believable: [
      "I had a family emergency last night and couldn't finish the assignment. Can I get an extension?",
      "I've been dealing with a really bad cold and couldn't focus on studying.",
      "My laptop crashed and I lost all my work. I'm trying to recover the files.",
    ],
    absurd: [
      "My dog ate my homework, then my cat ate my dog, and now I'm too traumatized to come to class.",
      "I was abducted by aliens who wanted to learn about Earth's education system. They gave me a C+.",
      "A time traveler from the future told me this class doesn't exist in 2050, so attending felt pointless.",
    ],
    honest: [
      "I procrastinated until 2 AM, panicked, gave up, and now I'm accepting the consequences.",
      "I was watching YouTube tutorials on productivity instead of actually being productive.",
      "Netflix autoplayed the next episode 17 times and I have no self-control.",
    ],
  },
  meeting: {
    believable: [
      "I have a conflict with another meeting that was scheduled at the last minute. Can we reschedule?",
      "I'm dealing with an urgent client issue that needs immediate attention.",
      "I'm not feeling well and don't want to risk infecting everyone on the call.",
    ],
    absurd: [
      "I'm currently trapped in an escape room and they won't let me leave until I solve the final puzzle.",
      "My evil twin showed up and we need to settle some things. Family drama, you know?",
      "I've been selected for jury duty on a case involving whether a hot dog is a sandwich.",
    ],
    philosophical: [
      "I've been contemplating the futility of meetings in the grand scheme of existence.",
      "What even is a 'meeting'? Is it not just organized collective suffering?",
      "I realized this meeting could have been an email, and that email could have been silence.",
    ],
  },
  party: {
    believable: [
      "I'm coming down with something and don't want to get everyone sick.",
      "I completely forgot about a family commitment I can't get out of.",
      "I'm exhausted from work and wouldn't be good company anyway.",
    ],
    absurd: [
      "I'm in a heated chess tournament with my refrigerator and I'm losing badly.",
      "My horoscope specifically said to avoid social gatherings during Mercury retrograde.",
      "I promised my houseplants I'd spend quality time with them tonight.",
    ],
    honest: [
      "My social battery is completely drained and I need to recharge alone.",
      "I'd rather stay home in my pajamas watching Netflix, and I'm not even sorry.",
      "I used up all my extrovert energy earlier this week and I'm running on empty.",
    ],
  },
  text: {
    believable: [
      "Sorry, my phone was on silent and I just saw this!",
      "I was in back-to-back meetings all day and couldn't check my phone.",
      "My phone died and I just got home to charge it.",
    ],
    absurd: [
      "I was kidnapped by a group of mimes. I couldn't call for help because... you know.",
      "I dropped my phone in a vat of cheese at a fondue party. Just got a new one.",
      "A wizard put a curse on me that made me unable to see notifications. Just broke the spell.",
    ],
    honest: [
      "I saw the message, got anxious about responding, and then forgot about it for 3 days.",
      "I was too tired to form a coherent sentence and kept putting it off.",
      "I read it, thought 'I'll reply later', and then my ADHD said 'no you won't'.",
    ],
  },
};

function getRandomExcuse(categoryId: string, styleId: string): string {
  const categoryExcuses = MOCK_EXCUSES[categoryId] || MOCK_EXCUSES.work;
  const styleExcuses = categoryExcuses[styleId] || categoryExcuses.believable || Object.values(categoryExcuses)[0];
  
  if (Array.isArray(styleExcuses)) {
    return styleExcuses[Math.floor(Math.random() * styleExcuses.length)];
  }
  
  // Fallback
  const allExcuses = Object.values(categoryExcuses).flat();
  return allExcuses[Math.floor(Math.random() * allExcuses.length)];
}

function calculateBelievability(excuse: string, styleId: string): number {
  let base = 50;

  // Style-based adjustments
  switch (styleId) {
    case "believable":
      base = 70 + Math.random() * 25;
      break;
    case "absurd":
      base = 5 + Math.random() * 20;
      break;
    case "medical":
      base = 60 + Math.random() * 30;
      break;
    case "technical":
      base = 55 + Math.random() * 30;
      break;
    case "family":
      base = 65 + Math.random() * 30;
      break;
    case "philosophical":
      base = 10 + Math.random() * 30;
      break;
    case "dramatic":
      base = 15 + Math.random() * 35;
      break;
    case "honest":
      base = 40 + Math.random() * 40;
      break;
    default:
      base = 40 + Math.random() * 40;
  }

  // Length adjustment (shorter excuses often more believable)
  if (excuse.length < 100) base += 5;
  if (excuse.length > 200) base -= 5;

  return Math.min(Math.max(Math.round(base), 5), 98);
}

export async function POST(request: NextRequest) {
  try {
    const { categoryId, styleId } = await request.json();

    if (!categoryId || !styleId) {
      return NextResponse.json(
        { error: "Category and style are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    let excuse: string;

    if (apiKey) {
      // Use OpenAI API
      const stylePrompt = STYLE_PROMPTS[styleId] || STYLE_PROMPTS.believable;
      const categoryContext = CATEGORY_CONTEXTS[categoryId] || CATEGORY_CONTEXTS.work;

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `You are an excuse generator. Generate creative, funny excuses.
${stylePrompt}

Rules:
- Keep it to 1-3 sentences
- Make it entertaining
- Don't include any preamble, just the excuse itself
- Write as if you're the person giving the excuse`,
            },
            {
              role: "user",
              content: `Generate a ${styleId} excuse ${categoryContext}`,
            },
          ],
          temperature: 0.9,
          max_tokens: 150,
        }),
      });

      if (!response.ok) {
        throw new Error("OpenAI API error");
      }

      const data = await response.json();
      excuse = data.choices[0].message.content.replace(/^["']|["']$/g, "");
    } else {
      // Use mock excuses
      await new Promise((resolve) => setTimeout(resolve, 1000));
      excuse = getRandomExcuse(categoryId, styleId);
    }

    const believability = calculateBelievability(excuse, styleId);

    return NextResponse.json({
      excuse,
      believability,
      categoryId,
      styleId,
    });
  } catch (error) {
    console.error("Generate API error:", error);
    return NextResponse.json(
      { error: "Failed to generate excuse" },
      { status: 500 }
    );
  }
}

