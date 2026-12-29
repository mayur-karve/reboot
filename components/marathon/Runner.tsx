type Point = [number, number]

// One leg through a full stride: [phase, thigh angle, knee bend] in degrees. Positive thigh = forward.
const STRIDE: [number, number, number][] = [
  [0, 30, 14],
  [0.15, 8, 36],
  [0.35, -26, 14],
  [0.5, -14, 78],
  [0.65, 22, 104],
  [0.8, 50, 84],
  [0.92, 43, 34],
  [1, 30, 14],
]

const wrap = (n: number) => ((n % 1) + 1) % 1

function legAngles(phase: number) {
  const p = wrap(phase)
  const i = Math.max(1, STRIDE.findIndex(([at]) => at >= p))
  const [t0, a0, b0] = STRIDE[i - 1]
  const [t1, a1, b1] = STRIDE[i]
  const k = (1 - Math.cos(((p - t0) / (t1 - t0)) * Math.PI)) / 2
  return { thigh: a0 + (a1 - a0) * k, bend: b0 + (b1 - b0) * k }
}

/** Angle 0 points straight down, 90 points forward. Rounded so server and browser markup agree. */
function reach([x, y]: Point, length: number, angle: number): Point {
  const r = (angle * Math.PI) / 180
  return [+(x + length * Math.sin(r)).toFixed(2), +(y + length * Math.cos(r)).toFixed(2)]
}

const line = (...points: Point[]) => 'M' + points.map((p) => p.join(' ')).join('L')

function Leg({ hip, phase, skin, shorts, shoe }: { hip: Point; phase: number; skin: string; shorts: string; shoe: string }) {
  const { thigh, bend } = legAngles(phase)
  const shin = thigh - bend
  const knee = reach(hip, 25, thigh)
  const ankle = reach(knee, 25, shin)
  const heel = reach(ankle, 2, shin - 60)
  const toe = reach(ankle, 11, shin + 88)
  return (
    <>
      <path d={line(hip, knee)} stroke={skin} strokeWidth="10" />
      <path d={line(knee, ankle)} stroke={skin} strokeWidth="7" />
      <path d={line(heel, toe)} stroke={shoe} strokeWidth="6.5" />
      <path d={line(hip, reach(hip, 13, thigh))} stroke={shorts} strokeWidth="13" />
    </>
  )
}

function Arm({ shoulder, phase, skin }: { shoulder: Point; phase: number; skin: string }) {
  const swing = Math.cos(phase * 2 * Math.PI)
  const upper = -8 - 42 * swing
  const elbow = reach(shoulder, 16, upper)
  const hand = reach(elbow, 15, upper + 92 - 12 * swing)
  return (
    <>
      <path d={line(shoulder, elbow, hand)} stroke={skin} strokeWidth="6" />
      <circle cx={hand[0]} cy={hand[1]} r="3.8" fill={skin} stroke="none" />
    </>
  )
}

/** Side-view runner. `phase` counts strides, so tying it to distance makes the legs match the movement. */
export function Runner({ phase, className = '' }: { phase: number; className?: string }) {
  const bob = 2.2 * Math.cos((phase - 0.15) * 4 * Math.PI)
  const hip: Point = [48, +(66 + bob).toFixed(2)]
  const shoulder = reach(hip, 31, 171)
  const head = reach(shoulder, 17, 160)
  const [hx, hy] = head

  return (
    <svg viewBox="0 0 100 124" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <Arm shoulder={shoulder} phase={phase + 0.5} skin="#8A5A3A" />
      <Leg hip={hip} phase={phase + 0.5} skin="#8A5A3A" shorts="#CFC7E6" shoe="#D96A24" />

      <path d={line(shoulder, head)} stroke="#B97A50" strokeWidth="7" />
      <Leg hip={hip} phase={phase} skin="#C68A5E" shorts="#FFFFFF" shoe="#FF8A3D" />
      <path d={line(reach(hip, 3, 171), reach(shoulder, 3, -9))} stroke="#A78BFA" strokeWidth="17" />
      <path d={line(reach(hip, 13, 163), reach(hip, 19, 165))} stroke="#FFFFFF" strokeWidth="8" strokeLinecap="square" />

      <circle cx={hx} cy={hy} r="9" fill="#C68A5E" />
      <path d={`M${hx - 9.5} ${hy + 1}a9.5 9.5 0 0 1 18.6-3.4l6.4 1.6-6.6 1.4z`} fill="#FFFFFF" />
      <Arm shoulder={shoulder} phase={phase} skin="#C68A5E" />
    </svg>
  )
}
