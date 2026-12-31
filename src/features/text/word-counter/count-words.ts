export const READING_WORDS_PER_MINUTE = 200;

export type TextStatistics = {
  words: number;
  characters: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  readingSeconds: number;
};

const supportsSegmentation = typeof Intl.Segmenter === "function";
const wordSegmenter = supportsSegmentation
  ? new Intl.Segmenter("en", { granularity: "word" })
  : undefined;
const characterSegmenter = supportsSegmentation
  ? new Intl.Segmenter("en", { granularity: "grapheme" })
  : undefined;
const sentenceSegmenter = supportsSegmentation
  ? new Intl.Segmenter("en", { granularity: "sentence" })
  : undefined;

export function countWords(text: string): TextStatistics {
  let words = 0;
  let characters = 0;
  let charactersWithoutSpaces = 0;
  let sentences = 0;

  if (wordSegmenter) {
    for (const { isWordLike } of wordSegmenter.segment(text)) {
      if (isWordLike) words++;
    }
  } else {
    words =
      text.match(
        /[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:['’][\p{L}\p{N}][\p{L}\p{N}\p{M}]*)*/gu,
      )?.length ?? 0;
  }

  if (characterSegmenter) {
    for (const { segment } of characterSegmenter.segment(text)) {
      characters++;
      if (/\S/u.test(segment)) charactersWithoutSpaces++;
    }
  } else {
    for (const character of text) {
      characters++;
      if (/\S/u.test(character)) charactersWithoutSpaces++;
    }
  }

  if (sentenceSegmenter) {
    for (const { segment } of sentenceSegmenter.segment(text)) {
      if (/[\p{L}\p{N}]/u.test(segment)) sentences++;
    }
  } else {
    sentences = text
      .split(/[.!?。！？…]+/u)
      .filter((segment) => /[\p{L}\p{N}]/u.test(segment)).length;
  }

  // Blank lines separate paragraphs; a single line break can wrap a paragraph.
  const paragraphs = text
    .replace(/\r\n?/g, "\n")
    .split(/\n[^\S\n]*\n|\u2029/u)
    .filter((paragraph) => paragraph.trim().length > 0).length;

  return {
    words,
    characters,
    charactersWithoutSpaces,
    sentences,
    paragraphs,
    readingSeconds: Math.ceil((words * 60) / READING_WORDS_PER_MINUTE),
  };
}

export function formatReadingTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  if (minutes === 0) return `${remainder} sec`;
  return remainder === 0 ? `${minutes} min` : `${minutes} min ${remainder} sec`;
}
