// The 10-second version of each project: shown first in the pop-up and on the
// project's own page. The full story stays in project.tsx (fullDesc).
// Every fact here comes from that story, so change both together.
export type ProjectSummary = {
  slug: string // the project's link, e.g. anjalizalani.com/ripple
  team?: string
  hardPart: string
  call: string
  result: string
  resultLabel?: string // defaults to "Result"
}

export const SUMMARIES: Record<string, ProjectSummary> = {
  'xr-mural': {
    slug: 'ar-scavenger-hunt',
    hardPart: "Making hand gestures feel natural in 3D. I spent weeks tuning hand tracking, anchor drift and how far away you could interact from.",
    call: 'I built an iOS version first and tested it with 20+ people, then moved to visionOS and RealityKit.',
    result: 'People understood it immediately and spent time actually exploring.',
  },
  'project-atlas': {
    slug: 'project-atlas',
    team: 'Three people',
    hardPart: 'Building tension in a VR horror game without using jump scares, inside a hackathon.',
    call: 'We controlled what players could see and used light instead of UI to guide them. I modeled the city and laid out the space.',
    result: 'Shipped in the hackathon window at Viverse Spark, and the pacing held up.',
  },
  'shade-la': {
    slug: 'shade-la',
    hardPart: 'We had 12 hours to make people feel an 11°F gap between LA neighborhoods, not just read about it.',
    call: "I decided what shipped and what got cut. We set it in Pico Union, one of LA's least-shaded neighborhoods.",
    result: "First place at RealityShift, USC's first XR hackathon, against 80+ competitors.",
  },
  'android-xr-hackathon': {
    slug: 'android-xr-hackathon',
    hardPart: "Two days to build an AR sea creature experience for glasses I'd never used before.",
    call: 'I went back to AR fundamentals, without the guardrails of the tools I already knew.',
    result: 'I stopped asking which platform wins and started asking which problems each one solves best.',
    resultLabel: 'What I took from it',
  },
  'its-a-date': {
    slug: 'its-a-date',
    team: 'Cooper Queen and me, plus three actors',
    hardPart: "Making 180° video feel like you're really there, in a story that branches with every choice.",
    call: 'Each choice loads a different video through a JSON file, and the footage wraps around you on an inverted sphere.',
    result: 'A Vision Pro date with 16 videos and 9 endings, from wholesome to stalker thriller.',
  },
  'band-together': {
    slug: 'band-together',
    hardPart: 'Humidity took down half the wiring two hours before the festival. Only 2 sensors were still reliable.',
    call: 'I hardcoded a playback loop instead, with instruments solo, then together, then the full song.',
    result: 'It ran at a 3,000+ person festival. People danced around it and ran back and forth through the lights.',
  },
  'synesthesia': {
    slug: 'synesthesia',
    hardPart: "Midway through the build we realized the boards were flipped wrong and didn't line up.",
    call: 'We repainted them last minute, then reshuffled the entire layout during setup.',
    result: 'People watched their own voice turn into color, brought friends over and stayed to experiment.',
  },
  'terra-lumen': {
    slug: 'terra-labs-volcano',
    team: '20 to 25 people',
    hardPart: "Getting different teams' systems to work together around one 12ft volcano.",
    call: 'We shipped two robotic systems instead of the three we planned. I coordinated across teams and worked on the CNC and assembly.',
    result: '100+ people showed up. They stayed, went back to things and brought friends.',
  },
  'ripple': {
    slug: 'ripple',
    team: 'Seven (three designers, three engineers and me)',
    hardPart: '3D-printed petals looked precise, but they were too slow to print and too heavy for the gantry.',
    call: 'We switched to foam petals, and one gantry behind the wall bumps each flower open instead of a servo per flower.',
    result: 'About 200 people came through at Terra Labs Demo Day. You move your hand and the wall blooms.',
  },
  'king-of-cards': {
    slug: 'king-of-cards',
    team: 'Seven across design, fabrication, structure and electrical',
    hardPart: 'Making a giant king climb out of an 8ft x 12ft card without anything passing through the board.',
    call: 'He gets a welded steel ring frame with no center rod, and his 9ft scepter carries part of his weight.',
    result: "Still being built for Artscape 2027. What you see here is concept art and sketches.",
    resultLabel: 'Where it is now',
  },
  'gptfy-redesign': {
    slug: 'gptfy',
    hardPart: 'GPTfy solves a real Salesforce problem, but it was communicating like a generic AI company.',
    call: 'Navigation starts with who you are (admin, developer or business user), and pricing is a calculator that suggests a tier.',
    result: 'I audited 68+ pages, and the redesign is ongoing.',
    resultLabel: 'Where it is now',
  },
  'calios': {
    slug: 'calios',
    team: 'Built with Justin',
    hardPart: 'AI hardware like Humane and Rabbit failed by overpromising, and we had to not repeat that.',
    call: 'Do one thing well, which is being someone dependable to talk to. It only records when you say it can.',
    result: "I've worked on the name, logo, competitive analysis, user interviews and grant pitch.",
    resultLabel: 'My part so far',
  },
  'accessibility': {
    slug: 'accessibility-research',
    hardPart: 'Most accessibility discussion is about compliance. I wanted to know what it changes for the people playing.',
    call: "I interviewed 10+ players of different abilities, analyzed 6 games and built a prototype with accessibility features removed to show what's lost.",
    result: 'Published a research paper and video through Polygence.',
  },
}
