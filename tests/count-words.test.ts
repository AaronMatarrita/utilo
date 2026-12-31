import { describe, expect, it } from "vitest";
import {
  countWords,
  formatReadingTime,
} from "../src/features/text/word-counter/count-words";

describe("Word counter statistics", () => {
  it("returns zero for empty text and counts whitespace as characters", () => {
    expect(countWords("")).toEqual({
      words: 0,
      characters: 0,
      charactersWithoutSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingSeconds: 0,
    });
    expect(countWords(" \t\n")).toEqual({
      words: 0,
      characters: 3,
      charactersWithoutSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingSeconds: 0,
    });
  });

  it("counts words, both character metrics, sentences and paragraphs", () => {
    expect(countWords("Hello world!\n\nGood day.")).toEqual({
      words: 4,
      characters: 23,
      charactersWithoutSpaces: 19,
      sentences: 2,
      paragraphs: 2,
      readingSeconds: 2,
    });
  });

  it("handles Unicode letters, contractions and grapheme clusters", () => {
    expect(countWords("Café isn’t far. 你好！")).toMatchObject({
      words: 4,
      sentences: 2,
    });
    expect(countWords("e\u0301 👩‍💻")).toMatchObject({
      characters: 3,
      charactersWithoutSpaces: 2,
      words: 1,
    });
    expect(countWords("¿Cómo estás? ¡Bien!")).toMatchObject({
      words: 3,
      sentences: 2,
    });
  });

  it("handles line wrapping, Windows line breaks and empty paragraph separators", () => {
    expect(
      countWords(
        "First line\r\nwrapped line\r\n \t\r\nSecond paragraph\r\n\r\n\r\nThird",
      ).paragraphs,
    ).toBe(3);
    expect(countWords("First\u2029Second").paragraphs).toBe(2);
    expect(countWords("First\nwrapped").paragraphs).toBe(1);
  });

  it("counts unfinished sentences without counting punctuation-only fragments", () => {
    expect(countWords("Hello! How are you? Fine").sentences).toBe(3);
    expect(countWords("... !!! ?").sentences).toBe(0);
    expect(countWords("... !!! ?").words).toBe(0);
  });

  it("estimates reading time at 200 words per minute", () => {
    expect(countWords("word").readingSeconds).toBe(1);
    expect(countWords("word ".repeat(200)).readingSeconds).toBe(60);
    expect(countWords("word ".repeat(201)).readingSeconds).toBe(61);
    expect(formatReadingTime(0)).toBe("0 sec");
    expect(formatReadingTime(60)).toBe("1 min");
    expect(formatReadingTime(61)).toBe("1 min 1 sec");
  });
});
