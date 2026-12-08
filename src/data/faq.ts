/**
 * BUYER FAQ
 * Shown on /services and published as FAQPage structured data.
 * Short, direct answers work best for search and AI answer engines.
 *
 * TODO(Declan): check these answers are accurate, especially turnaround times.
 */
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Where is Attuned Films based?",
    answer:
      "Attuned Films is based in Sydney, NSW. We shoot across Sydney and regional New South Wales, interstate, and overseas. Recent shoots include Nias in Indonesia.",
  },
  {
    question: "What kind of projects do you film?",
    answer:
      "Mainly three kinds: adventure and outdoor documentary (such as the award-winning surf film Chaortic), lifestyle brand content (Fatboy Bikes, ACCIONA, TCS Sydney Marathon), and impact films for charities and causes (The Plastic Country, Ride To Give).",
  },
  {
    question: "Can you handle a project from start to finish?",
    answer:
      "Yes. Declan works with clients from pre-production through filming to the final edit, colour grade and sound design. You can also book cinematography or editing on its own.",
  },
  {
    question: "What do you deliver?",
    answer:
      "Finished films in the formats you need, usually 16:9 for web and broadcast and 9:16 for social, plus cut-downs, stills and raw footage on request.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Send a short brief through the contact form or email declan@attunedfilms.com.au with your timeline, locations and what you need delivered. We reply with questions or a quote.",
  },
];
