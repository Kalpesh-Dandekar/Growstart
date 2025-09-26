// Default pathway steps (Startup Genome 4-Stage model)

module.exports = [
  {
    name: "Discovery",
    steps: [
      { id: 1, title: "Set Up Profile", desc: "Add details & services", action: "Go to Profile Setup", status: "Pending" },
      { id: 2, title: "Define Value Proposition", desc: "Mission & Vision", action: "Add Mission", status: "Pending" },
      { id: 3, title: "Connect Socials", desc: "Link LinkedIn, Twitter, Instagram", action: "Link Accounts", status: "Pending" },
    ],
  },
  {
    name: "Validation",
    steps: [
      { id: 4, title: "Make First Post", desc: "Announce launch", action: "Create Post", status: "Pending" },
      { id: 5, title: "Launch Campaign", desc: "Run first campaign", action: "Go to Campaigns", status: "Pending" },
      { id: 6, title: "Track Engagement", desc: "Reach 500 impressions", action: "Check Analytics", status: "Pending" },
    ],
  },
  {
    name: "Efficiency",
    steps: [
      { id: 7, title: "Hire First Team", desc: "Post job opening", action: "Go to Talent", status: "Pending" },
      { id: 8, title: "Schedule 3+ Posts", desc: "Consistency is key", action: "Open Scheduler", status: "Pending" },
      { id: 9, title: "Form Collaboration", desc: "Partner with startups", action: "Browse Collaborations", status: "Pending" },
    ],
  },
  {
    name: "Scale",
    steps: [
      { id: 10, title: "Apply for Spotlight", desc: "Boost visibility", action: "Apply Now", status: "Pending" },
      { id: 11, title: "Reach Milestone", desc: "1k followers / 1k users", action: "Check Analytics", status: "Pending" },
      { id: 12, title: "Prepare for Fundraising", desc: "Investor-ready deck", action: "Start Prep", status: "Pending" },
    ],
  },
];
