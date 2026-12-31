import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { DoodleCanvasEngine, DoodleTool } from '../lib/doodleCanvas'

interface DoodleCanvasProps {
  engine: DoodleCanvasEngine
  tool: DoodleTool
}

export function DoodleCanvas({ engine, tool }: DoodleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef<number | null>(null)

  useEffect(() => {
    const element = canvasRef.current
    const drawingContext = element?.getContext('2d')
    if (!element || !drawingContext) return
    const canvas = element
    const context = drawingContext
    let frame: number | null = null
    let resolutionQuery: MediaQueryList | null = null

    function scheduleRender() {
      if (frame !== null) return
      frame = window.requestAnimationFrame(() => {
        frame = null
        const color = getComputedStyle(document.documentElement).getPropertyValue('--page-doodle').trim()
        engine.render(context, color)
      })
    }

    function resize() {
      engine.resize(canvas, window.innerWidth, window.innerHeight, window.devicePixelRatio)
      scheduleRender()
      resolutionQuery?.removeEventListener('change', resize)
      resolutionQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      resolutionQuery.addEventListener('change', resize)
    }

    const unsubscribe = engine.subscribe(scheduleRender)
    const observer = new MutationObserver(scheduleRender)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    window.addEventListener('resize', resize)
    resize()

    return () => {
      unsubscribe()
      observer.disconnect()
      window.removeEventListener('resize', resize)
      resolutionQuery?.removeEventListener('change', resize)
      if (frame !== null) window.cancelAnimationFrame(frame)
      pointerRef.current = null
      engine.endStroke()
    }
  }, [engine])

  function pointFor(event: { clientX: number; clientY: number }, canvas: HTMLCanvasElement) {
    const bounds = canvas.getBoundingClientRect()
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
  }

  function beginStroke(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || event.button !== 0 || pointerRef.current !== null) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointerRef.current = event.pointerId
    engine.beginStroke(pointFor(event, event.currentTarget))
  }

  function moveStroke(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (pointerRef.current !== event.pointerId) return
    const samples = event.nativeEvent.getCoalescedEvents?.() ?? []
    for (const sample of samples) engine.appendPoint(pointFor(sample, event.currentTarget))
    engine.appendPoint(pointFor(event, event.currentTarget))
  }

  function endStroke(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (pointerRef.current !== event.pointerId) return
    if (event.type === 'pointerup') engine.appendPoint(pointFor(event, event.currentTarget))
    pointerRef.current = null
    engine.endStroke()
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-auto fixed inset-0 z-0 touch-none ${tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'}`}
      onPointerDown={beginStroke}
      onPointerMove={moveStroke}
      onPointerUp={endStroke}
      onPointerCancel={endStroke}
      onLostPointerCapture={endStroke}
    />
  )
}