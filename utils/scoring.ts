
import type { PerformanceScore } from '../types';

/**
 * Calculates the AI Score based on weighted performance indicators.
 * @param scores - An object containing performance scores.
 * @returns The calculated AI score.
 */
export const calculateAiScore = (scores: PerformanceScore): number => {
  const { kinerja, kompetensi, perilaku, pelatihan } = scores;
  const score = (0.4 * kinerja) + (0.3 * kompetensi) + (0.2 * perilaku) + (0.1 * pelatihan);
  return Math.round(score);
};

/**
 * Provides a textual interpretation of a given score.
 * @param score - The numerical score.
 * @returns A string representing the performance level.
 */
export const getScoreInterpretation = (score: number): string => {
  if (score >= 80) return 'Sangat Baik';
  if (score >= 60) return 'Baik';
  if (score >= 40) return 'Cukup';
  return 'Perlu Pembinaan';
};

/**
 * Returns a Tailwind CSS color class based on the score interpretation.
 * @param score - The numerical score.
 * @returns A string containing Tailwind CSS classes for text color.
 */
export const getScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-blue-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-red-600';
};
