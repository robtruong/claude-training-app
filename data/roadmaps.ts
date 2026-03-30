export interface Milestone {
  day: string;
  title: string;
  tasks: string[];
  deliverable: string;
}

export interface Roadmap {
  role: string;
  name: string;
  color: string;
  emoji: string;
  description: string;
  milestones: Milestone[];
}

export const roadmaps: Record<string, Roadmap> = {
  gee: {
    role: "gee",
    name: "Gee",
    color: "purple",
    emoji: "🎯",
    description: "Brand Manager — Claude for brand voice, content, keyword research, and Amazon optimization",
    milestones: [
      {
        day: "Days 1–3",
        title: "Foundation Setup",
        tasks: [
          "Complete Anthropic's free Claude fundamentals course (claude.ai/learn)",
          "Watch Titan Mastery episodes 1–3 at 1.5x speed",
          "Set up Claude Cowork — create your account and first project",
          "Build your first MD file: your role, responsibilities, and the brands/products you manage",
        ],
        deliverable: "Submit: A screenshot of your Cowork project + a copy of your MD file",
      },
      {
        day: "Days 4–7",
        title: "Skills Activation",
        tasks: [
          "Install and activate the Brand Voice skill in Cowork",
          "Install and activate the Marketing Content skill",
          "Run a real task: use Claude to rewrite an existing Amazon PDP title and bullet points",
          "Prompt Claude to generate 20 keyword variations for one of your top ASINs using Rufus/Cosmo optimization principles",
        ],
        deliverable: "Submit: The before/after PDP copy + keyword list with a 3-sentence summary of what worked",
      },
      {
        day: "Days 8–14",
        title: "Real Work Integration",
        tasks: [
          "Use Claude to write a full A+ content brief for one product",
          "Use Claude to create a Shopify AEO FAQ block for one product page",
          "Run keyword research using Claude + your brand MD file — compare to your manual process",
          "Draft a social media content calendar for one week using Claude",
          "Prompt Claude to analyze a competitor's listing and identify gaps vs. yours",
        ],
        deliverable: "Submit: The A+ brief + one completed Shopify FAQ block, with a summary of your prompt strategy",
      },
      {
        day: "Days 15–21",
        title: "Advanced Prompting",
        tasks: [
          "Build a Brand Voice skill specific to SureSafe — tone, terminology, do's and don'ts",
          "Create a 'Rufus Optimization' prompt template and save it as a skill",
          "Use Claude to generate a Cosmo keyword strategy doc for your top 3 products",
          "Run Claude through a full listing audit: title, bullets, description, A+ — document everything it flags",
          "Create a main image brief using Claude for Edmarc — include visual direction and competitive context",
        ],
        deliverable: "Submit: Your saved Brand Voice skill file + the listing audit results",
      },
      {
        day: "Days 22–30",
        title: "Build & Share",
        tasks: [
          "Design a repeatable weekly workflow using Claude for content production",
          "Build a prompt playbook doc covering your top 5 most-used prompts (saved as a skill)",
          "Share your Brand Voice skill with the team repository",
          "Complete the Claude Proficiency Quiz and aim for 80%+",
          "Present a 5-minute summary to Rob: what Claude changed in your workflow this month",
        ],
        deliverable: "Submit: Prompt playbook doc + quiz scorecard screenshot",
      },
    ],
  },
  rasty: {
    role: "rasty",
    name: "Rasty",
    color: "blue",
    emoji: "📊",
    description: "PPC & Listings Manager — Claude for campaign analysis, flat file optimization, and ad strategy",
    milestones: [
      {
        day: "Days 1–3",
        title: "Foundation Setup",
        tasks: [
          "Complete Anthropic's free Claude fundamentals course (claude.ai/learn)",
          "Watch Titan Mastery episodes 1–3 at 1.5x speed",
          "Set up Claude Cowork — create your account and first project",
          "Build your first MD file: your role, the campaigns you manage, and key PPC terms you use daily",
        ],
        deliverable: "Submit: A screenshot of your Cowork project + a copy of your MD file",
      },
      {
        day: "Days 4–7",
        title: "Skills Activation",
        tasks: [
          "Install and activate the Data Analysis skill in Cowork",
          "Run a real task: paste a PPC search term report into Claude and ask it to identify wasted spend",
          "Use Claude to draft a campaign naming convention for SureSafe's Amazon campaigns",
          "Prompt Claude to generate a negative keyword list for one of your top campaigns",
        ],
        deliverable: "Submit: The negative keyword list + naming convention doc with a 3-sentence summary",
      },
      {
        day: "Days 8–14",
        title: "Real Work Integration",
        tasks: [
          "Use Claude to analyze a flat file before uploading — check for errors, missing fields, formatting issues",
          "Use Claude to rewrite backend search terms for 3 ASINs",
          "Prompt Claude to create a weekly PPC review template you can fill in and send to Rob",
          "Ask Claude to explain the Titan PPC 3.0 framework and map it to your current campaign structure",
          "Use Claude to prep a bid adjustment strategy for a top-performing ASIN",
        ],
        deliverable: "Submit: The PPC weekly review template + one flat file audit output",
      },
      {
        day: "Days 15–21",
        title: "Advanced Prompting",
        tasks: [
          "Build a 'PPC Analyst' MD file — include campaign types, goals, and KPIs you track",
          "Create a prompt that takes raw ACoS data and outputs a plain-English performance summary",
          "Use Claude to build an AMC custom audience strategy for your 3 best-performing campaigns",
          "Prompt Claude to generate a sponsored brand video script outline based on a product listing",
          "Run a listing content audit on 5 ASINs using Claude — title, bullets, search terms",
        ],
        deliverable: "Submit: Your PPC Analyst MD file + one AMC audience strategy doc",
      },
      {
        day: "Days 22–30",
        title: "Build & Share",
        tasks: [
          "Build a saved 'Flat File Checker' prompt as a skill",
          "Build a saved 'Campaign Performance Summary' prompt as a skill",
          "Share your best skill with the team repository",
          "Complete the Claude Proficiency Quiz and aim for 80%+",
          "Present a 5-minute summary to Rob: what Claude changed in your workflow this month",
        ],
        deliverable: "Submit: Both saved skills + quiz scorecard screenshot",
      },
    ],
  },
  ira: {
    role: "ira",
    name: "Ira",
    color: "green",
    emoji: "📦",
    description: "Accounts Receivable & Logistics — Claude for invoice management, shipment tracking, and financial summaries",
    milestones: [
      {
        day: "Days 1–3",
        title: "Foundation Setup",
        tasks: [
          "Complete Anthropic's free Claude fundamentals course (claude.ai/learn)",
          "Watch Titan Mastery episodes 1–2 at 1.5x speed",
          "Set up Claude Cowork — create your account and first project",
          "Build your first MD file: your role, the suppliers you work with, and your shipment workflow",
        ],
        deliverable: "Submit: A screenshot of your Cowork project + a copy of your MD file",
      },
      {
        day: "Days 4–7",
        title: "Skills Activation",
        tasks: [
          "Use Claude to summarize a supplier invoice — extract key fields: amount, due date, PO number, items",
          "Prompt Claude to draft a payment confirmation email to a supplier",
          "Use Claude to create a shipment status update template for internal use",
          "Ask Claude to identify any discrepancies if you paste two versions of the same invoice",
        ],
        deliverable: "Submit: The invoice summary output + one email draft, with a 3-sentence summary",
      },
      {
        day: "Days 8–14",
        title: "Real Work Integration",
        tasks: [
          "Use Claude to build a monthly supplier payment tracker template (for Google Sheets)",
          "Prompt Claude to write follow-up emails for 2 overdue invoices",
          "Use Claude to summarize Amazon shipment details from Seller Central data you paste in",
          "Ask Claude to flag any shipment delays or missing quantities from a shipment report",
          "Use Claude to draft a dispute email to a shipping company based on a real issue",
        ],
        deliverable: "Submit: The payment tracker template + one dispute email draft",
      },
      {
        day: "Days 15–21",
        title: "Advanced Prompting",
        tasks: [
          "Build a 'Logistics Assistant' MD file with your supplier list, payment terms, and shipment schedule",
          "Create a prompt that takes a shipment manifest and outputs a clean summary with any flags",
          "Use Claude to build a monthly AR summary report template",
          "Prompt Claude to generate a checklist for receiving a new Amazon shipment end-to-end",
          "Use Claude to cross-reference a packing list against a PO — ask it to flag mismatches",
        ],
        deliverable: "Submit: Your Logistics MD file + one AR summary report template",
      },
      {
        day: "Days 22–30",
        title: "Build & Share",
        tasks: [
          "Build a saved 'Invoice Summarizer' prompt as a skill",
          "Build a saved 'Shipment Status Update' prompt as a skill",
          "Share your best skill with the team repository",
          "Complete the Claude Proficiency Quiz and aim for 80%+",
          "Present a 5-minute summary to Rob: what Claude changed in your workflow this month",
        ],
        deliverable: "Submit: Both saved skills + quiz scorecard screenshot",
      },
    ],
  },
  edmarc: {
    role: "edmarc",
    name: "Edmarc",
    color: "orange",
    emoji: "🎨",
    description: "Graphic Designer — Claude for design briefs, packaging direction, and creative workflow",
    milestones: [
      {
        day: "Days 1–3",
        title: "Foundation Setup",
        tasks: [
          "Complete Anthropic's free Claude fundamentals course (claude.ai/learn)",
          "Watch Titan Mastery episodes 1–2 at 1.5x speed",
          "Set up Claude Cowork — create your account and first project",
          "Build your first MD file: your role, the products you design for, and your design style notes",
        ],
        deliverable: "Submit: A screenshot of your Cowork project + a copy of your MD file",
      },
      {
        day: "Days 4–7",
        title: "Skills Activation",
        tasks: [
          "Use Claude to write a design brief for a new product packaging concept",
          "Prompt Claude to generate 5 tagline options for a SureSafe product",
          "Use Claude to write alt text and accessibility copy for product images",
          "Ask Claude to review a competitor's packaging and list what stands out visually",
        ],
        deliverable: "Submit: One complete design brief + tagline list with a 3-sentence summary",
      },
      {
        day: "Days 8–14",
        title: "Real Work Integration",
        tasks: [
          "Use Claude to generate a main image brief for a product — including background, props, lifestyle context",
          "Prompt Claude to write the copy for a product insert card",
          "Use Claude to create a visual direction doc for an A+ content module (describe each panel)",
          "Ask Claude to compare two product image concepts and suggest which would perform better on Amazon and why",
          "Use Claude to draft an internal feedback request to Gee for a packaging revision",
        ],
        deliverable: "Submit: One main image brief + one A+ visual direction doc",
      },
      {
        day: "Days 15–21",
        title: "Advanced Prompting",
        tasks: [
          "Build a 'SureSafe Design Standards' MD file — colors, fonts, style guidelines, do's and don'ts",
          "Create a prompt that generates a full packaging brief from just a product name and category",
          "Use Claude to write creative direction notes for a product photoshoot",
          "Prompt Claude to generate a design revision feedback summary (paste in feedback from the team)",
          "Use Claude to build a design asset checklist for a new product launch",
        ],
        deliverable: "Submit: Your Design Standards MD file + one packaging brief generated from a prompt",
      },
      {
        day: "Days 22–30",
        title: "Build & Share",
        tasks: [
          "Build a saved 'Design Brief Generator' prompt as a skill",
          "Build a saved 'Product Launch Asset Checklist' prompt as a skill",
          "Share your best skill with the team repository",
          "Complete the Claude Proficiency Quiz and aim for 80%+",
          "Present a 5-minute summary to Rob: what Claude changed in your workflow this month",
        ],
        deliverable: "Submit: Both saved skills + quiz scorecard screenshot",
      },
    ],
  },
};
