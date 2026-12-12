export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  context: string;
  stack: string[];
  diagram: "satquest" | "agent-loop" | "invoiceproof" | "shopcompass";
  metrics?: { value: string; label: string }[];
  sections: { heading: string; body?: string; facts?: string[] }[];
  links?: { label: string; href: string }[]; // add GitHub, paper, slides when ready
  figures?: { src: string; alt: string; caption: string; width: number; height: number }[]; // e.g. an evaluation chart in /public/work
};

export const projects: Project[] = [
  {
    slug: "satquest",
    title: "SatQuest",
    summary:
      "A fine-tuned vision-language model that answers questions about satellite images.",
    year: "2026",
    context: "Final Year Project, NED University",
    stack: ["Qwen2-VL-2B", "LoRA", "Unsloth", "HRVQA", "FastAPI"],
    diagram: "satquest",
    metrics: [
      { value: "84.6%", label: "Exact match" },
      { value: "0.846", label: "ROUGE-L" },
      { value: "2B", label: "Model parameters" },
    ],
    sections: [
      {
        heading: "The problem",
        // EDIT: confirm this framing matches your report.
        body: "Satellite images hold answers to practical questions, such as what is in an area and how many objects there are, but reading them takes expert time. SatQuest lets someone ask in plain language and get a short answer.",
      },
      {
        heading: "Approach",
        body: "A small vision-language model, Qwen2-VL-2B-Instruct, takes an image and a question and writes an answer. I fine-tuned it with LoRA adapters using Unsloth on the HRVQA satellite imagery question-answering dataset, which keeps training affordable on a single GPU.",
      },
      {
        heading: "Training",
        facts: [
          "Hardware: A100 GPU on Google Colab Pro",
          "Length: about 4,000 to 5,000 steps",
          "Effective batch size: 16",
          "Base model: Qwen2-VL-2B-Instruct",
          "Method: LoRA through Unsloth",
        ],
      },
      {
        heading: "Results",
        body: "The best checkpoint reached 84.60% exact match and a ROUGE-L of 0.8460.",
      },
      {
        heading: "Deployment",
        body: "The model is served with FastAPI and exposed through ngrok from a Colab GPU runtime, so the demo runs on free hardware.",
      },
    ],
  },
  {
    slug: "shopping-assistant",
    title: "Shopping Assistant",
    summary:
      "A conversational shopping agent with 18 tools and a recommender that learns from feedback.",
    year: "2026",
    context: "Internship project, Tafsol Technologies",
    stack: ["LangGraph", "FastAPI", "SQLite", "React", "Vite", "Tailwind CSS"],
    diagram: "agent-loop",
    metrics: [{ value: "18", label: "Agent tools" }],
    sections: [
      {
        heading: "What it does",
        // EDIT: confirm what the assistant helps shoppers do.
        body: "A shopper chats with the assistant to find and choose products. On each turn a LangGraph agent decides whether to answer directly or call one of its 18 tools.",
      },
      {
        heading: "How it works",
        body: "An epsilon-greedy contextual bandit picks which products to recommend and updates from user feedback. Intent tracking over a sliding window lets the assistant follow a shopper who changes topic mid-conversation.",
      },
      {
        heading: "Stack",
        facts: [
          "Agent: LangGraph",
          "Backend: FastAPI with SQLite",
          "Frontend: React, Vite, and Tailwind CSS",
        ],
      },
    ],
  },
  {
    slug: "invoiceproof",
    title: "InvoiceProof",
    summary: "An invoice and receipt review tool that turns uploaded documents into approved, exportable records.",
    year: "2026",
    // EDIT: confirm whether this was a personal or client project.
    context: "Document processing project",
    stack: [
      "Next.js",
      "Vercel Workflows",
      "Veryfi",
      "Supabase",
      "Postgres"
    ],
    diagram: "invoiceproof",
    sections: [
      {
        heading: "The problem",
        body: "Invoice and receipt extraction can produce incorrect fields. InvoiceProof puts the source document beside the extracted record so a person can check and correct it before export."
      },
      {
        heading: "How it works",
        facts: [
          "Choose a synthetic sample or upload a PDF, JPG, or PNG to Supabase.",
          "Vercel Workflows sends uploaded files to Veryfi for OCR and structured extraction.",
          "Compare the extracted fields with the source, correct discrepancies, and approve the record.",
          "Export approved fields and line items as JSON or CSV."
        ]
      },
      {
        heading: "What is included",
        facts: [
          "Side-by-side document and field review",
          "Duplicate upload flags within a browser session",
          "Approval history and downloadable records"
        ]
      },
      {
        heading: "About the data",
        body: "Built-in samples use synthetic documents and precomputed extraction results."
      }
    ],
    links: [
      {
        label: "Live demo",
        href: "https://invoice-proof.vercel.app/"
      }
    ]
  },
  {
    slug: "shopcompass",
    title: "ShopCompass",
    summary: "An AI shopping agent for an e-commerce storefront that helps shoppers find products, manage carts, and review orders in chat.",
    year: "2026",
    context: "Personal project",
    stack: [
      "Next.js",
      "Python",
      "FastAPI",
      "LangGraph",
      "Groq",
      "Supabase",
      "Postgres"
    ],
    diagram: "shopcompass",
    sections: [
      {
        heading: "What it is",
        body: "ShopCompass lets shoppers ask about products, carts, orders, and shipping while browsing an e-commerce storefront."
      },
      {
        heading: "How it works",
        facts: [
          "Next.js forwards chat requests to the FastAPI assistant service.",
          "A LangGraph agent calls storefront tools to look up catalog and account data, prepare reviews, and request cart changes.",
          "LangGraph stores conversation state in Postgres. Supabase Auth and row-level security isolate customer data.",
          "Order and parcel actions require the signed-in shopper to confirm a review."
        ]
      },
      {
        heading: "What is included",
        facts: [
          "Catalog search and filters, product comparisons, and saved favorites",
          "Cart assistance and sample checkout review in chat",
          "Order and parcel tracking, warehouse items, and shipping estimates"
        ]
      },
      {
        heading: "About the data",
        body: "Inventory and fulfillment are simulated. Checkout confirms a sample order without collecting a payment."
      }
    ],
    links: [
      {
        label: "Live demo",
        href: "https://shopcompass.vercel.app/"
      }
    ]
  },
];
