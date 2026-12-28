export type AppStage = 'arrival' | 'game' | 'unlocking' | 'experience';

export interface CinderellaProgress {
  stage: AppStage;
  currentChapter: number; // 0..5
  completedChapters: number[];
  collectedEvidence: string[];
  unlocked: boolean;
}

export const STORAGE_KEY = 'cinderella_files_progress_v1';

export const DEFAULT_PROGRESS: CinderellaProgress = {
  stage: 'arrival',
  currentChapter: 0,
  completedChapters: [],
  collectedEvidence: [],
  unlocked: false,
};

export function loadProgress(): CinderellaProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<CinderellaProgress>;
    if (parsed.unlocked) {
      return {
        stage: 'experience',
        currentChapter: 5,
        completedChapters: [0, 1, 2, 3, 4, 5],
        collectedEvidence: Array.isArray(parsed.collectedEvidence)
          ? parsed.collectedEvidence
          : CHAPTER_META.map((c) => c.evidenceLabel),
        unlocked: true,
      };
    }
    const validStage: AppStage =
      parsed.stage === 'arrival' ||
      parsed.stage === 'game' ||
      parsed.stage === 'unlocking' ||
      parsed.stage === 'experience'
        ? parsed.stage
        : 'arrival';
    return {
      stage: validStage === 'experience' ? 'unlocking' : validStage,
      currentChapter:
        typeof parsed.currentChapter === 'number'
          ? Math.max(0, Math.min(5, parsed.currentChapter))
          : 0,
      completedChapters: Array.isArray(parsed.completedChapters)
        ? parsed.completedChapters
        : [],
      collectedEvidence: Array.isArray(parsed.collectedEvidence)
        ? parsed.collectedEvidence
        : [],
      unlocked: false,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: CinderellaProgress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / private mode issues
  }
}

export interface ChapterMeta {
  index: number;
  numeral: string;
  title: string;
  shortLabel: string;
  evidenceLabel: string;
  hint: string;
  successNote: string;
}

export const CHAPTER_META: ChapterMeta[] = [
  {
    index: 0,
    numeral: 'I',
    title: 'The Mysterious Letter',
    shortLabel: 'Letter',
    evidenceLabel: 'BOOK',
    hint: 'Think of something you curl up with on a quiet afternoon — pages folded together holding whole worlds inside.',
    successNote: 'Look at you, already cracking the very first page. Keep going, detective.',
  },
  {
    index: 1,
    numeral: 'II',
    title: 'The Clock',
    shortLabel: 'Clock',
    evidenceLabel: 'Hour 3',
    hint: 'Look closely at where the gleaming gold hour hand is resting on the clock face — just a quarter turn past twelve.',
    successNote: 'Three o’clock sharp. Even the enchanted clock agrees you are right on time.',
  },
  {
    index: 2,
    numeral: 'III',
    title: 'The Three Roses',
    shortLabel: 'Roses',
    evidenceLabel: 'Letter G',
    hint: 'Grace, Gold, and Good things all begin with the very same letter tucked beneath the middle rose.',
    successNote: 'A delicate choice — and the right one. Gold seems to follow you today.',
  },
  {
    index: 3,
    numeral: 'IV',
    title: 'The Missing Word',
    shortLabel: 'Word',
    evidenceLabel: 'V · ENVELOPE',
    hint: 'Read the full word out loud: E – N – _ – E – L – O – P – E. Which single letter seals it together?',
    successNote: 'ENVELOPE, complete at last — which brings us straight to what is waiting inside.',
  },
  {
    index: 4,
    numeral: 'V',
    title: 'The Right Envelope',
    shortLabel: 'Envelope',
    evidenceLabel: 'Gold Envelope',
    hint: 'Think of the warm precious colour that has threaded through every single discovery so far.',
    successNote: 'The Gold Envelope opens smoothly in your hands — and inside sits the final clue to the chest.',
  },
  {
    index: 5,
    numeral: 'VI',
    title: 'The Final Secret',
    shortLabel: 'Chest',
    evidenceLabel: 'Golden Key',
    hint: 'Simply take hold of the golden key beneath the chest and slide it right into the lock.',
    successNote: 'You found it, Cinderella. Every clue led straight to this moment.',
  },
];
