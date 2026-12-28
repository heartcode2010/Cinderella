export interface PhotoAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  chapter: string;
  note: string;
  aspect: 'portrait' | 'landscape';
  objectPosition: string;
  scaleClass?: string;
}

export const PHOTOS: Record<string, PhotoAsset> = {
  midnight: {
    id: 'midnight',
    src: '/assets/aistudio/IMG-20261227-WA0216_deaab64a.jpg',
    alt: 'You smiling warmly in a shimmering midnight-navy dress, hand gently over your heart',
    title: 'That Midnight Glow',
    caption: 'A smile like yours could honestly brighten a whole corner of the screen.',
    chapter: 'Chapter I · First Glance',
    note: 'Some smiles do not need an explanation. Yours just works.',
    aspect: 'portrait',
    objectPosition: '50% 18%',
    scaleClass: 'scale-[1.12] origin-top',
  },
  crimsonGaze: {
    id: 'crimsonGaze',
    src: '/assets/aistudio/IMG-20261228-WA0048_0e1e3a7d.jpg',
    alt: 'You seated in a tailored red suit, looking softly aside with calm poise',
    title: 'Calm & Composed',
    caption: 'Beyond that lovely smile, there is a quiet grace about you that is easy to admire.',
    chapter: 'Chapter II · Poise',
    note: 'Looking effortlessly unbothered and completely unforgettable.',
    aspect: 'portrait',
    objectPosition: '50% 16%',
    scaleClass: 'scale-[1.14] origin-top',
  },
  crimsonSmile: {
    id: 'crimsonSmile',
    src: '/assets/aistudio/IMG-20261227-WA0215_21616896.jpg',
    alt: 'You seated in a red tailored suit facing forward with a bright, confident smile',
    title: 'Main Character Energy',
    caption: 'You wear confidence lightly, like it has always belonged to you.',
    chapter: 'Chapter III · Warmth',
    note: 'Softness and confidence wearing the exact same smile.',
    aspect: 'portrait',
    objectPosition: '50% 16%',
    scaleClass: 'scale-[1.14] origin-top',
  },
  crimsonPoise: {
    id: 'crimsonPoise',
    src: '/assets/aistudio/IMG-20261228-WA0047_8fef5cb6.jpg',
    alt: 'You resting your chin playfully on your hand while smiling in a red suit',
    title: 'A Little Bit of Mischief',
    caption: 'That look right there? I am convinced you are already thinking of something witty.',
    chapter: 'Chapter IV · Spark',
    note: 'The kind of warmth that makes talking to you genuinely fun.',
    aspect: 'portrait',
    objectPosition: '50% 16%',
    scaleClass: 'scale-[1.14] origin-top',
  },
  scarletJoy: {
    id: 'scarletJoy',
    src: '/assets/aistudio/IMG-20261228-WA0052_a1dc1658.jpg',
    alt: 'You standing against a dark slate wall in a red dress with black trim and long braids, smiling widely',
    title: 'Pure, Easy Joy',
    caption: 'This is the kind of smile you deserve to wear far more often than not.',
    chapter: 'Chapter V · Joy',
    note: 'Here is hoping today gives you ten more reasons to smile like this.',
    aspect: 'portrait',
    objectPosition: '50% 22%',
    scaleClass: 'scale-[1.02] origin-top',
  },
  galleryGrace: {
    id: 'galleryGrace',
    src: '/assets/aistudio/IMG-20261228-WA0050_ad24548b.jpg',
    alt: 'You seated gracefully in a navy pinafore over a white turtleneck in front of a painted skyline',
    title: 'A Quiet Moment',
    caption: 'There is something so calm and genuine about how you carry yourself.',
    chapter: 'Chapter VI · Stillness',
    note: 'Even across a screen, that peaceful energy comes right through.',
    aspect: 'landscape',
    objectPosition: '42% 20%',
    scaleClass: 'scale-[1.01]',
  },
};

export const SCRAPBOOK_PHOTOS: PhotoAsset[] = [
  PHOTOS.crimsonSmile,
  PHOTOS.scarletJoy,
  PHOTOS.galleryGrace,
  PHOTOS.crimsonPoise,
  PHOTOS.midnight,
  PHOTOS.crimsonGaze,
];

export interface ConstellationStar {
  id: string;
  label: string;
  shortTitle: string;
  message: string;
  x: number;
  y: number;
  size: number;
  connections: string[];
}

export const CONSTELLATION_STARS: ConstellationStar[] = [
  {
    id: 'kindness',
    label: 'Your Kindness',
    shortTitle: 'Kindness',
    message:
      'There is something genuinely gentle about the way you treat people. It never feels forced or staged — it just feels like who you are, and honestly, that is rare.',
    x: 18,
    y: 34,
    size: 16,
    connections: ['warmth', 'energy'],
  },
  {
    id: 'warmth',
    label: 'Your Warmth',
    shortTitle: 'Warmth',
    message:
      'You have this quiet way of making ordinary moments feel a little nicer just by being part of them. Warmth like yours does not need to be loud to be felt.',
    x: 38,
    y: 22,
    size: 19,
    connections: ['charm', 'mind'],
  },
  {
    id: 'charm',
    label: 'Your Personality',
    shortTitle: 'Personality',
    message:
      'Graceful, thoughtful, and still effortlessly fun — you are the pleasant proof that someone does not have to choose between having depth and having a great sense of humour.',
    x: 56,
    y: 44,
    size: 15,
    connections: ['energy', 'uniqueness'],
  },
  {
    id: 'mind',
    label: 'Your Perspective',
    shortTitle: 'Perspective',
    message:
      'Beyond that lovely smile, I admire the way you think and carry your heart. You feel like someone who truly pays attention to life instead of rushing blindly through it.',
    x: 72,
    y: 24,
    size: 18,
    connections: ['uniqueness'],
  },
  {
    id: 'energy',
    label: 'Your Lovely Energy',
    shortTitle: 'Energy',
    message:
      'Some people feel like background noise. You feel more like calm sunlight drifting through a window — bright, easy, and genuinely good to be around.',
    x: 30,
    y: 66,
    size: 15,
    connections: ['charm'],
  },
  {
    id: 'uniqueness',
    label: 'Just Being You',
    shortTitle: 'Uniqueness',
    message:
      'Honestly, you live right up to your name. You do not need to borrow anyone else’s shine or imitate anyone else’s style — just being you is already more than enough.',
    x: 82,
    y: 62,
    size: 20,
    connections: [],
  },
];

export interface VaultEnvelope {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  sealColor: string;
  greeting: string;
  body: string[];
  signoff: string;
}

export const VAULT_ENVELOPES: VaultEnvelope[] = [
  {
    id: 'appreciation',
    number: '01',
    title: 'Just to Say Thank You',
    subtitle: 'For simply being lovely to know',
    sealColor: '#651F35',
    greeting: 'Hey, Cinderella,',
    body: [
      'Most birthdays come with a hurried wish and a string of exclamation marks. I wanted to slow down and give you something a little warmer than that.',
      'Even in a big, noisy online world, getting to know someone genuine feels like stumbling upon a quiet little gem. You are genuinely easy to appreciate.',
      'So thank you for your warmth, your energy, and simply for being someone worth making a little birthday fuss over today.',
    ],
    signoff: 'Warmly, Your Prince Charming',
  },
  {
    id: 'reminder',
    number: '02',
    title: 'A Gentle Reminder',
    subtitle: 'In case you ever forget',
    sealColor: '#A52A45',
    greeting: 'Just between us,',
    body: [
      'You deserve soft mornings, honest laughter, peaceful nights, and good news that shows up right when you need it most.',
      'Never talk yourself down or shrink your light just to be polite. You are allowed to take up space, dream boldly, and expect kindness in return for the kindness you give.',
      'Whenever you have a slightly long day, come back to this little note and remember that someone out here thinks you are pretty wonderful.',
    ],
    signoff: 'Always rooting for you',
  },
  {
    id: 'decree',
    number: '03',
    title: 'A Playful Royal Decree',
    subtitle: 'Valid all day today',
    sealColor: '#9C7A42',
    greeting: 'Official Notice for Cinderella,',
    body: [
      'I have decided that today, you are strictly off-duty from worrying about minor inconveniences. Consider yourself officially entitled to extra smiles, good food, and unreasonably nice compliments.',
      'You are also allowed to pretend you live in a palace for the next twenty-four hours — minus the curfew, because frankly, running home at midnight sounds exhausting.',
      'Glass slippers are entirely optional. Feeling thoroughly celebrated is not.',
    ],
    signoff: 'Issued by Your Prince Charming',
  },
  {
    id: 'future',
    number: '04',
    title: 'A Wish for Your New Year',
    subtitle: 'For everything ahead of you',
    sealColor: '#651F35',
    greeting: 'Here is to you,',
    body: [
      'I hope this next chapter surprises you in the nicest possible ways. May the hopes you carry quietly find open doors and generous timing.',
      'May you keep discovering new reasons to be proud of yourself, new places that make your eyes light up, and friendships that feel safe and real.',
      'Most of all, may you have more days that feel light, peaceful, and genuinely joyful than you can easily count.',
    ],
    signoff: 'Cheering you on',
  },
  {
    id: 'compliment',
    number: '05',
    title: 'A Slightly Cheeky Confession',
    subtitle: 'No blushing required',
    sealColor: '#A52A45',
    greeting: 'Alright, I will admit it,',
    body: [
      'It is a little unfair how effortlessly you pull off looking polished, warm, and genuinely sweet all at the same time.',
      'You really could have left a little bit of charm for the rest of us, yet somehow you decided to keep the whole supply — and wear it with a smile.',
      'Do not worry, I am not complaining. It suits you remarkably well.',
    ],
    signoff: 'Admiringly, Your Prince Charming',
  },
  {
    id: 'softnote',
    number: '06',
    title: 'Why I Made This for You',
    subtitle: 'A quiet honest note',
    sealColor: '#651F35',
    greeting: 'Dear Unique,',
    body: [
      'No grand speech or hidden motive here — just a simple truth: I wanted to do something thoughtful for your birthday that actually felt like you.',
      'Soft, warm, a little romantic, a little playful, and entirely yours. Because sometimes words tucked inside a pretty little corner of the internet say “you matter” far better than a quick text ever could.',
      'Happy birthday, Cinderella. I really hope this made you smile.',
    ],
    signoff: 'With affection, Your Prince Charming',
  },
];

export interface ReasonCard {
  number: string;
  title: string;
  detail: string;
}

export const TEN_REASONS: ReasonCard[] = [
  {
    number: '01',
    title: 'Your Name Actually Fits You',
    detail:
      'There is nothing copy-and-paste about you. You carry an original charm that makes you unmistakably your own person.',
  },
  {
    number: '02',
    title: 'That Effortless Warmth',
    detail:
      'You bring a kindness that feels calm and real — the sort that quietly makes a day better without asking for applause.',
  },
  {
    number: '03',
    title: 'Your Smile Has Timing',
    detail:
      'Whether it is a soft grin or a bright laugh, you have a way of lighting up a photograph and a moment all at once.',
  },
  {
    number: '04',
    title: 'Your Quiet Poise',
    detail:
      'You balance elegance and approachability naturally. Never stiff, never loud — just comfortably graceful.',
  },
  {
    number: '05',
    title: 'The Depth Beneath the Charm',
    detail:
      'Beyond being lovely to look at, you strike me as thoughtful, sincere, and genuinely worth knowing properly.',
  },
  {
    number: '06',
    title: 'Your Playful Side',
    detail:
      'Life gets serious enough on its own. Your lightness and charm make it easy to smile and relax around you.',
  },
  {
    number: '07',
    title: 'Your Gentle Strength',
    detail:
      'You carry yourself with steady confidence — the kind that does not need to prove anything to anyone to be felt.',
  },
  {
    number: '08',
    title: 'How Easy You Are to Appreciate',
    detail:
      'There was nothing hard about writing this page for you. Some people just naturally bring out warm words.',
  },
  {
    number: '09',
    title: 'The Way You Inspire Warm Wishes',
    detail:
      'You are simply the kind of person you genuinely hope good things happen to — loudly, kindly, and often.',
  },
  {
    number: '10',
    title: 'Everything Still Ahead of You',
    detail:
      'I love the thought that your favourite memories, biggest smiles, and loveliest surprises are still on their way to you.',
  },
];

export interface GardenFlower {
  id: string;
  name: string;
  petalColor: string;
  centerColor: string;
  stemHeight: number;
  wish: string;
  type: 'rose' | 'tulip' | 'blossom' | 'camellia';
}

export const GARDEN_FLOWERS: GardenFlower[] = [
  {
    id: 'f1',
    name: 'Morning Rose',
    petalColor: '#A52A45',
    centerColor: '#C7A46A',
    stemHeight: 108,
    type: 'rose',
    wish: 'May happiness find you in unexpected little moments, long before you even think to look for it.',
  },
  {
    id: 'f2',
    name: 'Blush Camellia',
    petalColor: '#E5B0BE',
    centerColor: '#651F35',
    stemHeight: 86,
    type: 'camellia',
    wish: 'May the quiet dreams you hold close begin turning into lovely realities right in front of you.',
  },
  {
    id: 'f3',
    name: 'Ivory Blossom',
    petalColor: '#F3DFC8',
    centerColor: '#C7A46A',
    stemHeight: 120,
    type: 'blossom',
    wish: 'May you never run short of reasons to smile — the calm kind, and the breathless kind too.',
  },
  {
    id: 'f4',
    name: 'Velvet Tulip',
    petalColor: '#651F35',
    centerColor: '#D99AAA',
    stemHeight: 96,
    type: 'tulip',
    wish: 'May good things come to you easily this year, without making you fight twice as hard for them.',
  },
  {
    id: 'f5',
    name: 'Dusty Peony',
    petalColor: '#D99AAA',
    centerColor: '#F8EBDD',
    stemHeight: 112,
    type: 'rose',
    wish: 'May you always cross paths with people who are gentle with your heart and proud of your light.',
  },
  {
    id: 'f6',
    name: 'Champagne Petal',
    petalColor: '#DEC08A',
    centerColor: '#651F35',
    stemHeight: 82,
    type: 'blossom',
    wish: 'May peace follow you into every room you enter and stay with you when the day winds down.',
  },
  {
    id: 'f7',
    name: 'Crimson Bud',
    petalColor: '#8E223B',
    centerColor: '#F6DCE4',
    stemHeight: 104,
    type: 'tulip',
    wish: 'May this new chapter feel warmer, brighter, and kinder to you than every chapter before it.',
  },
  {
    id: 'f8',
    name: 'Dawn Blossom',
    petalColor: '#F0C7D3',
    centerColor: '#9C7A42',
    stemHeight: 92,
    type: 'camellia',
    wish: 'May you keep blossoming at your very own pace — unhurried, confident, and wonderfully you.',
  },
];

export interface LongLetter {
  id: string;
  label: string;
  sender: string;
  title: string;
  dateNote: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export const THREE_LETTERS: LongLetter[] = [
  {
    id: 'prince-charming',
    label: 'Letter One',
    sender: 'From Your Prince Charming',
    title: 'A Proper Birthday Note for You',
    dateNote: 'Written directly to you',
    salutation: 'My dearest Cinderella,',
    paragraphs: [
      'If I were sitting across from you right now, I would probably smile first, hand you something sweet, and wish you the happiest birthday properly.',
      'Since screens are the bridge we have today, I wanted to build you something a little prettier than an ordinary message — a quiet fairytale corner made solely because I genuinely appreciate knowing you.',
      'You have a rare mix of warmth, poise, and charm that makes celebrating you feel effortless. I hope today feels soft and unrushed for you. I hope you feel adored, light-hearted, and completely at ease.',
      'May this new year bring you genuine joy, lovely surprises, calm mornings, and every good thing your heart quietly hopes for. Thank you for being such a delight in my little corner of the world.',
    ],
    closing: 'With warmth and affection,',
    signature: 'Your Prince Charming',
  },
  {
    id: 'for-a-smile',
    label: 'Letter Two',
    sender: 'A Little Letter for a Smile',
    title: 'Officially Too Charming for Your Own Good',
    dateNote: 'Strictly light-hearted',
    salutation: 'Dear Birthday Girl,',
    paragraphs: [
      'First of all, let us pause and appreciate how committed I am to calling you Cinderella. No pumpkins were harmed in the making of this website, and I promise not to ask you to run down any palace staircases.',
      'Second of all, if you are reading this with a tiny smile on your face, then congratulations — my entire mission is officially accomplished. (And if you rolled your eyes fondly before smiling, that still counts.)',
      'On a serious note, though, you really are lovely company. Thank you for the easy charm you carry and for being someone worth teasing gently on your birthday.',
      'Now go eat something delicious, enjoy every compliment heading your way today, and do not pretend you are not enjoying being celebrated.',
    ],
    closing: 'With a playful bow,',
    signature: 'Your Prince Charming',
  },
  {
    id: 'future-cinderella',
    label: 'Letter Three',
    sender: 'To the Cinderella Who Reads This Again',
    title: 'For Whenever You Revisit This Page',
    dateNote: 'A note across time',
    salutation: 'Dear future Unique,',
    paragraphs: [
      'I do not know what kind of day you will be having if you ever stumble back onto this little page months or even a year from now.',
      'Maybe life will be wonderfully loud with good news. Or maybe it will just be a quiet afternoon where you could use a gentle reminder of how cherished you are.',
      'Either way, take a breath and smile at how far you have walked since this birthday. Be kind to yourself for the things still unfolding, and proud of yourself for every step you have already taken.',
      'My wish for you then is the very same as it is right now: that life treats your heart gently, keeps giving you reasons to laugh, and never lets you forget that you deserve lovely things.',
    ],
    closing: 'Always wishing you the very best,',
    signature: 'Your Prince Charming',
  },
];

export const TIME_CAPSULE_TEXT = `A LITTLE SOMETHING FOR ANOTHER DAY
For Unique Okewoye — My Cinderella
From Your Prince Charming

Dearest Unique,

Keep this letter tucked away for an ordinary day — the kind where everything feels a bit busy, a bit quiet, or you simply want a gentle nudge to smile.

Pause for a second and take one slow breath.

Remember this: you are genuinely appreciated. Not only when there is a birthday to celebrate, but on ordinary days too. Your warmth, your smile, and simply who you are make you someone truly lovely to know.

Whenever you want a reminder that good things belong in your story, open this little note back up. I hope it still feels just as warm the second time around.

Keep smiling, keep shining, and never forget that you deserve lovely things.

With affection,
Your Prince Charming
`;
