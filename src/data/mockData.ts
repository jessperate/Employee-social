import type { Employee, LinkedInPost } from '../types';

export const employees: Employee[] = [
  {
    id: 'e1',
    name: 'Sarah Chen',
    title: 'Head of Product',
    department: 'Product',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/sarah-chen-airops',
    initials: 'SC',
    avatarColor: 'bg-violet-500',
  },
  {
    id: 'e2',
    name: 'Marcus Williams',
    title: 'Senior AI Engineer',
    department: 'Engineering',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/marcus-williams-airops',
    initials: 'MW',
    avatarColor: 'bg-blue-500',
  },
  {
    id: 'e3',
    name: 'Priya Patel',
    title: 'Director of Customer Success',
    department: 'Customer Success',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/priya-patel-airops',
    initials: 'PP',
    avatarColor: 'bg-emerald-500',
  },
  {
    id: 'e4',
    name: 'Jordan Lee',
    title: 'Growth Marketing Lead',
    department: 'Marketing',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/jordan-lee-airops',
    initials: 'JL',
    avatarColor: 'bg-amber-500',
  },
  {
    id: 'e5',
    name: 'Alex Rivera',
    title: 'Co-founder & CTO',
    department: 'Leadership',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/alex-rivera-airops',
    initials: 'AR',
    avatarColor: 'bg-rose-500',
  },
  {
    id: 'e6',
    name: 'Taylor Nguyen',
    title: 'Enterprise Account Executive',
    department: 'Sales',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/taylor-nguyen-airops',
    initials: 'TN',
    avatarColor: 'bg-cyan-500',
  },
  {
    id: 'e7',
    name: 'Dana Kim',
    title: 'Staff Frontend Engineer',
    department: 'Engineering',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/dana-kim-airops',
    initials: 'DK',
    avatarColor: 'bg-indigo-500',
  },
  {
    id: 'e8',
    name: 'Chris Okafor',
    title: 'Co-founder & CEO',
    department: 'Leadership',
    avatarUrl: '',
    linkedinUrl: 'https://linkedin.com/in/chris-okafor-airops',
    initials: 'CO',
    avatarColor: 'bg-orange-500',
  },
];

const employeeMap = Object.fromEntries(employees.map((e) => [e.id, e]));

const rawPosts: Omit<LinkedInPost, 'employee'>[] = [
  {
    id: 'p1',
    employeeId: 'e8',
    content: `Excited to share that AirOps just crossed 500 enterprise customers! 🚀

When we started this journey, we believed that AI-powered workflows would transform how businesses operate. Seeing teams at Fortune 500 companies use AirOps to automate complex content and data workflows — saving thousands of hours a month — is incredibly humbling.

None of this happens without our incredible team and the trust our customers place in us every day.

What's next? We're just getting started.

#AirOps #AI #EnterpriseAI #Milestones`,
    publishedAt: '2026-02-21T14:30:00Z',
    likes: 847,
    comments: 93,
    reposts: 61,
    postUrl: 'https://linkedin.com/posts/chris-okafor-airops-p1',
    tags: ['AirOps', 'AI', 'EnterpriseAI', 'Milestones'],
  },
  {
    id: 'p2',
    employeeId: 'e5',
    content: `We just shipped something I've been personally obsessing over for months: real-time streaming outputs in AirOps workflows.

Why does this matter? Before, long AI tasks would return a single blob of text after 30+ seconds of waiting. Now your teams see results stream in live — just like ChatGPT — while AirOps handles all the orchestration behind the scenes.

The engineering challenge was non-trivial: we had to re-architect our job queue, add SSE support across our entire API surface, and make sure downstream workflow steps could consume partial outputs correctly.

A huge shoutout to the eng team for pulling this off. Ship it. 💪

#Engineering #AI #ProductUpdate #AirOps`,
    publishedAt: '2026-02-20T09:15:00Z',
    likes: 412,
    comments: 47,
    reposts: 38,
    postUrl: 'https://linkedin.com/posts/alex-rivera-airops-p2',
    tags: ['Engineering', 'AI', 'ProductUpdate', 'AirOps'],
  },
  {
    id: 'p3',
    employeeId: 'e1',
    content: `Hot take: most AI product teams are building features, not outcomes.

I see it constantly — teams ship 5 AI features in a quarter, metrics barely move, and everyone's confused.

Here's what I've learned building AI products at AirOps:

1️⃣ Users don't want "AI" — they want their Tuesday 4pm deadline met without stress
2️⃣ The best AI features are invisible — they just make things work faster
3️⃣ Measure time-to-value, not feature adoption

The teams killing it right now are the ones that start with the workflow pain, not the AI capability.

What's the best AI UX you've seen recently? Drop it in the comments 👇

#ProductManagement #AIProduct #UX #BuildingInPublic`,
    publishedAt: '2026-02-19T16:45:00Z',
    likes: 1203,
    comments: 178,
    reposts: 204,
    postUrl: 'https://linkedin.com/posts/sarah-chen-airops-p3',
    tags: ['ProductManagement', 'AIProduct', 'UX', 'BuildingInPublic'],
  },
  {
    id: 'p4',
    employeeId: 'e2',
    content: `I spent last week deep-diving into prompt caching performance across different LLM providers, and the results surprised me.

TL;DR: Cache hit rates vary wildly depending on how you structure your system prompts. We went from ~40% cache hits to 87% after two simple changes:

→ Move static context (instructions, examples, persona) to the top of the prompt
→ Keep dynamic variables at the very end

For AirOps workflows that run thousands of times per day, this dropped our inference costs by 34% in one week. Not bad.

Full write-up on the AirOps engineering blog (link in comments). Happy to answer questions!

#LLM #PromptEngineering #AIEngineering #CostOptimization`,
    publishedAt: '2026-02-18T11:20:00Z',
    likes: 567,
    comments: 89,
    reposts: 112,
    postUrl: 'https://linkedin.com/posts/marcus-williams-airops-p4',
    tags: ['LLM', 'PromptEngineering', 'AIEngineering', 'CostOptimization'],
  },
  {
    id: 'p5',
    employeeId: 'e3',
    content: `The #1 reason AI automation projects fail isn't the technology — it's change management.

I've onboarded 200+ enterprise teams onto AirOps workflows this year. The technical setup? Usually done in a day. The real work is helping teams:

• Trust the AI output enough to reduce manual review
• Redesign processes around new speed (not just add AI to old ones)
• Handle the "but what about edge cases?" anxiety

The companies that succeed the fastest treat AI adoption like any other organizational change — with champions, training, and clear success metrics.

The technology is ready. The question is whether your team is set up for it.

#CustomerSuccess #AI #ChangeManagement #EnterpriseAI`,
    publishedAt: '2026-02-17T08:00:00Z',
    likes: 934,
    comments: 142,
    reposts: 187,
    postUrl: 'https://linkedin.com/posts/priya-patel-airops-p5',
    tags: ['CustomerSuccess', 'AI', 'ChangeManagement', 'EnterpriseAI'],
  },
  {
    id: 'p6',
    employeeId: 'e4',
    content: `We A/B tested AI-generated vs. human-written case studies for 6 weeks. Here's what happened:

🔴 Naive AI output: -12% conversion vs. human
🟡 AI + human edit: +2% conversion vs. human
🟢 AirOps workflow (structured prompts + brand voice training): +18% conversion vs. human

The difference wasn't the model. It was the workflow.

When you bake in your brand voice, customer proof points, and SEO structure into the AI workflow itself, the output isn't "AI content" — it's just great content that happens to be produced 10x faster.

This is why I love what we're building at AirOps.

#ContentMarketing #AI #GrowthMarketing #AirOps`,
    publishedAt: '2026-02-16T13:00:00Z',
    likes: 722,
    comments: 98,
    reposts: 134,
    postUrl: 'https://linkedin.com/posts/jordan-lee-airops-p6',
    tags: ['ContentMarketing', 'AI', 'GrowthMarketing', 'AirOps'],
  },
  {
    id: 'p7',
    employeeId: 'e6',
    content: `Closed the biggest deal of my career this month at AirOps. Here's what I learned in the process:

The buying committee had 7 stakeholders. CFO, CTO, Head of Content, Head of Ops, Legal, Procurement, and a skeptical SVP who kept asking "why not just use ChatGPT?"

The turning point wasn't a demo. It was a workshop where their team built a real workflow with their data, in AirOps, in 45 minutes.

When they saw their own content strategy, brand voice, and approval workflows encoded into a reusable AI pipeline — the conversation shifted from "is this real?" to "how fast can we roll this out?"

Lesson: In complex enterprise sales, speed-to-value in the POC beats any slide deck.

#EnterpriseSales #B2BSales #AI #SalesStrategy`,
    publishedAt: '2026-02-15T17:30:00Z',
    likes: 445,
    comments: 67,
    reposts: 43,
    postUrl: 'https://linkedin.com/posts/taylor-nguyen-airops-p7',
    tags: ['EnterpriseSales', 'B2BSales', 'AI', 'SalesStrategy'],
  },
  {
    id: 'p8',
    employeeId: 'e7',
    content: `We redesigned the AirOps workflow builder UI from scratch. Zero-to-ship in 8 weeks with a team of 3.

What made it possible:

→ Started with a week of user interviews (yes, a whole week)
→ Prototyped in Figma until we were embarrassed to show it, then kept going
→ Built a component library first, UI second
→ Shipped behind a feature flag to 10% of users from week 3

The hardest part? Resisting the urge to add "just one more thing" before launch.

The builder is now live for all users and early metrics show 40% faster workflow creation time.

Sometimes constraints are the best product manager.

#FrontendEngineering #UXDesign #ProductDevelopment #React`,
    publishedAt: '2026-02-14T10:45:00Z',
    likes: 334,
    comments: 52,
    reposts: 29,
    postUrl: 'https://linkedin.com/posts/dana-kim-airops-p8',
    tags: ['FrontendEngineering', 'UXDesign', 'ProductDevelopment', 'React'],
  },
  {
    id: 'p9',
    employeeId: 'e1',
    content: `I asked 50 product managers "what's your biggest blocker to shipping AI features?"

The answers were not what I expected:

❌ Not: "We don't have AI expertise"
❌ Not: "The models aren't good enough"
❌ Not: "Budget"

✅ Yes: "We can't evaluate AI output quality at scale"

Turns out the hard part of AI products isn't building them — it's knowing if they're working. Without deterministic outputs, your normal QA playbook breaks.

At AirOps we've been thinking a lot about AI eval frameworks. Would love to do a community call on this topic. Who's interested? Drop a 🙋 in the comments.

#ProductManagement #AIProduct #Evaluation #QA`,
    publishedAt: '2026-02-13T15:00:00Z',
    likes: 889,
    comments: 203,
    reposts: 156,
    postUrl: 'https://linkedin.com/posts/sarah-chen-airops-p9',
    tags: ['ProductManagement', 'AIProduct', 'Evaluation', 'QA'],
  },
  {
    id: 'p10',
    employeeId: 'e2',
    content: `RAG vs. Fine-tuning vs. Prompt Engineering — when do you use each?

After building production AI systems for 3 years, here's my mental model:

🔧 Prompt Engineering: Always your starting point. Free, fast, and more powerful than most people realize. Get here first.

📚 RAG: When your knowledge base is large, changes frequently, or you need citations. Works great for 80% of "knowledge" problems.

🧠 Fine-tuning: When you need consistent style/format at scale, very specific domain behavior, or when prompts can't fit your context. Much harder to maintain than people think.

The mistake I see most: jumping to fine-tuning when better prompts would solve it in an afternoon.

What am I missing? Curious what others have found.

#MLEngineering #RAG #FineTuning #LLM #AI`,
    publishedAt: '2026-02-12T09:30:00Z',
    likes: 1456,
    comments: 231,
    reposts: 389,
    postUrl: 'https://linkedin.com/posts/marcus-williams-airops-p10',
    tags: ['MLEngineering', 'RAG', 'FineTuning', 'LLM', 'AI'],
  },
  {
    id: 'p11',
    employeeId: 'e8',
    content: `We're hiring across every function at AirOps. But I want to tell you why I think now is the most exciting time to join.

We're at the inflection point where:
• Enterprise AI adoption is no longer "early adopter" — it's mainstream
• The market understands what we do (finally!)
• We have the product, customers, and capital to go very fast

The people joining in the next 12 months will shape what AirOps becomes at scale. These are the roles that define company trajectory.

If you're motivated by hard problems, fast learning, and the chance to work on AI infrastructure that thousands of teams rely on — I want to talk.

See open roles in the comments. 👇

#Hiring #AI #StartupLife #AirOps`,
    publishedAt: '2026-02-11T12:00:00Z',
    likes: 523,
    comments: 87,
    reposts: 74,
    postUrl: 'https://linkedin.com/posts/chris-okafor-airops-p11',
    tags: ['Hiring', 'AI', 'StartupLife', 'AirOps'],
  },
  {
    id: 'p12',
    employeeId: 'e3',
    content: `Plot twist: our most successful AirOps customers aren't the ones who automate the most tasks.

They're the ones who automate the right tasks.

Had a call this week with a team that had automated 40 different workflows in their first 3 months. Impressive, right? But their NPS with internal stakeholders was low and adoption was stalling.

Root cause: they optimized for "could we automate this?" not "should we, and does it make the work better?"

We paused, ran a value audit, and identified the 8 workflows with the highest actual impact. They focused there.

Three months later: NPS up 34 points, stakeholder adoption at 91%.

Less is more. Automate with intention.

#CustomerSuccess #AI #Automation #Strategy`,
    publishedAt: '2026-02-10T14:15:00Z',
    likes: 671,
    comments: 119,
    reposts: 143,
    postUrl: 'https://linkedin.com/posts/priya-patel-airops-p12',
    tags: ['CustomerSuccess', 'AI', 'Automation', 'Strategy'],
  },
];

export const mockPosts: LinkedInPost[] = rawPosts.map((post) => ({
  ...post,
  employee: employeeMap[post.employeeId]!,
}));

export const departments = [
  'All',
  'Leadership',
  'Engineering',
  'Product',
  'Marketing',
  'Sales',
  'Customer Success',
];
