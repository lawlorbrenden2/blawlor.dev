export type CounterAction = 'increment' | 'decrement' | 'reset'

export const initialCount = 0

export function transitionCount(count: number, action: CounterAction): number {
  switch (action) {
    case 'increment':
      return count + 1
    case 'decrement':
      return count - 1
    case 'reset':
      return initialCount
  }
}