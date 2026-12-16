let ctx: AudioContext | null = null
let master: GainNode | null = null

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.5
    const comp = ctx.createDynamicsCompressor()
    master.connect(comp)
    comp.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export const midiToFreq = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

export function playNote(midi: number, duration = 1.4, delay = 0, velocity = 0.6) {
  const ac = getCtx()
  if (!ac || !master) return
  const t = ac.currentTime + delay
  const f = midiToFreq(midi)
  const out = ac.createGain()
  const filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(Math.min(8000, f * 8), t)
  filter.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), t + duration)
  out.gain.setValueAtTime(0.0001, t)
  out.gain.exponentialRampToValueAtTime(velocity * 0.35, t + 0.008)
  out.gain.exponentialRampToValueAtTime(velocity * 0.12, t + 0.35)
  out.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  filter.connect(out)
  out.connect(master)
  const partials: [number, OscillatorType, number][] = [
    [1, 'triangle', 1],
    [2, 'sine', 0.35],
    [3, 'sine', 0.12],
    [1.003, 'sine', 0.3],
  ]
  for (const [mult, type, gain] of partials) {
    const osc = ac.createOscillator()
    const g = ac.createGain()
    osc.type = type
    osc.frequency.value = f * mult
    g.gain.value = gain
    osc.connect(g)
    g.connect(filter)
    osc.start(t)
    osc.stop(t + duration + 0.05)
  }
}

export function playChord(midis: number[], arpeggio = 0.035) {
  const vel = Math.max(0.25, 0.6 - midis.length * 0.05)
  midis
    .slice()
    .sort((a, b) => a - b)
    .forEach((m, i) => playNote(m, 2, i * arpeggio, vel))
}

export function playSequence(midis: number[], step = 0.4) {
  midis.forEach((m, i) => playNote(m, 0.9, i * step))
  return midis.length * step
}
