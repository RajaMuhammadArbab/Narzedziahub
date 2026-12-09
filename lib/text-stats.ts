export interface TextStats {
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  readingTimeMinutes: number;
  readingTimeSeconds: number;
  speakingTimeMinutes: number;
}

const WORDS_PER_MINUTE_READING = 200;
const WORDS_PER_MINUTE_SPEAKING = 130;

/**
 * Oblicza podstawowe statystyki tekstu: znaki, słowa, zdania, akapity oraz czas czytania.
 */
export function analyzeText(text: string): TextStats {
  const charactersWithSpaces = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, '').length;

  const trimmed = text.trim();
  if (!trimmed) {
    return {
      charactersWithSpaces: 0,
      charactersWithoutSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      readingTimeMinutes: 0,
      readingTimeSeconds: 0,
      speakingTimeMinutes: 0,
    };
  }

  const wordsList = trimmed.split(/\s+/).filter(Boolean);
  const words = wordsList.length;

  // Liczenie zdań po znakach końca zdania (. ! ? …) lub pojedynczego bloku tekstu bez kropki
  const sentenceMatches = trimmed.match(/[^.!?…]+[.!?…]+/g);
  const trailingText = trimmed.replace(/[^.!?…]+[.!?…]+/g, '').trim();
  const sentences = (sentenceMatches ? sentenceMatches.length : 0) + (trailingText ? 1 : 0);

  const paragraphs = trimmed
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  const totalReadingSeconds = Math.max(1, Math.round((words / WORDS_PER_MINUTE_READING) * 60));
  const readingTimeMinutes = Math.floor(totalReadingSeconds / 60);
  const readingTimeSeconds = totalReadingSeconds % 60;
  const speakingTimeMinutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE_SPEAKING));

  return {
    charactersWithSpaces,
    charactersWithoutSpaces,
    words,
    sentences,
    paragraphs,
    readingTimeMinutes,
    readingTimeSeconds,
    speakingTimeMinutes,
  };
}
