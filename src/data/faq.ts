export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "business-types",
    question: "What types of businesses do you work with?",
    answer:
      "We focus on local service businesses such as HVAC, plumbing, garage door, moving, home inspection, landscaping and related home-service companies.",
  },
  {
    id: "multiple-services-locations",
    question: "Can you build pages for multiple services and locations?",
    answer:
      "Yes. The website can use a scalable structure for individual service pages and location pages. Each page should contain useful, relevant information.",
  },
  {
    id: "mobile-support",
    question: "Will my website work on mobile phones?",
    answer:
      "Yes. The layout is designed to work across mobile phones, tablets and desktops.",
  },
  {
    id: "estimate-requests",
    question: "Can customers request an estimate through the website?",
    answer:
      "Yes. A custom estimate form can collect project details and send notifications to the business. Automatic customer confirmation can also be configured.",
  },
  {
    id: "google-rankings",
    question: "Do you guarantee Google rankings?",
    answer:
      "No. Search rankings depend on many factors outside a website alone. We focus on sound technical SEO, useful content and a clear site structure.",
  },
  {
    id: "ai-included",
    question: "Is AI included in every website?",
    answer:
      "No. AI chat and voice features are optional integrations based on your needs.",
  },
  {
    id: "scalability",
    question: "Can the website grow as my business expands?",
    answer:
      "Yes. New services, locations and content can be added as the business grows.",
  },
  {
    id: "existing-website",
    question: "Can you update an existing website?",
    answer:
      "The project can include a new website or improvements to an existing one. The scope is discussed during discovery.",
  },
];
