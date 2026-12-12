export const diagramCopy = {
  "satquest": {
    label: "A satellite image and a question go into a vision-language model fine-tuned with LoRA adapters. The model produces an answer.",
    nodes: ["Satellite image","Question","Qwen2-VL-2B","LoRA adapters (Unsloth)","Answer"],
    caption: "Fine-tuned on HRVQA",
  },
  "agent-loop": {
    label: "The LangGraph agent takes a shopper message and can call tools or use a contextual bandit recommender before replying. FastAPI and SQLite support the system.",
    nodes: ["Shopper message","LangGraph agent","18 tools","Contextual bandit recommender","FastAPI and SQLite","Reply"],
  },
  "invoiceproof": {
    label: "An invoice or receipt is uploaded to Supabase. Veryfi extracts the fields, a person reviews and approves them, and the approved record can be exported.",
    nodes: ["Invoice or receipt","Supabase upload","Veryfi extraction","Human review","JSON or CSV"],
  },
  "shopcompass": {
    label: "A shopper uses the storefront and its AI shopping agent. Supabase Auth and Postgres support the storefront, and row-level security separates customer data.",
    nodes: ["Shopper","Next.js storefront","Supabase Auth and Postgres","AI shopping agent"],
    caption: "Row-level security keeps each customer's data separate",
  },
};
