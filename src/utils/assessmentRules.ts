import type { UnitProgress } from '../types';

export const MAX_ASSESSMENT_ATTEMPTS = 2;
export const ASSESSMENT_RETRY_DELAY_MS = 24 * 60 * 60 * 1000;
export const ASSESSMENT_PASSING_SCORE = 7.5;
export const ASSESSMENT_COOLDOWN_SCORE = 4;

export interface AssessmentAvailability {
  attemptsCount: number;
  normalizedScore: number;
  isApproved: boolean;
  isFinalized: boolean;
  cooldownUntil: number | null;
  cooldownRemainingMs: number;
  isCoolingDown: boolean;
  canStart: boolean;
}

export const getAssessmentAvailability = (
  progress: UnitProgress,
  totalQuestions: number,
  now = Date.now()
): AssessmentAvailability => {
  const attemptsCount = Math.max(0, progress.avaliacaoAttempts || 0);
  const normalizedScore = totalQuestions > 0
    ? (progress.avaliacaoScore / totalQuestions) * 10
    : 0;
  const isApproved = progress.avaliacaoCompleted && normalizedScore >= ASSESSMENT_PASSING_SCORE;
  const isFinalized = attemptsCount >= MAX_ASSESSMENT_ATTEMPTS;
  const lastAttemptTime = progress.avaliacaoLastAttempt
    ? Date.parse(progress.avaliacaoLastAttempt)
    : Number.NaN;
  const cooldownUntil = attemptsCount === 1
    && progress.avaliacaoCompleted
    && normalizedScore <= ASSESSMENT_COOLDOWN_SCORE
    && Number.isFinite(lastAttemptTime)
    ? lastAttemptTime + ASSESSMENT_RETRY_DELAY_MS
    : null;
  const cooldownRemainingMs = cooldownUntil === null
    ? 0
    : Math.max(0, cooldownUntil - now);
  const isCoolingDown = cooldownRemainingMs > 0;

  return {
    attemptsCount,
    normalizedScore,
    isApproved,
    isFinalized,
    cooldownUntil,
    cooldownRemainingMs,
    isCoolingDown,
    canStart: !isApproved && !isFinalized && !isCoolingDown
  };
};
