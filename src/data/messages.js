/**
 * OUR LITTLE UNIVERSE — Flowers & Diary Messages Data
 *
 * Customize every flower note (Chapter 03) and diary card (Chapter 05) here.
 * No need to edit any React component files.
 */

export const FLOWERS = [
  {
    id: 'rose-velvet',
    name: 'Velvet Rose',
    kind: 'rose',
    palette: { main: '#8E2346', highlight: '#E8B8C9', deep: '#4E0F25', stem: '#4B5B4A' },
    title: 'For the ordinary days',
    message: 'You make my ordinary days special.',
    subnote: 'Even the quietest moments feel worth keeping when they are shared with you.',
    swayDur: '5.6s',
    swayDelay: '0s',
  },
  {
    id: 'tulip-blush',
    name: 'Blush Tulip',
    kind: 'tulip',
    palette: { main: '#D48AA6', highlight: '#F6DCE5', deep: '#8B3A59', stem: '#4C5F4C' },
    title: 'My favourite sight',
    message: 'Your smile is my favourite thing.',
    subnote: 'Replace or personalize this line with something that always makes her laugh.',
    swayDur: '6.3s',
    swayDelay: '-1.2s',
  },
  {
    id: 'peony-ivory',
    name: 'Ivory Peony',
    kind: 'peony',
    palette: { main: '#F2E0D2', highlight: '#FFF8F0', deep: '#CCA695', stem: '#51614E' },
    title: 'Always my home',
    message: 'Thank you for being my comfort space.',
    subnote: 'With you, I never have to pretend to be anything other than myself.',
    swayDur: '6.8s',
    swayDelay: '-0.6s',
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold Bloom',
    kind: 'rose',
    palette: { main: '#C98A7A', highlight: '#F3D6C6', deep: '#7A3D3E', stem: '#4C5D4B' },
    title: 'Looking ahead',
    message: 'I hope we create countless more memories.',
    subnote: 'Here is to every new year, every small plan, and every unexpected adventure.',
    swayDur: '5.9s',
    swayDelay: '-2.1s',
  },
  {
    id: 'cosmos-wine',
    name: 'Twilight Cosmos',
    kind: 'cosmos',
    palette: { main: '#A64266', highlight: '#EBC0D0', deep: '#5A1B33', stem: '#4A5949' },
    title: 'Never taken lightly',
    message: 'You are someone I never want to take for granted.',
    subnote: 'Every kindness, every check-in, and every minute you give means more than I say.',
    swayDur: '6.5s',
    swayDelay: '-1.7s',
  },
  {
    id: 'lily-moon',
    name: 'Moonlit Lily',
    kind: 'lily',
    palette: { main: '#EBD3DC', highlight: '#FFFFFF', deep: '#B06A84', stem: '#4A5E4B' },
    title: 'Gentle strength',
    message: 'Write a personal note here about a quality in her you admire most.',
    subnote: 'Editable in src/data/messages.js',
    swayDur: '6.1s',
    swayDelay: '-0.9s',
  },
  {
    id: 'tulip-wine',
    name: 'Burgundy Tulip',
    kind: 'tulip',
    palette: { main: '#7B1F3C', highlight: '#D999B0', deep: '#3C0C1E', stem: '#485A47' },
    title: 'A quiet promise',
    message: 'Add a promise you want to carry into 2027 together.',
    subnote: 'Editable in src/data/messages.js',
    swayDur: '5.4s',
    swayDelay: '-2.6s',
  },
  {
    id: 'camellia-rose',
    name: 'Rose Camellia',
    kind: 'peony',
    palette: { main: '#B75574', highlight: '#F1C7D4', deep: '#641F38', stem: '#4C5C4B' },
    title: 'Always rooting for you',
    message: 'No matter how busy life gets, I will always be right here cheering you on.',
    subnote: 'Every dream you have matters deeply to me.',
    swayDur: '7.1s',
    swayDelay: '-1.4s',
  },
];

export const DIARY_ENTRIES = [
  {
    id: 'diary-01',
    category: 'Favourite Conversation',
    dateLabel: 'Diary Note 01',
    title: 'The talk I still smile about',
    preview: 'Tap to open and replace with a conversation you never want to forget.',
    fullMessage:
      'Replace this note in src/data/messages.js with a real conversation you had — maybe a late-night call, a funny voice note, or a moment where you talked for hours and forgot to check the clock.',
    footerTag: 'Conversations',
  },
  {
    id: 'diary-02',
    category: 'Funny Moment',
    dateLabel: 'Diary Note 02',
    title: 'The inside joke only we get',
    preview: 'A laugh that still catches me off guard every time I think of it.',
    fullMessage:
      'Write the story of a silly mishap, an unexpected laugh, or an inside joke only the two of you understand. Those tiny ridiculous moments are often the best parts of the year.',
    footerTag: 'Laughter',
  },
  {
    id: 'diary-03',
    category: 'Special Memory',
    dateLabel: 'Diary Note 03',
    title: 'A moment I want to replay',
    preview: 'If I could press pause on one afternoon, I know which one I would pick.',
    fullMessage:
      'Describe a specific memory in your own words — the lighting, the song playing, what she said, or why it stayed in your mind long after the day ended.',
    footerTag: 'Keepsake',
  },
  {
    id: 'diary-04',
    category: 'Little Things I Appreciate',
    dateLabel: 'Diary Note 04',
    title: 'Tiny habits you don’t notice',
    preview: 'The small ways you make everything softer and warmer without even trying.',
    fullMessage:
      'List three or four tiny things she does that you genuinely appreciate — the way she notices small details, checks if you got home safe, or lights up when talking about something she loves.',
    footerTag: 'Gratitude',
  },
  {
    id: 'diary-05',
    category: 'Personal Message',
    dateLabel: 'Diary Note 05',
    title: 'For the days you forget',
    preview: 'Whenever life feels heavy, come back to this little card.',
    fullMessage:
      'Add a reassuring message she can reread on a tough day — reminding her how loved, capable, and appreciated she is, exactly as she is.',
    footerTag: 'Reminder',
  },
  {
    id: 'diary-06',
    category: 'Wish For 2027',
    dateLabel: 'Diary Note 06',
    title: 'What I want to build next',
    preview: 'A note sealed for the brand-new chapter waiting ahead of us.',
    fullMessage:
      'Write down one or two real dreams or simple plans you want to share in 2027 — a place to visit, a habit to keep, or just more unhurried evenings together.',
    footerTag: '2027',
  },
];
