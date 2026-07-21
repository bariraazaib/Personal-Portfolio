export const projects = [
  {
    id: "clinical-rag",
    title: "Clinical RAG System",
    subtitle: "(MIMIC-IV-Ext / DiReCT Project)",
    description:
      "End-to-end Retrieval-Augmented Generation system for clinical reasoning. Parsed 1000+ JSON files from diagnostic knowledge and patient case directories, built dual vector stores (medical knowledge + patient cases) using MiniLM-L6-v2 embeddings, and integrated Gemini 2.5 Flash for context-aware medical response generation. Built a Streamlit frontend and prepared deployment configs for Render, Railway, and Google Cloud Run.",
    highlights: [
      "Dual vector-store retrieval architecture",
      "Recursive cause-based reasoning extraction",
      "Fallback handling for low-context queries",
      "Fully reproducible GitHub repo",
    ],
    tags: [
      "RAG",
      "LLM",
      "ChromaDB",
      "Sentence-Transformers",
      "Gemini API",
      "Streamlit",
      "Python",
    ],
    categories: ["AI/ML", "NLP"],
    githubUrl: "https://github.com/bariraazaib/RAG-for-Diagnostic-Reasoning",
    liveUrl: "#",
    featured: true
  },
  {
    id: "plant-disease",
    title: "Plant Leaf Disease Detection",
    subtitle: "",
    description:
      "Classified leaf images into Healthy, Early Blight, and Septoria Leaf Spot using the PlantVillage dataset. Compared ResNet, EfficientNet, ViT, and MobileNetV2 — MobileNetV2 with transfer learning performed best. Achieved strong accuracy (206/225 correct on test set).",
    highlights: [
      "Custom Random Black Patch Masking augmentation technique",
      "Grad-CAM visualization confirming the model focuses on disease spots",
      "Dataset-size ablation study (300 images/class ≈ same performance as 500)",
      "Built an inference demo for image upload + prediction",
    ],
    tags: [
      "Computer Vision",
      "MobileNetV2",
      "Transfer Learning",
      "Grad-CAM",
      "PyTorch",
      "TensorFlow",
    ],
    categories: ["AI/ML"],
    githubUrl: "https://github.com/bariraazaib/Tomato-Leaf-Detector",
    liveUrl: "#",
    featured: true
  },
  {
    id: "urdu-nmt",
    title: "Urdu → Roman Urdu Neural Machine Translation",
    subtitle: "",
    description:
      "Sequence-to-sequence model translating Urdu script to Roman Urdu, trained on the low-resource urdu_ghazals_rekhta poetic dataset. Used a 2-layer BiLSTM encoder + 4-layer LSTM decoder with character-level SentencePiece tokenization (outperformed word-level for transliteration).",
    highlights: [
      "Evaluated with BLEU, perplexity, and CER",
      "Built a Streamlit interface for live transliteration",
    ],
    tags: ["Seq2Seq", "BiLSTM", "LSTM", "SentencePiece", "PyTorch", "Streamlit"],
    categories: ["AI/ML", "NLP"],
    githubUrl: "#",
    liveUrl: "#",
    featured: true
  },
  {
    id: "bert-sentiment",
    title: "Fine-Tuning BERT for Sentiment Classification",
    subtitle: "Customer Feedback",
    description:
      "Fine-tuned bert-base-uncased to classify customer feedback as Positive, Neutral, or Negative. Used early stopping and F1-score based model selection.",
    highlights: [
      'Example predictions ("Amazing product!" → Positive 0.99)',
      "Key learnings around class imbalance and dataset size limitations",
    ],
    tags: ["BERT", "Hugging Face", "NLP", "Sentiment Analysis"],
    categories: ["AI/ML", "NLP"],
    githubUrl: "https://github.com/bariraazaib/bert-sentiment-app",
    liveUrl: "#",
    featured: false
  },
  {
    id: "t5-bart-summarization",
    title: "T5/BART for Abstractive Text Summarization",
    subtitle: "",
    description:
      "Fine-tuned T5-small and BART-base on the CNN/DailyMail dataset to generate concise abstractive summaries of news articles, evaluated with ROUGE-1/2/L.",
    highlights: [
      "Before/after example summaries",
      "Training config (batch size, epochs, LR)",
      "Challenges with long-article context retention",
    ],
    tags: ["T5", "BART", "Encoder-Decoder", "NLP", "ROUGE"],
    categories: ["AI/ML", "NLP"],
    githubUrl: "https://github.com/bariraazaib/Text-Summarizations",
    liveUrl: "#",
    featured: false
  },
  {
    id: "skill-barter",
    title: "Local Skill Barter Platform",
    subtitle: "",
    description:
      "A full-stack platform enabling money-free skill exchange using a time-based credit economy (1 hour taught = 1 credit). Includes a Trust Score system (0–100) and admin-mediated dispute resolution.",
    highlights: [
      "Real-time chat via Socket.io",
      "Cloudinary-based file/portfolio uploads",
      "JWT + bcrypt authentication",
      "Community/location-based matching",
    ],
    tags: ["MERN", "React", "Redux Toolkit", "Node.js", "MongoDB", "Socket.io", "JWT"],
    categories: ["Web Dev"],
    githubUrl: "https://github.com/bariraazaib/Local-Skill-Barter-Platform",
    liveUrl: "#",
    featured: false
  },
  {
    id: "time-off-microservice",
    title: "Time-Off Management Microservice",
    subtitle: "",
    description:
      "A production-ready leave/time-off management microservice built with NestJS and SQLite, with a React (Vite) frontend. Designed to sync leave balances with an external HCM system while maintaining data integrity and resilience.",
    highlights: [
      "Microservice architecture",
      "External system sync reliability",
      "Clean separation of frontend/backend",
    ],
    tags: ["NestJS", "SQLite", "React (Vite)", "Microservices"],
    categories: ["Web Dev"],
    githubUrl: "https://github.com/bariraazaib/Time-Off-Microservice",
    liveUrl: "#",
    featured: false
  },
  {
    id: "comptia-redesign",
    title: "CompTIA Practice Platform — Frontend Redesign",
    subtitle: "",
    description:
      "Redesigned the frontend of an unofficial CompTIA practice-questions website to improve trust, accessibility, and usability, aligning visual design closer to CompTIA's official branding.",
    highlights: [
      "Focus on responsive layout and readability",
      "Credibility-building UI patterns (testimonials, consistent components)",
    ],
    tags: ["React", "Next.js", "Tailwind CSS", "UI/UX Redesign"],
    categories: ["Web Dev", "Design"],
    githubUrl: "#",
    liveUrl: "#",
    featured: false
  },
];
