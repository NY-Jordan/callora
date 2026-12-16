"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowRightLeft, FileText, Reply, type LucideIcon } from "lucide-react"

import type { Channel } from "@/lib/showcase-copy"

import { ChannelGlyph, useShowcase } from "./primitives"

const CHANNELS: Channel[] = ["phone", "whatsapp", "instagram", "messenger"]
const OUTPUT_ICONS: LucideIcon[] = [Reply, FileText, ArrowRightLeft]

// Packets travel along each path with SVG <animateMotion>: no React state,
// no timers, and the browser pauses it for off-screen/background tabs.
function Packet({ path, delay, dur = 2.6 }: { path: string; delay: number; dur?: number }) {
  return (
    <circle r="5" className="fill-teal">
      <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={path} />
      <animate attributeName="opacity" values="0;1;1;0" dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" />
    </circle>
  )
}

function Hub({ cx, cy, r, title, sub }: { cx: number; cy: number; r: number; title: string; sub?: string }) {
  const reduce = useReducedMotion()
  return (
    <g>
      {[1.5, 1.25].map((scale, i) => (
        <motion.circle
          key={scale}
          cx={cx}
          cy={cy}
          r={r * scale}
          className="fill-teal/10"
          animate={reduce ? undefined : { opacity: [0.3, 0.9, 0.3], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} className="fill-brand" />
      <text x={cx} y={sub ? cy - 2 : cy + 8} textAnchor="middle" className="fill-white font-heading text-[26px] font-semibold">
        {title}
      </text>
      {sub ? (
        <text x={cx} y={cy + 22} textAnchor="middle" className="fill-white/60 text-[10.5px]">
          {sub}
        </text>
      ) : null}
    </g>
  )
}

export function FlowDiagram() {
  const f = useShowcase().flow
  const names = useShowcase().common.channelNames
  const reduce = useReducedMotion()

  // ---- Desktop: channels → hub → outputs, left to right -------------------
  const inY = [60, 160, 260, 360]
  const outY = [110, 210, 310]
  const inPaths = inY.map((y) => `M190 ${y} C 300 ${y}, 320 210, 412 210`)
  const outPaths = outY.map((y) => `M588 210 C 680 210, 690 ${y}, 770 ${y}`)

  // ---- Mobile: channels on top → hub → outputs below ----------------------
  const mInX = [65, 155, 245, 335]
  const mOutX = [70, 200, 330]
  const mInPaths = mInX.map((x) => `M${x} 80 C ${x} 170, 200 160, 200 220`)
  const mOutPaths = mOutX.map((x) => `M200 340 C 200 400, ${x} 390, ${x} 460`)

  return (
    <div className="w-full" aria-hidden="true">
      <svg viewBox="0 0 1000 420" className="hidden w-full md:block">
        {[...inPaths, ...outPaths].map((d) => (
          <path key={d} d={d} fill="none" className="stroke-border" strokeWidth="2" strokeDasharray="6 6" />
        ))}
        {reduce
          ? null
          : [
              ...inPaths.map((d, i) => <Packet key={`i${i}`} path={d} delay={i * 0.55} />),
              ...outPaths.map((d, i) => <Packet key={`o${i}`} path={d} delay={1.3 + i * 0.55} />),
            ]}

        {CHANNELS.map((channel, i) => (
          <g key={channel}>
            <rect x="20" y={inY[i] - 26} width="170" height="52" rx="26" className="fill-card stroke-border" />
            <ChannelGlyph channel={channel} x="40" y={inY[i] - 11} width="22" height="22" className="text-teal-foreground" />
            <text x="74" y={inY[i] + 5} className="fill-foreground text-[15px] font-medium">
              {names[channel]}
            </text>
          </g>
        ))}

        <Hub cx={500} cy={210} r={88} title={f.hub} sub={f.hubSub} />

        {f.outputs.map((label, i) => {
          const Icon = OUTPUT_ICONS[i]
          return (
            <g key={label}>
              <rect x="770" y={outY[i] - 26} width="215" height="52" rx="14" className="fill-card stroke-teal/40" />
              <Icon x="788" y={outY[i] - 10} width="20" height="20" className="text-teal" />
              <text x="818" y={outY[i] + 5} className="fill-foreground text-[14px] font-medium">
                {label}
              </text>
            </g>
          )
        })}
      </svg>

      <svg viewBox="0 0 400 560" className="w-full md:hidden">
        {[...mInPaths, ...mOutPaths].map((d) => (
          <path key={d} d={d} fill="none" className="stroke-border" strokeWidth="2" strokeDasharray="5 5" />
        ))}
        {reduce
          ? null
          : [
              ...mInPaths.map((d, i) => <Packet key={`mi${i}`} path={d} delay={i * 0.5} dur={2.2} />),
              ...mOutPaths.map((d, i) => <Packet key={`mo${i}`} path={d} delay={1.2 + i * 0.5} dur={2.2} />),
            ]}

        {CHANNELS.map((channel, i) => (
          <g key={channel}>
            <circle cx={mInX[i]} cy="50" r="30" className="fill-card stroke-border" />
            <ChannelGlyph channel={channel} x={mInX[i] - 12} y="38" width="24" height="24" className="text-teal-foreground" />
          </g>
        ))}

        <Hub cx={200} cy={280} r={62} title={f.hub} />

        {f.outputs.map((label, i) => {
          const Icon = OUTPUT_ICONS[i]
          return (
            <g key={label}>
              <circle cx={mOutX[i]} cy="490" r="30" className="fill-card stroke-teal/40" />
              <Icon x={mOutX[i] - 11} y="479" width="22" height="22" className="text-teal" />
              <text x={mOutX[i]} y="545" textAnchor="middle" className="fill-muted-foreground text-[13px] font-medium">
                {f.outputsShort[i]}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
