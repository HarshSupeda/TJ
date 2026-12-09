"use client";
import { useId } from "react";
import { motion } from "framer-motion";
import "./silk.css";

const ease = [0.16, 1, 0.3, 1] as const;
// Matching cubic segments let the folded fabric physically uncurl, rather than scale away.
const folded =
  "M300 155 C246 108 150 27 105 65 C54 111 160 206 216 183 C257 168 279 159 300 155 C294 151 300 151 300 155 Z";

export default function SilkRibbon({ phase }: { phase: string }) {
  const id = useId().replace(/:/g, "");
  const untied = phase === "untying" || phase === "parting";
  const parting = phase === "parting";
  const tension = phase === "tension";
  const fabric = `url(#${id}-satin)`;
  return (
    <svg
      viewBox="0 0 600 440"
      className="silk-ribbon"
      data-untied={untied}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-satin`} x1=".15" y1="0" x2=".7" y2="1">
          {[
            "#B8986A",
            "#DFC8A6",
            "#F6EBDC",
            "#fff9ef",
            "#DFC8A6",
            "#B8986A",
            "#F6EBDC",
            "#DFC8A6",
          ].map((c, i) => (
            <stop key={i} offset={i / 7} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}-inner`} x2="0" y2="1">
          <stop stopColor="#B8986A" />
          <stop offset=".55" stopColor="#DFC8A6" />
          <stop offset="1" stopColor="#96734e" />
        </linearGradient>
        <pattern
          id={`${id}-weave`}
          width="3"
          height="3"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0h3M0 1.5h3"
            stroke="#fffaf1"
            strokeWidth=".4"
            opacity=".4"
          />
          <path d="M1 0v3" stroke="#8e704b" strokeWidth=".25" opacity=".2" />
        </pattern>
        <linearGradient id={`${id}-glint`}>
          <stop stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fffaf0" stopOpacity=".65" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={folded} />
          <path d={folded} transform="translate(600 0) scale(-1 1)" />
        </clipPath>
      </defs>
      {[false, true].map((right) => (
        <g
          key={String(right)}
          transform={right ? "translate(600 0) scale(-1 1)" : undefined}
        >
          <motion.g
            animate={{
              x: parting ? -245 : 0,
              y: parting ? 65 : 0,
              opacity: parting ? [1, 1, 0] : 1,
            }}
            transition={{
              duration: 2,
              ease,
              opacity: { duration: 2, times: [0, 0.45, 1] },
            }}
          >
            <motion.g
              animate={{
                y: untied ? 48 : 0,
                rotate: untied ? [0, -5, 3, -2] : 0,
              }}
              transition={{ duration: 1.8, ease }}
              style={{ transformOrigin: "300px 155px" }}
            >
              <path
                d="M282 155 C239 218 281 267 224 365 L203 338 L173 352 C218 279 202 229 269 154 Z"
                fill={fabric}
                stroke="#B8986A"
                strokeWidth=".6"
              />
              <path
                d="M282 155 C239 218 281 267 224 365 L203 338 L173 352 C218 279 202 229 269 154 Z"
                fill={`url(#${id}-weave)`}
              />
              <path
                d="M274 169 C222 239 258 280 210 337 M268 178 C227 243 248 285 199 337"
                fill="none"
                stroke="#fff8e9"
                strokeOpacity=".6"
              />
            </motion.g>
            <g transform="translate(0 7)">
              <rect
                className="silk-face"
                x="0"
                y="0"
                width="306"
                height="310"
                fill={`url(#${id}-inner)`}
              />
            </g>
            <g className="silk-face">
              <rect x="0" y="42" width="306" height="265" fill={fabric} />
              <rect
                x="0"
                y="42"
                width="306"
                height="265"
                fill={`url(#${id}-weave)`}
              />
              <g className="silk-pleats">
                {[0, 1, 2, 3].map((n) => (
                  <path
                    key={n}
                    d={`M298 ${154 + n * 2} C242 ${135 + n * 7} 171 ${64 + n * 10} 41 ${70 + n * 11}`}
                    fill="none"
                    stroke={n % 2 ? "#B8986A" : "#fff9ec"}
                    strokeOpacity=".65"
                    strokeWidth={n % 2 ? 0.8 : 1.4}
                  />
                ))}
              </g>
            </g>
          </motion.g>
        </g>
      ))}
      <motion.g
        style={{ transformOrigin: "300px 159px" }}
        animate={{
          scale: tension ? 1.12 : untied ? 1.18 : 1,
          rotate: untied ? 14 : 0,
          y: parting ? 100 : untied ? 14 : 0,
          opacity: untied ? 0 : 1,
        }}
        transition={{ duration: parting ? 2 : untied ? 1.8 : 0.7, ease }}
      >
        <path
          d="M281 133 C292 140 309 130 321 136 C316 154 324 174 316 187 C304 181 291 190 278 180 C286 165 275 147 281 133 Z"
          fill={fabric}
          stroke="#B8986A"
          strokeWidth=".6"
        />
        <path
          d="M287 141 Q300 160 286 179 M294 140 Q306 160 298 182 M313 139 Q307 159 315 178"
          fill="none"
          stroke="#fff5df"
          strokeOpacity=".65"
        />
      </motion.g>
      <g clipPath={`url(#${id}-clip)`}>
        <motion.rect
          x="0"
          y="25"
          width="130"
          height="190"
          fill={`url(#${id}-glint)`}
          initial={{ translateX: -150 }}
          animate={{
            translateX: tension ? 610 : -150,
            opacity: untied ? 0 : 1,
          }}
          transition={{ duration: 0.7, ease }}
        />
      </g>
    </svg>
  );
}
