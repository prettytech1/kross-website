export type ServiceSlug =
  | "web-software-development"
  | "ai-automation"
  | "digital-marketing"
  | "branding-media-pr";

export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  short: string;
  lede: string;
  offerings: string[];
  problems: string[];
  whoFor: string[];
  approach: { title: string; text: string }[];
  cta: string;
  glyph: "web" | "ai" | "marketing" | "brand";
};

export const services: Service[] = [
  {
    slug: "web-software-development",
    index: "01",
    title: "Web & Software Development",
    short: "Websites, platforms and applications engineered to carry real business weight.",
    lede: "From a company website to a custom platform, we design and build software that is fast, maintainable and shaped around how your business actually operates.",
    offerings: [
      "Business websites",
      "E-commerce platforms",
      "Web applications",
      "Mobile applications",
      "Custom software",
      "Website maintenance",
    ],
    problems: [
      "A website that looks dated or loses visitors before they enquire.",
      "Processes held together by spreadsheets and message threads.",
      "An online store that is hard to manage or slow to load.",
      "Software built in a hurry that is now expensive to change.",
    ],
    whoFor: [
      "Businesses launching or relaunching online",
      "Retail and e-commerce brands selling direct",
      "Hospitality, property and service firms that take bookings or enquiries",
      "Teams that need internal tools built around their workflow",
    ],
    approach: [
      { title: "Scope the outcome", text: "Agree what the build must achieve commercially before listing features." },
      { title: "Design and prototype", text: "Review real screens on real devices early, while change is cheap." },
      { title: "Build on solid foundations", text: "Clean, documented code and infrastructure that can grow with you." },
      { title: "Launch and hand over", text: "Testing, training and a clear maintenance plan from day one." },
    ],
    cta: "Plan your build",
    glyph: "web",
  },
  {
    slug: "ai-automation",
    index: "02",
    title: "AI Solutions & Automation",
    short: "Practical AI and automation that removes repetitive work and answers customers faster.",
    lede: "We find where time is lost to repetitive tasks, then design automations and AI-assisted tools that fit into the systems your team already uses.",
    offerings: [
      "Business process automation",
      "AI-powered business tools",
      "Workflow automation",
      "Intelligent customer enquiry systems",
      "AI-assisted content solutions",
      "Business productivity solutions",
    ],
    problems: [
      "Customer enquiries that wait hours for a reply.",
      "Staff time consumed by data entry, follow-ups and reporting.",
      "Information scattered across tools that don't talk to each other.",
      "Interest in AI without a clear, safe place to start.",
    ],
    whoFor: [
      "SMEs where a few people carry a heavy admin load",
      "Customer-facing businesses with high enquiry volumes",
      "Teams exploring AI who want measurable, low-risk first steps",
    ],
    approach: [
      { title: "Map the workflow", text: "Document how work moves today and where the hours actually go." },
      { title: "Prioritise", text: "Rank opportunities by effort, risk and return — start where the gain is clearest." },
      { title: "Pilot with oversight", text: "Test on real data with human review before anything runs unattended." },
      { title: "Roll out and monitor", text: "Document, train your team and keep an eye on accuracy over time." },
    ],
    cta: "Find your automation opportunities",
    glyph: "ai",
  },
  {
    slug: "digital-marketing",
    index: "03",
    title: "Digital Marketing & Advertising",
    short: "Campaigns, search and analytics built to bring in qualified demand.",
    lede: "We plan and run digital marketing around a clear commercial goal — enquiries, bookings or sales — and report plainly on what the spend returns.",
    offerings: [
      "Digital marketing strategy",
      "Search engine optimisation",
      "Paid advertising",
      "Lead generation",
      "Digital brand growth",
      "Marketing strategy and analytics",
    ],
    problems: [
      "Ad spend without a clear picture of what it returns.",
      "A website that gets traffic but few enquiries.",
      "Low visibility on search for the services you offer.",
      "Activity on social media with no strategy behind it.",
    ],
    whoFor: [
      "E-commerce and retail brands driving online sales",
      "Service businesses that need a steady flow of enquiries",
      "Businesses entering a new market or launching an offer",
    ],
    approach: [
      { title: "Define the target action", text: "Agree what a result is worth — a sale, a booking, a qualified lead." },
      { title: "Build the funnel", text: "Audience, message, creative and landing page designed as one system." },
      { title: "Test and reallocate", text: "Launch lean, measure, and move budget towards what performs." },
      { title: "Report plainly", text: "Clear numbers every cycle, with what we'll change next and why." },
    ],
    cta: "Talk about your growth targets",
    glyph: "marketing",
  },
  {
    slug: "branding-media-pr",
    index: "04",
    title: "Branding, Media & PR",
    short: "Strategy, identity and media that make a business recognisable and trusted.",
    lede: "We help businesses define what they stand for and express it consistently — across identity, content, video and public communication.",
    offerings: [
      "Brand strategy",
      "Brand identity",
      "Brand communication",
      "Creative direction",
      "Video and media production",
      "Public relations",
    ],
    problems: [
      "A brand that looks different everywhere it appears.",
      "Difficulty explaining what makes the business different.",
      "Visual materials that undersell the quality of the service.",
      "No clear voice or plan for public communication.",
    ],
    whoFor: [
      "Startups preparing to launch",
      "Established businesses repositioning or rebranding",
      "Organisations with a story that needs telling well",
    ],
    approach: [
      { title: "Discovery", text: "Audience, market and competitor research to find the real opportunity." },
      { title: "Positioning", text: "A clear proposition and messaging your whole team can use." },
      { title: "Identity & direction", text: "Visual identity and creative direction built from the strategy." },
      { title: "Rollout", text: "Consistent application across digital, print, video and press." },
    ],
    cta: "Start your brand conversation",
    glyph: "brand",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
