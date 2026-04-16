export type DiceValue = 1 | 2 | 3 | 4 | 5 | 6

export const MIN_DICE_COUNT = 1
export const MAX_DICE_COUNT = 10
export const DEFAULT_DICE_COUNT = 5

export function clampDiceCount(count: number): number {
  if (Number.isNaN(count)) {
    return DEFAULT_DICE_COUNT
  }

  return Math.min(MAX_DICE_COUNT, Math.max(MIN_DICE_COUNT, Math.floor(count)))
}

export function rollDie(): DiceValue {
  return (Math.floor(Math.random() * 6) + 1) as DiceValue
}

export function rollDice(count: number): DiceValue[] {
  const safeCount = clampDiceCount(count)

  return Array.from({ length: safeCount }, () => rollDie())
}

export function sumDice(values: DiceValue[]): number {
  return values.reduce((total, value) => total + value, 0)
}
