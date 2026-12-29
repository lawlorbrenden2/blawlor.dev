import { DemoCounterView } from './DemoCounterView'
import { useDemoCounter } from './useDemoCounter'

export default function DemoCounter() {
  const counter = useDemoCounter()
  return <DemoCounterView {...counter} />
}