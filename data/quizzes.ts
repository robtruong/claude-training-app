export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Quiz {
  role: string;
  name: string;
  questions: Question[];
}

// Shared core questions (first 5 for every role)
const coreQuestions: Question[] = [
  {
    id: 1,
    question: "What is an MD file (CLAUDE.md) in Claude Cowork?",
    options: [
      "A music file format",
      "A memory file that tells Claude who you are, your role, and working context so it behaves like a colleague",
      "A backup file for your chats",
      "A plugin installation file",
    ],
    correct: 1,
    explanation: "MD files (Markdown files) give Claude persistent memory about you — your role, the people you work with, your tools, and your preferences. Without it, Claude starts fresh every session.",
  },
  {
    id: 2,
    question: "What is a 'skill' in Claude Cowork?",
    options: [
      "A certification you earn after completing training",
      "A saved, reusable set of instructions that teaches Claude how to do a specific task consistently",
      "A keyboard shortcut",
      "A premium feature that costs extra",
    ],
    correct: 1,
    explanation: "Skills are bundles of instructions you (or your team) build and save. They let Claude repeat complex tasks the same way every time — like a brand voice check, a data analysis, or a content brief — without re-explaining from scratch.",
  },
  {
    id: 3,
    question: "When prompting Claude for a work task, which approach gets the best results?",
    options: [
      "Keep it short — just say what you want in a few words",
      "Give Claude context: who you are, what you're doing, what format you want, and any constraints",
      "Always start with 'Please' and 'Thank you'",
      "Use technical jargon so Claude knows you're an expert",
    ],
    correct: 1,
    explanation: "Claude performs much better with context. Think of it like briefing a very smart assistant who just started — the more they know about the situation, the better their output. Role, goal, format, and constraints are the four most important inputs.",
  },
  {
    id: 4,
    question: "What should you do if Claude gives you a response that misses the mark?",
    options: [
      "Start a brand new chat every time",
      "Tell Claude what was wrong and what you actually needed — it can course-correct in the same conversation",
      "Accept it and move on",
      "Switch to a different AI tool",
    ],
    correct: 1,
    explanation: "Claude holds the full conversation in context. If the first response isn't right, just explain what's off: 'That's too formal', 'You missed the part about X', 'Make it shorter'. Iteration within a conversation is faster than starting over.",
  },
  {
    id: 5,
    question: "Ed wants the team to build a shared skills repository. What is the point of this?",
    options: [
      "So that everyone has to use the same prompts with no customization",
      "So that one person builds a skill (like a design brief template) and everyone else can use and build on it",
      "It's just for backup storage",
      "Only Ed can add skills to the repository",
    ],
    correct: 1,
    explanation: "The shared repository means skills compound across the team. If Gee builds a perfect Brand Voice skill, Rasty and Ira can use it too. If Rob builds a task summary skill, everyone benefits. One person's effort multiplies across the whole team.",
  },
];

export const quizzes: Record<string, Quiz> = {
  gee: {
    role: "gee",
    name: "Gee — Brand Manager",
    questions: [
      ...coreQuestions,
      {
        id: 6,
        question: "You want Claude to write Amazon PDP copy that matches SureSafe's brand voice. What's the most effective setup?",
        options: [
          "Just ask Claude to write bullets for the product",
          "Load your Brand Voice MD file, paste the product details, and tell Claude the audience and tone",
          "Copy a competitor's bullets and ask Claude to rewrite them",
          "Ask Claude what tone it thinks your brand should have",
        ],
        correct: 1,
        explanation: "When your MD file contains your brand voice, Claude already knows the tone, terminology, and style before you even ask. Adding product details and audience context then gets you copy that sounds like SureSafe — not generic AI output.",
      },
      {
        id: 7,
        question: "What is Rufus optimization in the context of Amazon listings?",
        options: [
          "Optimizing for Amazon's warehouse robot Rufus",
          "Structuring listing content so Amazon's AI shopping assistant can understand and recommend your product when shoppers ask questions",
          "A PPC bidding strategy named after a campaign manager",
          "Adding the name 'Rufus' to keywords for better ranking",
        ],
        correct: 1,
        explanation: "Rufus is Amazon's AI shopping assistant. When a shopper asks 'what's the best glove for cold weather?', Rufus reads your listing to decide if your product is a match. Optimization means writing content that answers those kinds of questions clearly.",
      },
      {
        id: 8,
        question: "You're building A+ content for a product. How can Claude help most?",
        options: [
          "Claude can design the graphics directly",
          "Claude can write the copy for each module, suggest visual direction for each panel, and help you brief Edmarc on what to design",
          "Claude can upload the content to Seller Central automatically",
          "Claude can only help with the headline, not the body copy",
        ],
        correct: 1,
        explanation: "Claude's sweet spot in A+ content is the copy and creative direction — what each panel says, the narrative arc across modules, and the visual brief for the designer. It can't produce the final images, but it can drive all the thinking behind them.",
      },
      {
        id: 9,
        question: "What is AEO (Answer Engine Optimization) for Shopify?",
        options: [
          "Optimizing your Shopify checkout for speed",
          "Structuring your product pages so AI tools like ChatGPT and Claude answer shopper questions by citing your store",
          "A paid Shopify plugin for SEO",
          "Running A/B tests on your Shopify landing pages",
        ],
        correct: 1,
        explanation: "AEO is about making your Shopify content readable by AI answer engines. When someone asks an AI 'where can I buy X?', well-structured FAQs, clear product descriptions, and schema markup help your store show up as the answer.",
      },
      {
        id: 10,
        question: "Gee completes a keyword research session using Claude and her Brand Voice MD file. What should her deliverable include?",
        options: [
          "Just a raw list of keywords",
          "A keyword list organized by intent (ranking, PPC, Rufus/Cosmo), with a short note on prompt strategy and what she'd do differently next time",
          "A screenshot of the Claude conversation",
          "An email to Rob summarizing the session",
        ],
        correct: 1,
        explanation: "The deliverable format matters because it builds institutional knowledge. An organized keyword list + prompt strategy note means the next person who does this task has a starting point — and Gee can improve her own process each month.",
      },
    ],
  },
  rasty: {
    role: "rasty",
    name: "Rasty — PPC & Listings Manager",
    questions: [
      ...coreQuestions,
      {
        id: 6,
        question: "You have a search term report with 500 rows. How should you use Claude to analyze it?",
        options: [
          "Ask Claude to just 'analyze my PPC data' without any context",
          "Paste the data, tell Claude what you're looking for (wasted spend, top converters, negatives to add), and specify the output format you want",
          "Upload only the first 10 rows so Claude doesn't get confused",
          "Ask Claude to build a graph from the data",
        ],
        correct: 1,
        explanation: "Claude can process large datasets, but it works best when you tell it what decisions you're trying to make. 'Find search terms with high impressions, low clicks, and no conversions — those are my negative keyword candidates' is far better than 'analyze this'.",
      },
      {
        id: 7,
        question: "What is a flat file in the Amazon context?",
        options: [
          "A PDF of your product catalog",
          "A bulk spreadsheet used to upload or update multiple Amazon listings at once",
          "A compressed file format for large image uploads",
          "Amazon's term for a single-variation listing",
        ],
        correct: 1,
        explanation: "Flat files are Amazon's bulk upload format — typically .xlsx or .txt files with specific column headers. They're used to create or edit multiple listings at once. Claude can help audit these files for errors before upload, saving you failed submissions.",
      },
      {
        id: 8,
        question: "You want Claude to help improve backend search terms for 3 ASINs. What's the best prompt approach?",
        options: [
          "Ask Claude to 'write good keywords for my products'",
          "Share the product name, category, top features, and current search terms — then ask Claude to expand, remove redundancies, and add competitor-adjacent terms",
          "Just paste the ASIN numbers and let Claude figure it out",
          "Ask Claude to copy keywords from a competitor's listing",
        ],
        correct: 1,
        explanation: "Backend search terms are indexed but not shown to customers, so they can be more aggressive. Give Claude the product context and current terms — it can identify gaps, remove duplicate terms (which waste character limits), and suggest long-tail variations.",
      },
      {
        id: 9,
        question: "What is AMC (Amazon Marketing Cloud) and how can Claude support it?",
        options: [
          "AMC is Amazon's music streaming service — Claude can't help with it",
          "AMC is Amazon's data clean room for ad analytics — Claude can help you interpret reports, build custom audience strategies, and draft audience logic",
          "AMC is a campaign type inside Seller Central",
          "AMC is only available to vendors, not sellers",
        ],
        correct: 1,
        explanation: "AMC lets you analyze campaign performance at a deeper level and build custom audiences (cart abandoners, competitor product viewers, etc.). Claude can help you interpret the data, suggest which audiences to test, and write the rationale for your strategy.",
      },
      {
        id: 10,
        question: "Rasty's monthly deliverable includes a PPC performance summary for Rob. How should he use Claude to produce it?",
        options: [
          "Copy the numbers from Seller Central and paste them into a message",
          "Build a saved Claude prompt that takes raw campaign data and outputs a plain-English summary with top wins, concerns, and recommended next steps",
          "Ask Claude to log into Seller Central and pull the data automatically",
          "Write the summary manually — it's faster than prompting Claude",
        ],
        correct: 1,
        explanation: "A saved prompt template is the power move here. Once Rasty has a 'PPC Summary' skill in Cowork, he pastes in the data, runs the skill, and gets a consistent, formatted summary in under a minute. The first build takes time — every subsequent use is nearly free.",
      },
    ],
  },
  ira: {
    role: "ira",
    name: "Ira — Accounts Receivable & Logistics",
    questions: [
      ...coreQuestions,
      {
        id: 6,
        question: "You receive a supplier invoice with different totals on two pages. How do you use Claude to catch this?",
        options: [
          "Claude can't help with invoice discrepancies",
          "Paste both versions of the invoice text into Claude and ask it to compare the two, flag any differences in amounts, dates, or line items",
          "Ask Claude to email the supplier automatically",
          "Ask Claude to recalculate the math manually",
        ],
        correct: 1,
        explanation: "Claude is excellent at document comparison. Paste both versions and say 'compare these two invoices and flag any discrepancies in amounts, dates, PO numbers, or line items' — it will catch differences a human eye might miss when checking hundreds of invoices.",
      },
      {
        id: 7,
        question: "What's the best way for Ira to use Claude to manage overdue supplier invoices?",
        options: [
          "Ask Claude to call the supplier",
          "Build a saved 'Overdue Invoice Follow-Up' prompt — paste the invoice details, Claude drafts a professional follow-up email in your voice",
          "Use Claude to delete the invoice from your records",
          "Ask Claude to extend the payment terms automatically",
        ],
        correct: 1,
        explanation: "A saved prompt for follow-up emails means Ira never has to write the same type of email from scratch. Paste in the invoice number, supplier name, amount, and days overdue — Claude produces a professional, firm-but-polite follow-up in seconds.",
      },
      {
        id: 8,
        question: "Ira needs to summarize the month's Amazon shipment activity for Ed. How can Claude help?",
        options: [
          "Claude can log into Amazon Seller Central and pull the data automatically",
          "Ira copies the shipment data from the Google Sheet, pastes it into Claude, and asks for a clean summary: total units shipped, any delays, missing quantities, and open items",
          "Claude can only summarize data if it's in a PDF",
          "This task is too complex for Claude — better to do it manually",
        ],
        correct: 1,
        explanation: "Claude can summarize tables, spreadsheet data, and pasted text very effectively. The key is telling it what you want in the output — 'give me a one-page summary with totals, any flagged shipments, and a list of open issues' gets you a clean result.",
      },
      {
        id: 9,
        question: "What would be the most useful MD file for Ira to build?",
        options: [
          "A file listing her favorite lunch spots",
          "A Logistics & AR context file: her supplier list, payment terms, shipment schedule, common invoice formats, and the Google Sheet structure she uses",
          "A copy of all her invoices",
          "A file with Claude's contact information",
        ],
        correct: 1,
        explanation: "Ira's MD file becomes her logistics brain in Claude. When Claude already knows Supplier A has Net 30 terms, that shipments go to Burnaby and Sunway, and that she tracks everything in a Google Sheet — every follow-up email, summary, and audit Claude helps with is already in context.",
      },
      {
        id: 10,
        question: "A shipment arrives short by 50 units. Ira needs to dispute this with the freight company. How does she use Claude?",
        options: [
          "Ask Claude to file a legal claim on her behalf",
          "Tell Claude the shipment details, what was expected vs. received, and the freight company's policy — ask Claude to draft a formal dispute letter",
          "Ask Claude to calculate the cost of 50 units",
          "Claude can't help with disputes — it only does summaries",
        ],
        correct: 1,
        explanation: "Claude is very strong at drafting formal business correspondence. Give it the facts: expected quantity, received quantity, PO number, carrier, and any relevant policy — it will draft a clear, professional dispute letter that Ira can review and send.",
      },
    ],
  },
  edmarc: {
    role: "edmarc",
    name: "Edmarc — Graphic Designer",
    questions: [
      ...coreQuestions,
      {
        id: 6,
        question: "You're starting a new packaging design. How can Claude help before you open any design software?",
        options: [
          "Claude can create the packaging artwork directly",
          "Claude can generate a full design brief: audience, tone, visual direction, key messages, competitive context, and constraints — so you start with a clear direction",
          "Claude can only help after the design is done, for feedback",
          "Claude isn't useful for packaging work",
        ],
        correct: 1,
        explanation: "The brief is where Claude earns its keep in design. Give it the product name, category, target customer, and brand standards — it outputs a structured brief that covers everything from color mood to typography direction. You walk into the design phase with clarity.",
      },
      {
        id: 7,
        question: "Gee asks for a main image that will help the product rank better on Amazon. What does Claude help Edmarc produce?",
        options: [
          "The final JPEG file for Amazon",
          "A main image brief: background choice, hero angle, props, lifestyle context, text overlay rationale, and how competitors' main images compare",
          "A PPC campaign using the image",
          "An A/B test setup inside Seller Central",
        ],
        correct: 1,
        explanation: "Main images are high-stakes on Amazon — they drive click-through rate. Claude helps by researching the competitive landscape (when you describe it), suggesting what visual elements tend to perform, and writing a clear brief so Edmarc knows exactly what to create and why.",
      },
      {
        id: 8,
        question: "The team gives Edmarc conflicting feedback on a packaging revision. How can Claude help?",
        options: [
          "Claude can ignore the feedback Edmarc doesn't like",
          "Paste all the feedback into Claude and ask it to synthesize, prioritize, and identify any contradictions — then get clear action items",
          "Ask Claude to email the team and tell them to agree first",
          "Claude can't handle multiple people's feedback at once",
        ],
        correct: 1,
        explanation: "Conflicting feedback is a common design problem. Claude can parse multiple opinions, group them by theme (color, layout, copy), flag contradictions, and output a prioritized action list. This turns a chaotic feedback thread into a clear revision checklist.",
      },
      {
        id: 9,
        question: "Edmarc needs to write copy for a product insert card. What's the best way to use Claude?",
        options: [
          "Ask Claude to 'write something nice for an insert card'",
          "Share the product, brand voice MD file, target customer, card dimensions (to gauge word count), and key message — then ask Claude to draft 2-3 versions",
          "Copy text from a competitor's insert card and ask Claude to paraphrase it",
          "Insert cards don't need professional copy — a basic thank-you message is fine",
        ],
        correct: 1,
        explanation: "Insert cards are a direct touchpoint with the customer — they drive reviews, repeat purchases, and brand loyalty. Give Claude the brand voice context and customer profile, and it can write warm, on-brand copy that actually converts. Multiple drafts let you pick the best direction.",
      },
      {
        id: 10,
        question: "What is the most valuable MD file Edmarc can build for his Claude setup?",
        options: [
          "A list of his favorite design tools",
          "A SureSafe Design Standards file: brand colors (hex codes), approved fonts, logo usage rules, photography style, packaging do's and don'ts, and the products he works on",
          "A copy of all past design files",
          "A file with his work schedule",
        ],
        correct: 1,
        explanation: "The Design Standards MD file becomes Edmarc's creative compass in Claude. Every brief Claude helps write, every feedback it synthesizes, every copy direction it suggests — will be filtered through SureSafe's visual identity. This is especially powerful when briefing Claude to help communicate direction to others on the team.",
      },
    ],
  },
};
