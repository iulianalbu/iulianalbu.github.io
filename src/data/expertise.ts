/** Areas of expertise, shown on the About page. Their `keywords` run in the band under the home hero: plain-language terms for any reader, while the stack details stay in `text`. */
export const expertise: { heading: string; keywords: string[]; text: string }[] = [
  {
    heading: "OT & Industrial Security",
    keywords: ["OT Security", "Industrial Security"],
    text: "Architects real-time asset discovery, network monitoring and incident detection for industrial environments, where an outage or a breach stops physical operations.",
  },
  {
    heading: "Software Architecture & Systems Design",
    keywords: ["Software Architecture", "Systems Design"],
    text: "Designs secure, scalable enterprise platforms: service boundaries, data flow and the trade-offs a team can live with for years.",
  },
  {
    heading: "AI-Native Engineering",
    keywords: ["AI-Native Engineering"],
    text: "Builds with AI agents across the whole delivery cycle, from architecture spikes to code review, and leads teams in adopting them with the guardrails security-critical software demands.",
  },
  {
    heading: "Technical Leadership",
    keywords: ["Technical Leadership", "Distributed Teams"],
    text: "Has led distributed teams of up to 10 across frontend, backend and site reliability, mentoring engineers and setting the standards they ship by.",
  },
  {
    heading: "Full-Stack TypeScript & .NET",
    keywords: ["Full-Stack Engineering"],
    text: "TypeScript end to end: Angular today, React by preference, Node.js services on the backend, and for the last two years the .NET backend of the current product too. An early adopter of tools like Vite and Biome that make teams faster.",
  },
  {
    heading: "Performance & Reliability",
    keywords: ["Web Performance", "Reliability"],
    text: "Measures and improves real-world performance with Web Vitals, and keeps releases dependable through solid CI/CD.",
  },
  {
    heading: "Beyond the Web",
    keywords: [],
    text: "Ships outside the browser too: a macOS app, Android apps in Kotlin and Python backend services, side projects that keep the range wide.",
  },
];
