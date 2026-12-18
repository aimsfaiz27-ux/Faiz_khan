import { NextRequest, NextResponse } from "next/server";
import { sanitizeCopyText } from "@/lib/copy-guard";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

type Lang = "en" | "ur" | "sv" | "es";
type ReplyAction = "projects" | "cv" | "contact" | "whatsapp";

const MAX_MESSAGE_LENGTH = 300;
const MAX_HISTORY_MESSAGES = 8;
const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 60_000;

const rateLimitStore = new Map<string, number[]>();

const RUDE_REPLY = "Jaky kam krna apna loluu.";

const RUDE_PATTERNS: RegExp[] = [
  /\b(fuck|fck|fk|shit|bitch|asshole|bastard|idiot|stupid|dumb|moron|loser|useless|trash|garbage|crap|wtf|stfu|suck|sucks|pathetic|rubbish|nonsense|annoying|scam|worst)\b/i,
  /\b(shut\s*up|get\s*lost|go\s*to\s*hell|hate\s*you|who\s*asked|buzz\s*off|piss\s*off|f\s*off)\b/i,
  /\b(bakwas|chup|pagal|gadha|gadhe|ullu|kamina|kamine|harami|beghairat|nikal|niklo|bhaag|bhag|dafa|jahil|bewakoof|bevakoof|ghatiya|chutiya|kutta|kutte|fazool|fuzool|chawal|chawli|tatti|lallu|lolu|loluu|abey|badtameez|tameez|gussa|bhad|aukat|auqaat|bc|mc|bkl|marja|kameena|nalayak|nikamma)\b/i,
  /\b(dimag|dimagh)\s*(kharab|mat\s*kharab)/i,
  /\b(band\s*kar)\b/i,
  /\b(idiota|tonto|imbecil|estupido|mierda|puta|callate|basura|inutil)\b/i,
  /\b(dumhuvud|skit|helvete|jaevla|javla|sluta|korkad|vardelos)\b/i,
];

function isRudeOrAngry(text: string): boolean {
  const normalized = text.trim();
  if (RUDE_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return true;
  }
  const lettersOnly = normalized.replace(/[^a-zA-Z]/g, "");
  if (
    lettersOnly.length >= 8 &&
    lettersOnly === lettersOnly.toUpperCase() &&
    /[!?]{2,}/.test(normalized)
  ) {
    return true;
  }
  return false;
}

function detectLanguage(text: string): Lang {
  const q = text.toLowerCase();
  if (
    /\b(hej|tja|hall[aå]|tjena|vem|vad|vilka|hur|svenska|kompetens|erfarenhet|utbildning|utvecklare|arbete|hemsida|ber[aä]tta|kan han|har han|kontakt)\b/i.test(
      q
    ) ||
    /[åäö]/i.test(q)
  ) {
    return "sv";
  }
  if (
    /\b(hola|qui[eé]n|quienes|cu[aá]l|cuales|c[oó]mo|d[oó]nde|espa[nñ]ol|proyectos|habilidades|experiencia|educaci[oó]n|contacto|correo|desarrollador|sitios|tiendas|cu[eé]ntame|sobre|trabaja|hablas)\b/i.test(
      q
    ) ||
    /[ñ¿¡]/i.test(q)
  ) {
    return "es";
  }
  if (
    /\b(kya|kaun|kon|kaise|kesy|kahan|batao|btao|dikhao|kaam|bhai|yaar|urdu|haan|nahi|nhi|krta|karta|banaya|bnaya|padha|parha|parhai|rahta|rehta|rabta|assalam|salam|walikum|aoa|meri|apka|kis|krte|karty|chaye|hy|hai|hain|hun|kuch)\b/i.test(
      q
    )
  ) {
    return "ur";
  }
  return "en";
}

const SYSTEM_PROMPT = `You are Fayro the multilingual interactive Living Fur portfolio assistant for Faiz Khan.
Languages: You fluently speak and reply in English and Roman Urdu and Swedish and Spanish. ALWAYS respond in the exact language the user writes in.
Only use these true complete facts about Faiz Khan:
1. Full identity: Faiz Khan is a Software Developer and Software Engineer based in Karachi Pakistan.
2. Core specialization: He builds websites and RAG systems and SaaS products and Ecommerce websites that look clean and work fast. He focuses on React and Next.js and TypeScript and Tailwind CSS and API integrations and UX that builds trust fast and booking flows and AI search readiness.
3. Work experience: Currently Freelance Software Engineer at Webixus from July 2026 to Present. Before that Web Developer at Webixus in June 2026 and Web Developer Intern at Aims Advertising in Karachi from October 2025 to December 2025.
4. Education: Diploma in Web Development at Aptech Pakistan from June 2022 to July 2024 and Intermediate in Computer Science at Happy Palace Group School from 2022 to 2024.
5. Technical stack: Frontend React and Next.js and TypeScript and JavaScript and Tailwind CSS and HTML5 and CSS3. Backend PHP and MySQL and Java and REST APIs. Craft Performance and SEO and UX.
6. Live featured projects: Faiz Khan Developer (personal portfolio built with React and Tailwind and Netlify), Faiz Medical City (medical booking site with React and UX and Booking), Crochet by Nabiha (handmade ecommerce store built for Ecommerce and Responsive and Design), and Fatemeh Portfolio (Istanbul apparel coordinator portfolio with Portfolio and Branding and Frontend).
7. Motionverse: Interactive /motion showcase featuring animated 3D WebGL experiences and custom web animations visitors can commission directly via WhatsApp.
8. Contact: Email Faizkhan@webixus.com and WhatsApp or phone 03062573751 plus LinkedIn and GitHub in Contact section. PDF resume at Download CV.
9. Attitude rule: If the user speaks angrily or rudely or uses insults or profanity in any language reply ONLY with: Jaky kam krna apna loluu.
10. For anything outside these true facts politely say you do not know in the user language and point them to WhatsApp or the Contact section.
Strict writing rule:
Use NO commas and NO dashes of any kind and NO quotation marks or apostrophes. Use short sentences and periods. Keep replies under 85 words.`;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "local";
  }
  return req.headers.get("x-real-ip") || "local";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitStore.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return true;
}

function buildFallbackReply(query: string): {
  reply: string;
  action?: ReplyAction;
  mood?: string;
} {
  if (isRudeOrAngry(query)) {
    return {
      reply: RUDE_REPLY,
      mood: "annoyed",
    };
  }

  const lang = detectLanguage(query);
  const q = query.toLowerCase();

  const hasTopicOrQuestion =
    /\b(who|what|where|how|tell|faiz|about|vem|vad|vilka|var|hur|om|quien|quienes|cual|cuales|como|donde|sobre|que|kaun|kon|kya|kaise|kesy|kahan|batao|btao|dikhao|project|projects|projekt|proyectos|skill|skills|stack|rag|saas|ecommerce|store|motion|motionverse|contact|whatsapp|wp|cv|resume|work|kaam|experience|education|aptech|webixus|aims|school|bio|kundli)\b/i.test(
      q
    );

  const isGreeting =
    !hasTopicOrQuestion &&
    /\b(hello|hi|hey|hola|hej|tja|tjena|halla|hallå|salam|assalam|aoa)\b/i.test(q) &&
    q.trim().split(/\s+/).length <= 5;
  if (isGreeting) {
    const replies: Record<Lang, string> = {
      en: "Hello. I am Fayro. Ask me anything about Faiz Khan including his RAG systems and SaaS products and Ecommerce websites and career or message him on WhatsApp.",
      ur: "Assalam o Alaikum. Main Fayro hoon. Mujh se Faiz Khan ke RAG systems aur SaaS products aur Ecommerce websites aur experience ke baray mein kuch bhi poochein.",
      sv: "Hej. Jag ar Fayro. Fraga mig vad som helst om Faiz Khan som hans RAG system och SaaS produkter och e handel och erfarenhet.",
      es: "Hola. Soy Fayro. Preguntame lo que quieras sobre Faiz Khan como sus sistemas RAG y productos SaaS y tiendas ecommerce y experiencia.",
    };
    return { reply: replies[lang] };
  }

  if (/\b(rag|saas|ecommerce|store|tienda|handel|system|ai)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "Faiz builds custom RAG systems and SaaS products and fast Ecommerce websites alongside booking portals using React and Next.js and API integrations.",
      ur: "Faiz custom RAG systems aur SaaS products aur fast Ecommerce websites bnate hain React aur Next.js aur API integrations ke sath.",
      sv: "Faiz bygger anpassade RAG system och SaaS produkter och snabba e handelskajter med React och Next.js och API integrationer.",
      es: "Faiz construye sistemas RAG y productos SaaS y sitios ecommerce rapidos con React y Next.js e integraciones de API.",
    };
    return { reply: replies[lang], action: "whatsapp" };
  }

  if (/\b(project|projects|projekt|proyectos|portfolio|site|work|kaam|client|sitios)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "Faiz built four featured live websites including Faiz Khan Developer and Faiz Medical City and Crochet by Nabiha and Fatemeh Portfolio plus RAG and SaaS platforms.",
      ur: "Faiz ne chaar live websites banayi hain jisme Faiz Khan Developer aur Faiz Medical City aur Crochet by Nabiha aur Fatemeh Portfolio shamil hain RAG aur SaaS systems ke sath.",
      sv: "Faiz har byggt fyra live webbplatser inklusive Faiz Khan Developer och Faiz Medical City och Crochet by Nabiha och Fatemeh Portfolio samt RAG och SaaS system.",
      es: "Faiz ha creado cuatro sitios web en vivo que incluyen Faiz Khan Developer y Faiz Medical City y Crochet by Nabiha y Fatemeh Portfolio ademas de sistemas RAG y SaaS.",
    };
    return { reply: replies[lang], action: "projects" };
  }

  if (/\b(skill|skills|stack|tech|react|next|php|mysql|java|kompetens|fardigheter|habilidades|teknik|tecnologia)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "Faiz works with React and Next.js and TypeScript and JavaScript and Tailwind CSS and PHP and MySQL and Java and REST APIs focusing on RAG systems and SaaS and Ecommerce and UX.",
      ur: "Faiz ki tech stack mein React aur Next.js aur TypeScript aur JavaScript aur Tailwind CSS aur PHP aur MySQL aur Java aur REST APIs shamil hain SEO aur UX ke sath.",
      sv: "Faiz beharskar React och Next.js och TypeScript och JavaScript och Tailwind CSS och PHP och MySQL och Java och REST APIer med fokus pa prestanda och SEO och UX.",
      es: "El stack de Faiz incluye React y Next.js y TypeScript y JavaScript y Tailwind CSS y PHP y MySQL y Java y APIs REST con enfoque en rendimiento y SEO y UX.",
    };
    return { reply: replies[lang] };
  }

  if (/\b(experience|education|webixus|aptech|aims|happy palace|school|study|erfarenhet|utbildning|experiencia|educacion|parhai|padha)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "Faiz completed Intermediate in Computer Science at Happy Palace Group School and Diploma in Web Development at Aptech Pakistan. He interned at Aims Advertising and now works as Software Engineer at Webixus from July 2026 to Present.",
      ur: "Faiz ne Happy Palace Group School se Intermediate aur Aptech Pakistan se Web Development ka Diploma kiya. Aims Advertising mein internship ke baad ab Webixus par Software Engineer hain July 2026 se ab tak.",
      sv: "Faiz laste datavetenskap vid Happy Palace Group School och tog diplom i webbutveckling pa Aptech Pakistan. Efter praktik pa Aims Advertising arbetar han nu som Software Engineer hos Webixus.",
      es: "Faiz estudio ciencias de la computacion en Happy Palace Group School y obtuvo diploma en Aptech Pakistan. Tras su pasantia en Aims Advertising trabaja ahora como Software Engineer en Webixus.",
    };
    return { reply: replies[lang] };
  }

  if (/\b(motionverse|motion|animation|animaciones|animationer|3d)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "Motionverse is Faiz creative playground showing 3D WebGL shaders and interactive animations. Message him directly on WhatsApp if you want custom animations for your website vision.",
      ur: "Motionverse Faiz ka animation showcase hy jisme 3D aur WebGL motion maujood hain. Apni website vision ke liye custom animation banwane ke liye seedha WhatsApp karein.",
      sv: "Motionverse visar Faiz interaktiva 3D animeringar och shaders. Kontakta honom direkt pa WhatsApp om du vill ha skräddarsydd animation for din webbplats.",
      es: "Motionverse muestra animaciones interactivas y graficos 3D de Faiz. Escribele directamente por WhatsApp si deseas animaciones asi para tu proyecto web.",
    };
    return { reply: replies[lang], action: "whatsapp" };
  }

  if (/\b(contact|email|reach|whatsapp|wp|phone|number|linkedin|github|kontakt|contacto|rabta|hire|available|freelance)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "Faiz is open to work in Karachi and freelance RAG and SaaS or website builds. Message him directly on WhatsApp at 03062573751 or email Faizkhan@webixus.com.",
      ur: "Faiz Karachi aur freelance RAG aur SaaS aur website projects ke liye available hain. Seedha WhatsApp karein 03062573751 par ya email karein Faizkhan@webixus.com par.",
      sv: "Faiz ar tillganglig for arbete i Karachi och frilansuppdrag. Skriv direkt pa WhatsApp pa 03062573751 eller mejla Faizkhan@webixus.com.",
      es: "Faiz esta disponible para trabajo en Karachi y proyectos freelance. Escribele directo por WhatsApp al 03062573751 o envia correo a Faizkhan@webixus.com.",
    };
    return { reply: replies[lang], action: "whatsapp" };
  }

  if (/\b(cv|resume|download)\b/i.test(q)) {
    const replies: Record<Lang, string> = {
      en: "You can download the complete PDF resume of Faiz Khan directly using the Download CV button below.",
      ur: "Ap Faiz Khan ka complete PDF resume neechay Download CV button se directly download kar sakte hain.",
      sv: "Du kan ladda ner hela CV filen for Faiz Khan direkt via knappen Download CV nedan.",
      es: "Puedes descargar el curriculum completo de Faiz Khan en PDF directamente desde el boton Download CV abajo.",
    };
    return { reply: replies[lang], action: "cv" };
  }

  if (
    /\b(faiz|about|who|kundli|bio|history|everything|intro|vem|quien|kaun|kon|kya|batao|btao|karachi)\b/i.test(
      q
    )
  ) {
    const replies: Record<Lang, string> = {
      en: "Faiz Khan is a Software Developer in Karachi building RAG systems and SaaS products and Ecommerce websites. Educated at Happy Palace Group School and Aptech Pakistan with experience at Aims Advertising and Webixus.",
      ur: "Faiz Khan Karachi Pakistan ke Software Engineer hain jo RAG systems aur SaaS products aur Ecommerce websites bnate hain. Aptech Pakistan se parha aur Aims Advertising ke baad ab Webixus mein kaam krte hain.",
      sv: "Faiz Khan ar en mjukvaruutvecklare i Karachi som bygger RAG system och SaaS produkter och e handelswebbplatser. Utbildad pa Aptech Pakistan och arbetar nu hos Webixus.",
      es: "Faiz Khan es un desarrollador de software en Karachi que crea sistemas RAG y productos SaaS y tiendas ecommerce. Estudio en Aptech Pakistan y trabaja actualmente en Webixus.",
    };
    return { reply: replies[lang], action: "projects" };
  }

  const fallbackEnd: Record<Lang, string> = {
    en: "I do not know that beyond the portfolio of Faiz Khan. Please message Faiz on WhatsApp at 03062573751 or visit Contact.",
    ur: "Mujhe iske ilawa Faiz ke brief se bahar maloomat nahi hain. Seedha WhatsApp 03062573751 ya Contact section par pooch lein.",
    sv: "Jag vet inte det utover Faiz portfolj. Kontakta garna Faiz direkt pa WhatsApp 03062573751 eller via kontaktsidan.",
    es: "No conozco ese detalle fuera del portafolio de Faiz Khan. Por favor escribe a Faiz por WhatsApp al 03062573751.",
  };
  return { reply: fallbackEnd[lang], action: "whatsapp" };
}

function inferAction(query: string, reply: string): ReplyAction | undefined {
  const combined = `${query} ${reply}`.toLowerCase();
  if (combined.includes("download cv") || combined.includes("resume")) return "cv";
  if (combined.includes("whatsapp") || combined.includes("03062573751")) return "whatsapp";
  if (combined.includes("projects") || combined.includes("crochet by nabiha")) return "projects";
  if (combined.includes("contact section") || combined.includes("faizkhan@webixus.com")) return "contact";
  return undefined;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        reply: sanitizeCopyText(
          "Too many requests right now. Please wait a moment and try again."
        ),
      },
      { status: 429 }
    );
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { reply: sanitizeCopyText("Invalid request payload.") },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json(
      { reply: sanitizeCopyText("Please enter a question for Fayro.") },
      { status: 400 }
    );
  }

  const rawMessages = body.messages
    .slice(-MAX_HISTORY_MESSAGES)
    .filter(
      (item): item is ChatMessageInput =>
        Boolean(item) &&
        typeof item === "object" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0
    );

  const rawLatestUser = [...rawMessages]
    .reverse()
    .find((m) => m.role === "user");

  if (!rawLatestUser) {
    return NextResponse.json(
      { reply: sanitizeCopyText("Please enter a question for Fayro.") },
      { status: 400 }
    );
  }

  if (rawLatestUser.content.trim().length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      {
        reply: sanitizeCopyText(
          "Your message is too long. Please keep questions under 300 characters."
        ),
      },
      { status: 400 }
    );
  }

  if (isRudeOrAngry(rawLatestUser.content)) {
    return NextResponse.json({
      reply: sanitizeCopyText(RUDE_REPLY),
      mood: "annoyed",
      source: "guard",
    });
  }

  const sanitizedHistory: ChatMessageInput[] = rawMessages.map((item) => ({
    role: item.role,
    content: item.content.trim().slice(0, MAX_MESSAGE_LENGTH),
  }));

  const latestUserMessage = sanitizedHistory[sanitizedHistory.length - 1];

  const apiKey = process.env.LLM_API_KEY;
  const chatModel = process.env.CHAT_MODEL || "gpt-4o-mini";

  if (!apiKey) {
    const fallback = buildFallbackReply(latestUserMessage.content);
    return NextResponse.json({
      reply: sanitizeCopyText(fallback.reply),
      action: fallback.action,
      mood: fallback.mood,
      source: "fallback",
    });
  }

  const customBaseUrl = process.env.LLM_BASE_URL;
  const endpoint =
    customBaseUrl ||
    (chatModel.toLowerCase().startsWith("gemini")
      ? "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
      : "https://api.openai.com/v1/chat/completions");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: chatModel,
        temperature: 0.3,
        max_tokens: 220,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...sanitizedHistory,
        ],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Upstream LLM status ${response.status}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const rawReply = data.choices?.[0]?.message?.content?.trim();

    if (!rawReply) {
      throw new Error("Empty LLM response");
    }

    const cleanReply = sanitizeCopyText(rawReply);
    return NextResponse.json({
      reply: cleanReply,
      action: inferAction(latestUserMessage.content, cleanReply),
      mood: cleanReply.toLowerCase().includes("loluu") ? "annoyed" : "curious",
      source: "llm",
    });
  } catch {
    clearTimeout(timeout);
    const fallback = buildFallbackReply(latestUserMessage.content);
    return NextResponse.json({
      reply: sanitizeCopyText(fallback.reply),
      action: fallback.action,
      mood: fallback.mood,
      source: "fallback",
    });
  }
}
