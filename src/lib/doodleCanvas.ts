export type DoodleTool = 'pencil' | 'eraser'

export interface DoodlePoint {
  readonly x: number
  readonly y: number
}

export interface DoodleStroke {
  readonly tool: DoodleTool
  readonly points: readonly DoodlePoint[]
}

interface RecordedStroke {
  tool: DoodleTool
  points: DoodlePoint[]
}

export class DoodleCanvasEngine {
  private tool: DoodleTool = 'pencil'
  private strokes: RecordedStroke[] = []
  private activeStroke: RecordedStroke | null = null
  private listeners = new Set<() => void>()

  getTool(): DoodleTool {
    return this.tool
  }

  getStrokes(): readonly DoodleStroke[] {
    return this.strokes.map((stroke) => ({
      tool: stroke.tool,
      points: stroke.points.map((point) => ({ ...point })),
    }))
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  private notify() {
    for (const listener of this.listeners) listener()
  }

  setTool(tool: DoodleTool) {
    this.endStroke()
    this.tool = tool
    this.notify()
  }

  beginStroke(point: DoodlePoint) {
    this.activeStroke = { tool: this.tool, points: [{ ...point }] }
    this.strokes.push(this.activeStroke)
    this.notify()
  }

  appendPoint(point: DoodlePoint) {
    if (!this.activeStroke) return
    const previous = this.activeStroke.points.at(-1)
    if (previous?.x === point.x && previous.y === point.y) return
    this.activeStroke.points.push({ ...point })
    this.notify()
  }

  endStroke() {
    this.activeStroke = null
  }

  clear() {
    this.strokes = []
    this.activeStroke = null
    this.notify()
  }

  resize(canvas: HTMLCanvasElement, width: number, height: number, devicePixelRatio: number) {
    const ratio = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1
    canvas.width = Math.max(1, Math.round(width * ratio))
    canvas.height = Math.max(1, Math.round(height * ratio))
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    canvas.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  render(context: CanvasRenderingContext2D, color: string) {
    context.save()
    context.resetTransform()
    context.clearRect(0, 0, context.canvas.width, context.canvas.height)
    context.restore()
    context.save()
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.strokeStyle = color
    context.fillStyle = color

    for (const stroke of this.strokes) {
      context.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over'
      context.lineWidth = stroke.tool === 'eraser' ? 24 : 2
      const first = stroke.points[0]
      context.beginPath()
      if (stroke.points.length === 1) {
        context.arc(first.x, first.y, context.lineWidth / 2, 0, Math.PI * 2)
        context.fill()
        continue
      }

      context.moveTo(first.x, first.y)
      for (let index = 1; index < stroke.points.length; index += 1) {
        const previous = stroke.points[index - 1]
        const current = stroke.points[index]
        context.quadraticCurveTo(previous.x, previous.y, (previous.x + current.x) / 2, (previous.y + current.y) / 2)
      }
      const last = stroke.points[stroke.points.length - 1]
      context.lineTo(last.x, last.y)
      context.stroke()
    }
    context.restore()
  }
}