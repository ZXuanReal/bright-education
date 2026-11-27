export type PracticeCategory = 'Vocabulary' | 'Grammar' | 'Reading' | 'Phonics';
export type PracticeDifficulty = 'Beginner' | 'Explorer' | 'Champion';

export type PracticeQuestion = {
  id: string;
  prompt: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type PracticeModule = {
  id: string;
  title: string;
  category: PracticeCategory;
  difficulty: PracticeDifficulty;
  estimatedMinutes: number;
  rewardStars: number;
  rewardXp: number;
  description: string;
  questions: PracticeQuestion[];
};

export type PracticeAnswerRecord = {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
};

export type PracticeAttempt = {
  attemptId: string;
  moduleId: string;
  moduleTitle: string;
  category: PracticeCategory;
  difficulty: PracticeDifficulty;
  completedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  starsEarned: number;
  xpEarned: number;
  answers: PracticeAnswerRecord[];
};

export const PRACTICE_MODULES: PracticeModule[] = [
  {
    id: 'vocab-animals-adventure',
    title: 'Animal Kingdom Explorer',
    category: 'Vocabulary',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    rewardStars: 3,
    rewardXp: 60,
    description: 'Discover friendly animals and match their names and habitats.',
    questions: [
      {
        id: 'va-1',
        prompt: 'Which animal has a very long trunk and big ears?',
        hint: 'It is the largest land animal!',
        options: ['Elephant', 'Penguin', 'Kangaroo', 'Dolphin'],
        correctIndex: 0,
        explanation: 'An elephant uses its long trunk to drink water and pick up food.',
      },
      {
        id: 'va-2',
        prompt: 'A baby cat is called a ______.',
        hint: 'Think of a tiny, fluffy pet that says "meow"!',
        options: ['Puppy', 'Kitten', 'Duckling', 'Calf'],
        correctIndex: 1,
        explanation: 'A baby cat is a kitten, while a baby dog is a puppy.',
      },
      {
        id: 'va-3',
        prompt: 'Which bird can swim fast in icy water but cannot fly in the sky?',
        hint: 'It wears a black-and-white tuxedo look!',
        options: ['Eagle', 'Parrot', 'Penguin', 'Owl'],
        correctIndex: 2,
        explanation: 'Penguins use their flippers like wings underwater to swim!',
      },
      {
        id: 'va-4',
        prompt: 'Choose the animal that hops and carries its baby in a pouch.',
        hint: 'It lives in Australia!',
        options: ['Giraffe', 'Kangaroo', 'Turtle', 'Rabbit'],
        correctIndex: 1,
        explanation: 'A kangaroo has strong back legs for hopping and a warm pouch for its joey.',
      },
    ],
  },
  {
    id: 'grammar-present-fun',
    title: 'Everyday Action Verbs',
    category: 'Grammar',
    difficulty: 'Beginner',
    estimatedMinutes: 4,
    rewardStars: 3,
    rewardXp: 70,
    description: 'Practice "am / is / are" and simple present sentences with daily routines.',
    questions: [
      {
        id: 'gp-1',
        prompt: 'Brighty the Owl ______ happy to see you today!',
        hint: 'Use the singular verb for "Brighty".',
        options: ['am', 'is', 'are', 'were'],
        correctIndex: 1,
        explanation: '"Brighty" is singular (he/she/it), so we use "is".',
      },
      {
        id: 'gp-2',
        prompt: 'My friends and I ______ English stories every morning.',
        hint: '"My friends and I" means "We".',
        options: ['reads', 'reading', 'read', 'is read'],
        correctIndex: 2,
        explanation: 'With "we", "they", "I", or "you", we use the base verb "read".',
      },
      {
        id: 'gp-3',
        prompt: 'She ______ her backpack before going to school.',
        hint: 'Remember to add -s for "he / she / it"!',
        options: ['pack', 'packs', 'packing', 'are pack'],
        correctIndex: 1,
        explanation: 'In the simple present tense, verbs after "she" add -s: "packs".',
      },
      {
        id: 'gp-4',
        prompt: '______ you ready for the vocabulary challenge?',
        hint: 'Which word goes with "you"?',
        options: ['Is', 'Am', 'Are', 'Does'],
        correctIndex: 2,
        explanation: 'We always pair "you" with "are": "Are you ready?"',
      },
    ],
  },
  {
    id: 'phonics-magic-sounds',
    title: 'Magic Sounds & Rhymes',
    category: 'Phonics',
    difficulty: 'Explorer',
    estimatedMinutes: 4,
    rewardStars: 4,
    rewardXp: 85,
    description: 'Spot rhyming words and tricky silent letters in fun English words.',
    questions: [
      {
        id: 'pm-1',
        prompt: 'Which word rhymes with "STAR"?',
        hint: 'Listen to the "-ar" sound at the end!',
        options: ['Car', 'Tree', 'Book', 'Moon'],
        correctIndex: 0,
        explanation: '"Star" and "Car" both end with the /ɑːr/ sound.',
      },
      {
        id: 'pm-2',
        prompt: 'Which word starts with the same "sh" sound as "SHINE"?',
        hint: 'Look for "sh" at the beginning.',
        options: ['Sun', 'Shell', 'Chair', 'Smile'],
        correctIndex: 1,
        explanation: '"Shell" starts with "sh", just like "shine" and "ship".',
      },
      {
        id: 'pm-3',
        prompt: 'Which word rhymes with "BRIGHT"?',
        hint: 'Think of what happens when the sun goes down!',
        options: ['Day', 'Light', 'Cloud', 'Blue'],
        correctIndex: 1,
        explanation: '"Bright" and "Light" share the same "-ight" ending sound.',
      },
      {
        id: 'pm-4',
        prompt: 'In the word "KNIGHT", which first letter is silent?',
        hint: 'Say "knight" out loud — it sounds like "night"!',
        options: ['K', 'N', 'I', 'T'],
        correctIndex: 0,
        explanation: 'The "K" in "kn-" words like "knight" and "know" is silent.',
      },
    ],
  },
  {
    id: 'reading-sunny-picnic',
    title: 'The Sunny Park Picnic',
    category: 'Reading',
    difficulty: 'Explorer',
    estimatedMinutes: 5,
    rewardStars: 4,
    rewardXp: 90,
    description: 'Read short mini-stories and find key details about the characters.',
    questions: [
      {
        id: 'rs-1',
        prompt: 'Story: "Mia packed three red apples and two cheese sandwiches in her yellow basket." What color was Mia\'s basket?',
        hint: 'Check the last part of the sentence!',
        options: ['Red', 'Yellow', 'Green', 'Blue'],
        correctIndex: 1,
        explanation: 'The story says Mia packed her food in her "yellow basket".',
      },
      {
        id: 'rs-2',
        prompt: 'Story: "Leo forgot his kite, so Mia shared hers and they watched it soar above the oak tree." Why did Leo smile?',
        hint: 'Mia did something kind for Leo.',
        options: [
          'He found a lost puppy',
          'Mia shared her kite with him',
          'It started to rain',
          'They went home early',
        ],
        correctIndex: 1,
        explanation: 'Mia shared her kite with Leo so they could fly it together.',
      },
      {
        id: 'rs-3',
        prompt: 'Story: "Before leaving the park, both friends picked up every wrapper and put it in the recycling bin." What is the best lesson?',
        hint: 'Think about taking care of nature!',
        options: [
          'Always bring extra toys',
          'Keep parks clean after a picnic',
          'Never climb tall trees',
          'Eat lunch very fast',
        ],
        correctIndex: 1,
        explanation: 'Picking up wrappers shows responsibility and keeps the park clean.',
      },
    ],
  },
  {
    id: 'grammar-champion-time',
    title: 'Time Travelers: Past & Future',
    category: 'Grammar',
    difficulty: 'Champion',
    estimatedMinutes: 5,
    rewardStars: 5,
    rewardXp: 110,
    description: 'Master yesterday (past) and tomorrow (future) sentences like a Champion!',
    questions: [
      {
        id: 'gc-1',
        prompt: 'Yesterday, our class ______ a science museum.',
        hint: '"Yesterday" means it already happened!',
        options: ['visit', 'visits', 'visited', 'will visit'],
        correctIndex: 2,
        explanation: 'For regular verbs in the past tense, we add -ed: "visited".',
      },
      {
        id: 'gc-2',
        prompt: 'Tomorrow morning, we ______ a new English song together.',
        hint: '"Tomorrow" points to the future!',
        options: ['sang', 'will sing', 'singing', 'are sang'],
        correctIndex: 1,
        explanation: 'We use "will + base verb" ("will sing") for future plans.',
      },
      {
        id: 'gc-3',
        prompt: 'Last weekend, Tom ______ a colorful picture of a rocket.',
        hint: '"Draw" is an irregular verb in the past tense!',
        options: ['drawed', 'draws', 'drew', 'will draw'],
        correctIndex: 2,
        explanation: 'The past tense of "draw" is "drew".',
      },
      {
        id: 'gc-4',
        prompt: 'Which sentence is completely correct?',
        hint: 'Watch the time word and verb together!',
        options: [
          'Yesterday she goes to the library.',
          'Tomorrow he will ride his bicycle.',
          'Last night we will watch a movie.',
          'Every day they went to school.',
        ],
        correctIndex: 1,
        explanation: '"Tomorrow" matches the future tense "will ride"!',
      },
    ],
  },
];

function storageKey(userId?: number) {
  return `bright_practice_history_${userId ?? 'guest'}`;
}

export function loadPracticeHistory(userId?: number): PracticeAttempt[] {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePracticeAttempt(userId: number | undefined, attempt: PracticeAttempt): PracticeAttempt[] {
  const current = loadPracticeHistory(userId);
  const next = [attempt, ...current].slice(0, 100);
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function computePracticeSummary(attempts: PracticeAttempt[]) {
  const totalCompleted = attempts.length;
  const totalXp = attempts.reduce((sum, item) => sum + item.xpEarned, 0);
  const totalStars = attempts.reduce((sum, item) => sum + item.starsEarned, 0);
  const totalCorrect = attempts.reduce((sum, item) => sum + item.correctCount, 0);
  const totalQuestions = attempts.reduce((sum, item) => sum + item.totalQuestions, 0);
  const totalSeconds = attempts.reduce((sum, item) => sum + item.durationSeconds, 0);
  const avgScore =
    totalCompleted > 0
      ? Math.round(attempts.reduce((sum, item) => sum + item.scorePercent, 0) / totalCompleted)
      : 0;

  // Unique days active (YYYY-MM-DD)
  const uniqueDays = new Set(attempts.map((item) => item.completedAt.slice(0, 10)));
  const todayKey = new Date().toISOString().slice(0, 10);
  const completedToday = attempts.filter((item) => item.completedAt.startsWith(todayKey)).length;

  // Level calculation: 100 XP per level
  const level = Math.floor(totalXp / 100) + 1;
  const xpIntoLevel = totalXp % 100;

  return {
    totalCompleted,
    totalXp,
    totalStars,
    totalCorrect,
    totalQuestions,
    totalSeconds,
    avgScore,
    activeDays: uniqueDays.size,
    completedToday,
    level,
    xpIntoLevel,
  };
}
