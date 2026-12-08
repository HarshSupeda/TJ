"use client";
import { useId } from "react";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;
// Matching cubic segments let the folded fabric physically uncurl, rather than scale away.
const folded = "M300 155 C246 108 150 27 105 65 C54 111 160 206 216 183 C257 168 279 159 300 155 C294 151 300 151 300 155 Z";
const released = "M300 155 C236 137 130 107 67 158 C17 201 78 257 142 245 C196 234 251 180 300 169 C304 164 304 159 300 155 Z";
const open = "M300 155 C223 169 117 195 36 258 C6 281 30 307 52 290 C128 235 228 207 300 177 C305 170 305 161 300 155 Z";

export default function SilkRibbon({ phase }: { phase: string }) {
  const id = useId().replace(/:/g, "");
  const untied = phase === "untying" || phase === "parting";
  const parting = phase === "parting";
  const tension = phase === "tension";
  const fabric = `url(#${id}-satin)`;
  return (
    <svg viewBox="0 0 600 440" className="silk-ribbon" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-satin`} x1=".15" y1="0" x2=".7" y2="1">
          {["#B8986A", "#DFC8A6", "#F6EBDC", "#fff9ef", "#DFC8A6", "#B8986A", "#F6EBDC", "#DFC8A6"].map((c, i) => <stop key={i} offset={i / 7} stopColor={c} />)}
        </linearGradient>
        <linearGradient id={`${id}-inner`} x2="0" y2="1">
          <stop stopColor="#B8986A" /><stop offset=".55" stopColor="#DFC8A6" /><stop offset="1" stopColor="#96734e" />
        </linearGradient>
        <pattern id={`${id}-weave`} width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0h3M0 1.5h3" stroke="#fffaf1" strokeWidth=".4" opacity=".4" />
          <path d="M1 0v3" stroke="#8e704b" strokeWidth=".25" opacity=".2" />
        </pattern>
        <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#806447" floodOpacity=".24" />
          <feDropShadow dx="1" dy="2" stdDeviation="1.4" floodColor="#806447" floodOpacity=".18" />
        </filter>
        <linearGradient id={`${id}-glint`}><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fffaf0" stopOpacity=".65" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <clipPath id={`${id}-clip`}><path d={folded} /><path d={folded} transform="translate(600 0) scale(-1 1)" /></clipPath>
      </defs>
      {[false, true].map((right) => (
        <g key={String(right)} transform={right ? "translate(600 0) scale(-1 1)" : undefined}>
          <motion.g filter={`url(#${id}-shadow)`} animate={{ x: parting ? -245 : 0, y: parting ? 65 : 0, opacity: parting ? [1, 1, 0] : 1 }} transition={{ duration: 2, ease, opacity: { duration: 2, times: [0, .45, 1] } }}>
            <motion.g animate={{ y: untied ? 48 : 0, rotate: untied ? [0, -5, 3, -2] : 0 }} transition={{ duration: 1.8, ease }} style={{ transformOrigin: "300px 155px" }}>
              <path d="M282 155 C239 218 281 267 224 365 L203 338 L173 352 C218 279 202 229 269 154 Z" fill={fabric} stroke="#B8986A" strokeWidth=".6" />
              <path d="M282 155 C239 218 281 267 224 365 L203 338 L173 352 C218 279 202 229 269 154 Z" fill={`url(#${id}-weave)`} />
              <path d="M274 169 C222 239 258 280 210 337 M268 178 C227 243 248 285 199 337" fill="none" stroke="#fff8e9" strokeOpacity=".6" />
            </motion.g>
            <motion.path d={folded} animate={{ d: untied ? open : folded, y: untied ? 6 : 7 }} transition={{ duration: 1.8, ease }} fill={`url(#${id}-inner)`} />
            <motion.path initial={{ d: folded }} animate={{ d: untied ? [folded, released, open] : folded }} transition={{ duration: 1.8, ease, times: [0, .48, 1] }} fill={fabric} stroke="#B8986A" strokeWidth=".6" />
            <motion.path initial={{ d: folded }} animate={{ d: untied ? [folded, released, open] : folded }} transition={{ duration: 1.8, ease, times: [0, .48, 1] }} fill={`url(#${id}-weave)`} />
            {[0, 1, 2, 3].map((n) => <motion.path key={n} fill="none" stroke={n % 2 ? "#B8986A" : "#fff9ec"} strokeOpacity=".55" strokeWidth={n % 2 ? .7 : 1.4} initial={{ d: `M294 ${153+n*3} C242 ${135+n*7} 171 ${64+n*10} 112 ${78+n*9}` }} animate={{ d: untied ? `M294 ${161+n*3} C215 ${184+n*4} 109 ${220+n*6} 43 ${271+n*4}` : `M294 ${153+n*3} C242 ${135+n*7} 171 ${64+n*10} 112 ${78+n*9}` }} transition={{ duration: 1.8, ease }} />)}
          </motion.g>
        </g>
      ))}
      <motion.g style={{ transformOrigin: "300px 159px" }} animate={{ scale: tension ? 1.12 : untied ? 1.18 : 1, rotate: untied ? 14 : 0, y: parting ? 100 : untied ? 14 : 0, opacity: untied ? 0 : 1 }} transition={{ duration: parting ? 2 : untied ? 1.8 : .7, ease }} filter={`url(#${id}-shadow)`}>
        <path d="M281 133 C292 140 309 130 321 136 C316 154 324 174 316 187 C304 181 291 190 278 180 C286 165 275 147 281 133 Z" fill={fabric} stroke="#B8986A" strokeWidth=".6" />
        <path d="M287 141 Q300 160 286 179 M294 140 Q306 160 298 182 M313 139 Q307 159 315 178" fill="none" stroke="#fff5df" strokeOpacity=".65" />
      </motion.g>
      <g clipPath={`url(#${id}-clip)`}>
        <motion.rect x="-150" y="25" width="130" height="190" fill={`url(#${id}-glint)`} animate={{ x: tension ? 610 : -150, opacity: untied ? 0 : 1 }} transition={{ duration: .7, ease }} transform="skewX(-18)" />
      </g>
    </svg>
  );
}
