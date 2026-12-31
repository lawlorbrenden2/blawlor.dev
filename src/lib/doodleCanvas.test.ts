import { describe, expect, it, vi } from 'vitest'
import { DoodleCanvasEngine } from './doodleCanvas'

function createSurface() {
  const operations: string[] = []
  const context = {
    canvas: { width: 0, height: 0 },
    globalCompositeOperation: 'source-over',
    lineWidth: 0,
    save: vi.fn(),
    restore: vi.fn(),
    resetTransform: vi.fn(),
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    quadraticCurveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(() => operations.push(context.globalCompositeOperation)),
    stroke: vi.fn(() => operations.push(context.globalCompositeOperation)),
  }
  const canvas = {
    width: 0,
    height: 0,
    style: { width: '', height: '' },
    getContext: vi.fn(() => context),
  }
  return {
    context,
    canvas,
    operations,
    render(engine: DoodleCanvasEngine, color = '#626275') {
      engine.render(context as unknown as CanvasRenderingContext2D, color)
    },
    resize(engine: DoodleCanvasEngine, width: number, height: number, ratio: number) {
      engine.resize(canvas as unknown as HTMLCanvasElement, width, height, ratio)
    },
  }
}

describe('doodle canvas engine', () => {
  it('starts with a pencil and switches tools without modifying existing strokes', () => {
    const engine = new DoodleCanvasEngine()
    expect(engine.getTool()).toBe('pencil')
    expect(engine.getStrokes()).toEqual([])
    engine.beginStroke({ x: 1, y: 2 })
    engine.setTool('eraser')
    engine.appendPoint({ x: 3, y: 4 })
    expect(engine.getTool()).toBe('eraser')
    engine.beginStroke({ x: 5, y: 6 })
    engine.setTool('pencil')
    expect(engine.getStrokes()).toEqual([
      { tool: 'pencil', points: [{ x: 1, y: 2 }] },
      { tool: 'eraser', points: [{ x: 5, y: 6 }] },
    ])
  })

  it('records paths, ignores duplicate points, and stops appending after a stroke ends', () => {
    const engine = new DoodleCanvasEngine()
    engine.appendPoint({ x: 0, y: 0 })
    engine.beginStroke({ x: 1, y: 2 })
    engine.appendPoint({ x: 1, y: 2 })
    engine.appendPoint({ x: 3, y: 4 })
    engine.endStroke()
    engine.appendPoint({ x: 5, y: 6 })
    expect(engine.getStrokes()).toEqual([
      { tool: 'pencil', points: [{ x: 1, y: 2 }, { x: 3, y: 4 }] },
    ])
  })

  it('copies supplied coordinates and returns independent snapshots', () => {
    const engine = new DoodleCanvasEngine()
    const point = { x: 1, y: 2 }
    engine.beginStroke(point)
    const snapshot = engine.getStrokes()
    point.x = 99
    engine.appendPoint({ x: 3, y: 4 })
    expect(snapshot[0].points).toEqual([{ x: 1, y: 2 }])
    expect(engine.getStrokes()[0].points[0].x).toBe(1)
  })

  it('clears all paths and the active stroke while preserving the selected tool', () => {
    const engine = new DoodleCanvasEngine()
    engine.setTool('eraser')
    engine.beginStroke({ x: 1, y: 2 })
    engine.clear()
    engine.appendPoint({ x: 3, y: 4 })
    expect(engine.getStrokes()).toEqual([])
    expect(engine.getTool()).toBe('eraser')
    engine.clear()
    engine.beginStroke({ x: 5, y: 6 })
    expect(engine.getStrokes()).toHaveLength(1)
  })

  it('notifies subscribers and allows cleanup', () => {
    const engine = new DoodleCanvasEngine()
    const listener = vi.fn()
    const unsubscribe = engine.subscribe(listener)
    engine.beginStroke({ x: 1, y: 2 })
    engine.appendPoint({ x: 3, y: 4 })
    engine.setTool('eraser')
    engine.clear()
    expect(listener).toHaveBeenCalledTimes(4)
    unsubscribe()
    engine.clear()
    expect(listener).toHaveBeenCalledTimes(4)
  })

  it('resizes the backing store for DPR without scaling or losing stored paths', () => {
    const engine = new DoodleCanvasEngine()
    const surface = createSurface()
    engine.beginStroke({ x: 50, y: 60 })
    const before = engine.getStrokes()
    surface.resize(engine, 320, 240, 2)
    expect(surface.canvas.width).toBe(640)
    expect(surface.canvas.height).toBe(480)
    expect(surface.canvas.style).toEqual({ width: '320px', height: '240px' })
    expect(surface.context.setTransform).toHaveBeenLastCalledWith(2, 0, 0, 2, 0, 0)
    surface.resize(engine, 160, 120, 1.5)
    surface.render(engine)
    expect(engine.getStrokes()).toEqual(before)
    expect(surface.context.arc).toHaveBeenCalledWith(50, 60, 1, 0, Math.PI * 2)
    surface.resize(engine, 160, 120, Number.NaN)
    expect(surface.context.setTransform).toHaveBeenLastCalledWith(1, 0, 0, 1, 0, 0)
  })

  it('replays smoothed pencil and transparent eraser paths in their original order', () => {
    const engine = new DoodleCanvasEngine()
    const surface = createSurface()
    engine.beginStroke({ x: 0, y: 0 })
    engine.appendPoint({ x: 10, y: 20 })
    engine.appendPoint({ x: 20, y: 0 })
    engine.setTool('eraser')
    engine.beginStroke({ x: 5, y: 5 })
    engine.setTool('pencil')
    engine.beginStroke({ x: 30, y: 30 })
    surface.render(engine)
    expect(surface.operations).toEqual(['source-over', 'destination-out', 'source-over'])
    expect(surface.context.quadraticCurveTo).toHaveBeenCalledWith(10, 20, 15, 10)
    expect(surface.context.lineTo).toHaveBeenCalledWith(20, 0)
    expect(surface.context.arc).toHaveBeenCalledWith(5, 5, 12, 0, Math.PI * 2)
    surface.render(engine, '#A6A6B8')
    expect(surface.context).toHaveProperty('strokeStyle', '#A6A6B8')
    expect(surface.operations.slice(3)).toEqual(surface.operations.slice(0, 3))
    engine.clear()
    surface.context.stroke.mockClear()
    surface.context.fill.mockClear()
    surface.render(engine)
    expect(surface.context.clearRect).toHaveBeenCalledTimes(3)
    expect(surface.context.stroke).not.toHaveBeenCalled()
    expect(surface.context.fill).not.toHaveBeenCalled()
  })
})