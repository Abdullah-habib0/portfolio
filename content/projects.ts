export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  preview: { src: string; alt: string; width: number; height: number; caption?: string };
  action: { label: string; href: string };
  repository?: string;
  video?: { src: string; duration: string; hasAudio?: boolean };
  metrics?: { value: string; label: string }[];
  sections: { heading: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "ai-dental-assistant",
    title: "AI Dental Assistant",
    category: "Conversational AI",
    summary: "An AI receptionist that answers dental clinic questions by voice and chat. Patients can book on a voice call and check the same appointment in chat.",
    stack: ["Next.js", "FastAPI", "LangGraph", "LiveKit", "Qdrant"],
    video: { src: "/videos/ai-dental-assistant.mp4", duration: "1:13", hasAudio: true },
    preview: {
      src: "/videos/ai-dental-assistant.webp", width: 1280, height: 720,
      alt: "Bright Smile Dental receptionist demonstrating voice appointment booking.",
    },
    action: { label: "Live Demo", href: "https://ai-dental-assistant-frontend.vercel.app/" },
    repository: "https://github.com/Abdullah-habib0/AI-dental-assistant",
    sections: [
      { heading: "Voice and chat", body: "Patients can speak to the receptionist in a browser or type in the chat widget. LiveKit handles the call, Deepgram transcribes speech, and Cartesia turns replies into audio. Both channels use the same FastAPI backend." },
      { heading: "Clinic questions", body: "The assistant looks up prices and opening hours in clinic records. For questions about procedures and preparation, it searches clinic documents in Qdrant using both keywords and meaning." },
      { heading: "Appointment scheduling", body: "The receptionist checks availability and reads back the details before asking for confirmation. PostgreSQL prevents two patients from taking the same slot. Patients can look up, reschedule, or cancel a booking from either channel." },
    ],
  },
  {
    slug: "invoiceproof",
    title: "InvoiceProof",
    category: "Document intelligence",
    summary: "An AI-powered application that extracts invoice and receipt data, flags discrepancies for review, and exports approved records.",
    stack: ["Next.js", "Veryfi OCR", "Vercel Workflows", "Supabase"],
    video: { src: "/videos/invoiceproof.mp4", duration: "1:25" },
    preview: {
      src: "/videos/invoiceproof.webp", width: 1280, height: 720,
      alt: "InvoiceProof walkthrough from an invoice PDF to an approved record.",
    },
    action: { label: "Live Demo", href: "https://invoice-proof.vercel.app/" },
    repository: "https://github.com/Abdullah-habib0/InvoiceProof",
    sections: [
      { heading: "Extraction", body: "Upload a PDF or image to Supabase. Vercel Workflows sends it to Veryfi to extract structured fields and line items." },
      { heading: "Human review", body: "Compare extracted values with the source document side by side. Correct discrepancies before approving and exporting the record as JSON or CSV." },
      { heading: "Demo data", body: "Built-in samples use synthetic documents and precomputed extraction results." },
    ],
  },
  {
    slug: "shopcompass",
    title: "ShopCompass",
    category: "Conversational commerce",
    summary: "An e-commerce storefront with an AI shopping agent for finding products, managing carts, and reviewing orders in natural language.",
    stack: ["Next.js", "LangGraph", "FastAPI", "Groq", "Supabase"],
    video: { src: "/videos/shopcompass.mp4", duration: "1:02" },
    preview: {
      src: "/videos/shopcompass.webp", width: 1280, height: 720,
      alt: "ShopCompass shopping assistant open on the storefront.",
    },
    action: { label: "Live Demo", href: "https://shopcompass.vercel.app/" },
    repository: "https://github.com/Abdullah-habib0/ShopCompass",
    sections: [
      { heading: "Storefront assistant", body: "Next.js forwards chat requests to a FastAPI service. A LangGraph agent uses storefront tools to look up products and account data, request cart changes, and prepare order reviews." },
      { heading: "Customer confirmation", body: "Order and parcel actions run after the signed-in customer confirms a review. Supabase Auth and Postgres row-level security keep customer data separate." },
      { heading: "Demo data", body: "Inventory and fulfillment are simulated. Checkout confirms a sample order without collecting a payment." },
    ],
  },
  {
    slug: "satquest",
    title: "SatQuest",
    category: "Satellite imagery VQA",
    summary: "A fine-tuned vision-language model that answers natural-language questions about satellite imagery.",
    stack: ["Qwen2-VL-2B", "LoRA", "Unsloth", "HRVQA", "FastAPI"],
    preview: {
      src: "/work/satquest.webp", width: 900, height: 900,
      alt: "The aerial image of a rural area displayed in the SatQuest evaluation notebook.",
      caption: "Notebook prompt: Describe the image. Model output: rural.",
    },
    action: { label: "View on GitHub", href: "https://github.com/Abdullah-habib0/Sat-Quest" },
    metrics: [
      { value: "82.80%", label: "Exact match" },
      { value: "0.8280", label: "ROUGE-L" },
    ],
    sections: [
      { heading: "Approach", body: "Qwen2-VL-2B-Instruct takes an aerial image and a question. I fine-tuned it with LoRA adapters using Unsloth and the HRVQA dataset." },
      { heading: "Evaluation", body: "The saved evaluation run in the repository reports 82.80% exact match and 0.8280 ROUGE-L across 1,000 test samples." },
      { heading: "Serving", body: "The project includes a web interface and a FastAPI backend for satellite image questions." },
    ],
  },
];
