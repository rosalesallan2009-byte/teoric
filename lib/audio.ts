let ctx: AudioContext | null = null
let master: GainNode | null = null

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.9
    const comp = ctx.createDynamicsCompressor()
    master.connect(comp)
    comp.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export const midiToFreq = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

export function playNote(midi: number, duration = 1.4, delay = 0, velocity = 0.9) {
  const ac = getCtx()
  if (!ac || !master) return
  const t = ac.currentTime + delay
  const f = midiToFreq(midi)

  // COMPENSACIÓN DE GRAVES: las teclas bajas suenan más fuerte
  // Do grave (48) = 1.6x, Do medio (60) = 1.2x, agudos (72+) = 1.0x
  let bassBoost = 1
  if (midi <= 48) bassBoost = 1.6
  else if (midi <= 53) bassBoost = 1.45
  else if (midi <= 59) bassBoost = 1.3
  else if (midi <= 65) bassBoost = 1.15
  else bassBoost = 1
  const vel = Math.min(1, velocity * bassBoost)

  const out = ac.createGain()
  const filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  // ANTES: bajaba a f*2 y apagaba los graves. AHORA: nunca baja de 1500, suena clarito
  filter.frequency.setValueAtTime(Math.min(9000, Math.max(1500, f * 8)), t)
  filter.frequency.exponentialRampToValueAtTime(Math.max(1200, f * 3), t + duration)
  out.gain.setValueAtTime(0.0001, t)
  out.gain.exponentialRampToValueAtTime(vel * 0.5, t + 0.008)
  out.gain.exponentialRampToValueAtTime(vel * 0.18, t + 0.35)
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
  const vel = Math.max(0.4, 0.9 - midis.length * 0.05)
  midis
    .slice()
    .sort((a, b) => a - b)
    .forEach((m, i) => playNote(m, 2, i * arpeggio, vel))
}

export function playSequence(midis: number[], step = 0.4) {
  midis.forEach((m, i) => playNote(m, 0.9, i * step))
  return midis.length * step
}
