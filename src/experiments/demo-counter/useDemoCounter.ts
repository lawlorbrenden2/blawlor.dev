import { useReducer } from 'react'
import { initialCount, transitionCount } from './engine'

export function useDemoCounter() {
  const [count, dispatch] = useReducer(transitionCount, initialCount)
  return {
    count,
    onIncrement: () => dispatch('increment'),
    onDecrement: () => dispatch('decrement'),
    onReset: () => dispatch('reset'),
  }
}