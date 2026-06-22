import type { Review } from "@/types";

export const FEATURED_REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Sarah Mclaughlin",
    title: "Managing Director",
    company: "Apex Recruit",
    rating: 5,
    isFeatured: true,
    problem:
      "We were spending 3–4 hours every morning manually checking job boards and LinkedIn for new client opportunities. By the time we got to a lead, a competitor had already called.",
    goal: "We wanted a way to identify companies about to hire before they post publicly — and actually get there first.",
    outcome:
      "Within the first week on ProcessZero, we identified 14 companies actively building teams. We placed two senior candidates before any job post went live. The ROI was immediate.",
    text: "ProcessZero changed how we think about business development. We're not reactively sourcing anymore — we're calling companies the day their funding closes. That's a completely different conversation.",
  },
  {
    id: "r2",
    name: "James Kowalski",
    title: "Head of Technology Desk",
    company: "Meridian Search",
    rating: 5,
    isFeatured: true,
    problem:
      "Our tech desk was fighting for the same candidates and clients as twenty other agencies. We had no differentiation and it was only going to get worse.",
    goal: "Find a smarter way to identify companies entering a hiring phase before they advertise, specifically in tech.",
    outcome:
      "We discovered Prism Analytics through a funding signal three weeks before they posted anything. Placed their CTO within six weeks. The client relationship has grown to a preferred-supplier arrangement.",
    text: "I was sceptical about another 'AI tool', but this is genuinely different. It surfaces intent signals that are invisible on job boards. We've built three exclusive client relationships from leads ProcessZero surfaced.",
  },
  {
    id: "r3",
    name: "Priya Anand",
    title: "Principal Consultant",
    company: "Nova Staffing",
    rating: 5,
    isFeatured: true,
    problem:
      "Business development was a numbers game — high volume, low conversion. Cold outreach with no context. We were burning out our consultants.",
    goal: "Higher-quality conversations with prospects who actually need us right now.",
    outcome:
      "Signal-based outreach converts at 4× the rate of cold calls. Our consultants spend time on real opportunities, not speculative lists. Morale has genuinely improved.",
    text: "The intent scoring is what makes it. When you call a company scoring 90+ they already know they need to hire — you just have to be the first one through the door. ProcessZero makes sure we are.",
  },
];

export const ALL_REVIEWS: Review[] = [
  ...FEATURED_REVIEWS,
  {
    id: "r4",
    name: "Tom Hargreaves",
    title: "Senior Recruiter",
    company: "Catalyst Group",
    rating: 5,
    text: "The Slack alerts are brilliant. I wake up with a list of warm leads every morning. My pipeline looks completely different to six months ago.",
  },
  {
    id: "r5",
    name: "Fiona Drummond",
    title: "Director",
    company: "Bridgestone Talent",
    rating: 5,
    text: "We placed a £90k CFO within three weeks of getting a leadership change signal. The company hadn't advertised anywhere. That's the kind of edge that changes your business.",
  },
  {
    id: "r6",
    name: "Ravi Patel",
    title: "Client Services Director",
    company: "Summit Executive",
    rating: 5,
    text: "The CRM integration with our Salesforce instance took 20 minutes to set up. Signals just appear as new leads — no extra workflow for the team to learn.",
  },
  {
    id: "r7",
    name: "Charlotte Barnes",
    title: "Operations Manager",
    company: "Vanguard People",
    rating: 4,
    text: "Coverage across niche construction and engineering sectors is impressive. We're finding companies we've genuinely never heard of — in the right hiring window.",
  },
];

export const REVIEW_STATS = [
  { value: "4.9★", label: "Average rating" },
  { value: "97%", label: "Would recommend" },
  { value: "3.2hrs", label: "Saved daily per recruiter" },
  { value: "60+", label: "Days ahead of competition" },
];
