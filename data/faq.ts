import type { FaqSection } from "@/types";

export const FAQ_SECTIONS: FaqSection[] = [
  {
    title: "General",
    items: [
      {
        question: "What is ProcessZero?",
        answer:
          "ProcessZero is a recruitment intelligence platform that monitors 12,000+ public and proprietary data sources to surface hiring intent signals before they appear on job boards. We give recruitment agencies a 60+ day head start on their competitors by identifying companies about to hire — through funding rounds, leadership changes, expansion announcements, and dozens of other data points.",
      },
      {
        question: "How is this different from job boards or LinkedIn?",
        answer:
          "Job boards show you demand that already exists and is already visible to every other recruiter. ProcessZero surfaces demand before it's visible — before the job is posted, before the brief is written, before your competitors know the company is looking. That's a fundamentally different — and far more valuable — conversation to walk into.",
      },
      {
        question: "What sources does ProcessZero monitor?",
        answer:
          "We monitor 12,000+ sources including Companies House filings, Crunchbase, Beauhurst, UK Procurement notices, planning applications, press releases, LinkedIn activity, industry news, regulatory filings, and proprietary UK-specific data feeds. Our signal engine is continuously updated and expanded.",
      },
      {
        question: "Is this only for UK recruitment agencies?",
        answer:
          "Our core coverage is the UK market, with particularly deep data across England, Scotland, and Wales. We also cover major European markets and have expanding US coverage. If you work across borders, speak to our team about your specific geographic requirements.",
      },
    ],
  },
  {
    title: "How It Works",
    items: [
      {
        question: "How quickly do I receive signals after they're detected?",
        answer:
          "Most signals are delivered within 2–4 hours of detection. For high-priority events like funding announcements or major leadership changes, we typically surface them within 60 minutes of the public data appearing. You can configure alert urgency in your settings.",
      },
      {
        question: "Can I customise which signals I receive?",
        answer:
          "Yes, fully. You can filter by signal type (funding, leadership, expansion, etc.), industry vertical, company size, geography, and intent score threshold. Most clients set up 3–5 targeted pipelines for their specific recruitment niches. You can also create watchlists for specific companies or sectors.",
      },
      {
        question: "Does ProcessZero integrate with my CRM or ATS?",
        answer:
          "We have native integrations for Salesforce, HubSpot, Bullhorn, Vincere, and Firefish. Signals land directly in your CRM as new leads or company records with full context attached. We also provide webhook support for custom integrations, and Slack/Teams notifications.",
      },
      {
        question: "Do I need to change how my team works?",
        answer:
          "No. Signals arrive in the tools your team already uses. The workflow change is minimal — you replace time spent manually researching with time spent on warm, signal-qualified outreach. Most clients are productive within their first day.",
      },
    ],
  },
  {
    title: "Data & Compliance",
    items: [
      {
        question: "Is the data GDPR compliant?",
        answer:
          "Yes. All data we surface is sourced from legitimate, publicly accessible data points. We do not scrape personal data without a lawful basis, and all contact information is verified and sourced in line with UK GDPR and the Data Protection Act 2018. We are registered with the ICO and undergo annual compliance review.",
      },
      {
        question: "Where is data stored and processed?",
        answer:
          "All data is stored and processed within the United Kingdom and EU. We use ISO 27001 certified data centres. We do not sell your data or use it to train third-party models. Full details are in our Privacy Policy.",
      },
      {
        question: "What personal data do you provide on contacts?",
        answer:
          "Where available, we surface verified business contact information for decision-makers at target companies — names, titles, business email addresses, and LinkedIn profiles. This is sourced from public business records and professional networks under legitimate interest grounds.",
      },
    ],
  },
  {
    title: "Pricing & Trial",
    items: [
      {
        question: "Can I try ProcessZero before committing?",
        answer:
          "Yes. We offer a 14-day free trial with full access to our signal engine, integrations, and alert builder. No credit card required to start. Our team will run a personalised onboarding session to configure your first signal pipelines.",
      },
      {
        question: "How does pricing work?",
        answer:
          "Pricing is based on the number of users and the depth of coverage you need. We offer monthly and annual plans, with significant savings on annual commitments. Speak to our team for a quote tailored to your agency's size and recruitment niche.",
      },
      {
        question: "How long does onboarding take?",
        answer:
          "Most clients are fully set up within a single 45-minute onboarding call. We configure your signal pipelines, CRM integration, and alert preferences together. You'll typically see your first qualified signals before the end of your first day.",
      },
    ],
  },
];
