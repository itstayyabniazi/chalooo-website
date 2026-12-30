// All sample figures below come verbatim from the Chalooo repository's
// design/sample-trip.json and README.md ("Swat Trip").

export const LINKS = {
  app: 'https://chalooo-app.vercel.app/',
  github: 'https://github.com/itstayyabniazi/Chalooo',
  readme: 'https://github.com/itstayyabniazi/Chalooo#readme',
  privacy: 'https://chalooo-app.vercel.app/privacy',
} as const

export const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Chalooo', href: '#why-chalooo' },
  { label: 'FAQ', href: '#faq' },
] as const

export interface Participant {
  id: string
  name: string
  initials: string
  deposited: number
  paidPersonal: number
  share: number
  balance: number
  avatarTone: string
}

export const SWAT_PARTICIPANTS: Participant[] = [
  {
    id: 'tayyab',
    name: 'Tayyab',
    initials: 'TY',
    deposited: 10000,
    paidPersonal: 21170,
    share: 16617.5,
    balance: 14552.5,
    avatarTone: 'bg-[#0F3D2E] text-white',
  },
  {
    id: 'taha',
    name: 'Taha',
    initials: 'TH',
    deposited: 10000,
    paidPersonal: 0,
    share: 16617.5,
    balance: -6617.5,
    avatarTone: 'bg-[#DFF0E6] text-[#0F3D2E]',
  },
  {
    id: 'ahmed',
    name: 'Ahmed',
    initials: 'AH',
    deposited: 10000,
    paidPersonal: 0,
    share: 13667.5,
    balance: -3667.5,
    avatarTone: 'bg-[#E5ECE8] text-[#14533F]',
  },
  {
    id: 'waiz',
    name: 'Waiz',
    initials: 'WZ',
    deposited: 14000,
    paidPersonal: 1200,
    share: 13667.5,
    balance: 1532.5,
    avatarTone: 'bg-[#D3E9DC] text-[#0C221B]',
  },
]

export const POOL_SUMMARY = {
  deposited: 44000,
  spent: 38200,
  remaining: 5800,
  holder: 'Ahmed',
  tripTotal: 60570,
} as const

export const RECENT_TRANSACTIONS = [
  {
    id: 'snacks',
    title: 'Snacks',
    subtitle: 'Waiz paid · 4 ways',
    amount: 1200,
    type: 'expense' as const,
    meta: 'Personal',
  },
  {
    id: 'meals',
    title: 'Meals, day 2 and 3',
    subtitle: 'From pool · spent by Ahmed',
    amount: 9200,
    type: 'pool_spend' as const,
    meta: 'Pool',
  },
  {
    id: 'peaches',
    title: 'Peaches',
    subtitle: 'Tayyab paid · exact split',
    amount: 2600,
    type: 'expense' as const,
    meta: 'Personal',
  },
  {
    id: 'jeep',
    title: 'Jeep to Mahodand',
    subtitle: 'From pool · spent by Ahmed',
    amount: 6810,
    type: 'pool_spend' as const,
    meta: 'Pool',
  },
] as const

export const KITTY_FLOW_ENTRIES = [
  { id: 'd1', direction: 'in' as const, title: 'Waiz deposited', date: '23 Sep', amount: 14000 },
  { id: 'd2', direction: 'in' as const, title: 'Tayyab, Taha & Ahmed', date: '23 Sep', amount: 30000 },
  { id: 's1', direction: 'out' as const, title: 'Hotel, Kalam', date: '23 Sep', amount: 18400 },
  { id: 's2', direction: 'out' as const, title: 'Meals, day 2 and 3', date: '27 Sep', amount: 9200 },
  { id: 's3', direction: 'out' as const, title: 'Jeep to Mahodand', date: '26 Sep', amount: 6810 },
  { id: 's4', direction: 'out' as const, title: 'Petrol, Mingora', date: '23 Sep', amount: 3790 },
] as const

export const SETTLEMENT_PLAN = {
  direct: [
    { from: 'Taha', to: 'Tayyab', amount: 6767.5, reason: "Taha's share of expenses Tayyab paid personally" },
    { from: 'Ahmed', to: 'Tayyab', amount: 3817.5, reason: "Ahmed's share of expenses Tayyab paid personally" },
    { from: 'Waiz', to: 'Tayyab', amount: 3517.5, reason: "Net of Rs 300 Tayyab owes Waiz for snacks" },
    { from: 'Taha', to: 'Waiz', amount: 300, reason: 'Four-way split of snacks paid by Waiz' },
    { from: 'Ahmed', to: 'Waiz', amount: 300, reason: 'Four-way split of snacks paid by Waiz' },
  ],
  poolReturns: [
    { to: 'Waiz', amount: 4450, reason: 'Put Rs 14,000 in, used Rs 9,550 from the pool' },
    { to: 'Tayyab', amount: 450, reason: 'Put Rs 10,000 in, used Rs 9,550 from the pool' },
    { to: 'Taha', amount: 450, reason: 'Put Rs 10,000 in, used Rs 9,550 from the pool' },
    { to: 'Ahmed', amount: 450, reason: 'Put Rs 10,000 in, used Rs 9,550 from the pool' },
  ],
} as const

export interface ShowcaseScreen {
  id: string
  label: string
  title: string
  caption: string
  image: string
  alt: string
}

export const SHOWCASE_SCREENS: ShowcaseScreen[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Trip Dashboard',
    caption: 'Pool balance, cash holder, and every member’s live balance — always summing to zero.',
    image: './screenshots/02-dashboard.png',
    alt: 'Chalooo Trip Dashboard screenshot showing the Swat Trip pool balance of Rs 5,800 and member balances',
  },
  {
    id: 'expense',
    label: 'Expenses',
    title: 'Expense Management',
    caption: 'Log personal expenses, pool deposits, or pool spends with live per-person summaries.',
    image: './screenshots/03-add-expense.png',
    alt: 'Chalooo New Entry sheet showing an expense of Rs 3,270 for Dinner at Marghazar split 4 ways',
  },
  {
    id: 'pool',
    label: 'Shared Kitty',
    title: 'Shared Kitty',
    caption: 'See collected vs. spent cash, deposit history, and hand over physical cash cleanly.',
    image: './screenshots/06-pool.png',
    alt: 'Chalooo Pool details screen showing collected Rs 44,000, spent Rs 38,200, and Ahmed holding the cash',
  },
  {
    id: 'settle',
    label: 'Settlement',
    title: 'Settlement Screen',
    caption: 'Clear friend-to-friend and pool cash transfers, with two-sided payment confirmation.',
    image: './screenshots/04-settle-up.png',
    alt: 'Chalooo Settle up screen listing 9 payments that settle the Swat Trip',
  },
  {
    id: 'payments',
    label: 'Pay Details',
    title: 'Payment Details',
    caption: 'Copy the exact amount and receiver’s Easypaisa, wallet, or bank account in one tap.',
    image: './screenshots/05-pay-now.png',
    alt: 'Chalooo Pay now sheet displaying Easypaisa, JazzCash, and Meezan Bank copy buttons',
  },
  {
    id: 'activity',
    label: 'Activity',
    title: 'Activity History',
    caption: 'Every entry, pool spend, and handover grouped by day with instant category filters.',
    image: './screenshots/07-activity.png',
    alt: 'Chalooo Activity screen listing Swat Trip entries grouped chronologically by date',
  },
]

export const ADVENTURES = [
  {
    title: 'Road Trips',
    description: 'Collect fuel and hotel money up front, spend from the kitty along the route, and settle cleanly back home.',
    image: './images/road-trip.jpg',
    alt: 'Scenic mountain road winding through lush green valleys',
    tag: 'Swat · Hunza · Skardu',
  },
  {
    title: 'Weekend Getaways',
    description: 'No pool needed for quick escapes. Add personal expenses as you go and split equally or by exact amounts.',
    image: './images/weekend-getaway.jpg',
    alt: 'Modern wooden cabin surrounded by misty pine trees at dusk',
    tag: 'Murree · Nathia Gali',
  },
  {
    title: 'Café Meetups',
    description: 'Keep a long-running group for Friday dinners and coffee runs so small balances carry over effortlessly.',
    image: './images/cafe-meetup.jpg',
    alt: 'Minimalist wooden café table with iced coffee, espresso, and pastries',
    tag: 'Ongoing groups',
  },
  {
    title: 'Group Adventures',
    description: 'Uneven splits, shared jeeps, or friends without the app yet — everyone stays accounted for to the paisa.',
    image: './images/group-adventure.jpg',
    alt: 'Four friends overlooking a glacial mountain lake from an emerald ridge',
    tag: 'Any crew size',
  },
] as const

export const FAQ_ITEMS = [
  {
    question: 'What is Chalooo?',
    answer:
      'Chalooo (from Urdu “chalo”, meaning “let’s go”) is a mobile-friendly web app for tracking group trip expenses. Built for friends who travel together, it handles personal expenses, a real shared pool (kitty), uneven splits, payment confirmations, and offline syncing in one clean ledger.',
  },
  {
    question: 'How does the shared kitty work?',
    answer:
      'Behind the scenes, the pool is modeled as a hidden member of your trip. Deposits credit the person and debit the pool; pool spends credit the pool and split across the selected friends; handovers track who is physically holding the cash without shifting anyone’s balance. Leftover cash automatically returns to whoever put in more than they used when you settle up.',
  },
  {
    question: 'Can I use Chalooo without creating a shared pool?',
    answer:
      'Yes. When creating a new trip, you can toggle the shared pool on or off. For quick weekend getaways or café meetups where everyone pays from their own wallet, simply keep the pool off.',
  },
  {
    question: 'How are expenses divided?',
    answer:
      'Every expense or pool spend supports three modes: Split Equally, Split by Exact Amount (must add up to the total), and Split by Shares (for example, someone covering a partner counts as 2). All math runs in whole integer paisa, and leftover paisa are assigned one each in stable order so Rs 1,000 three ways is always Rs 333.34 + Rs 333.33 + Rs 333.33.',
  },
  {
    question: 'Does Chalooo work without internet?',
    answer:
      'Yes. Chalooo is an offline-first Progressive Web App. New entries, edits, deletes, and payment taps are saved into an IndexedDB outbox on your phone first, immediately reflected in your balances with a “Waiting to sync” tag, and uploaded automatically in order once signal returns.',
  },
  {
    question: 'Can my friends join without installing anything?',
    answer:
      'Yes. Chalooo runs directly in the browser — there is no Play Store or App Store download required. You can even record expenses for friends before they ever open the app; when they open your invite link and sign in with Google, they claim their name and instantly see everything already logged for them.',
  },
  {
    question: 'Is Chalooo free?',
    answer:
      'Yes. Chalooo is currently built on free-tier infrastructure (Vercel Hobby and Supabase Free) and is free to use. Sign-in on the live deployment is invite-only while the group tests it, and the source code runs locally on built-in sample data with zero setup.',
  },
  {
    question: 'How do I install Chalooo on my phone?',
    answer:
      'On Android (Chrome), open chalooo-app.vercel.app and tap ⋮ → Add to Home screen (or Install app). On iPhone (Safari), open the link and tap Share → Add to Home Screen. It opens full-screen like a native app and updates itself automatically.',
  },
] as const

export function formatRs(amount: number): string {
  const isNegative = amount < 0
  const abs = Math.abs(amount)
  const hasDecimals = Math.round(abs * 100) % 100 !== 0
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  })
  return `${isNegative ? '− ' : ''}Rs ${formatted}`
}
