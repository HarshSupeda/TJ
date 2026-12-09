import { memo, useId } from "react";

const CornerFiligree = memo(function CornerFiligree() {
  return (
    <div className="corner-filigree" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          className={`corner corner-${i}`}
          viewBox="0 0 90 90"
          fill="none"
          stroke="currentColor"
          strokeWidth=".85"
        >
          <path d="M5 83V5h78M11 65V11h54M5 43q31 0 38-38M15 50q36 0 35-35M19 29q-5-16 10-10 16 6-2 17-8 4-8-7ZM35 15q26 2 19 17-11 14-19-1-6-10 0-16Z" />
          <path d="M5 70q18-5 21-21 7 14 18 10-9 18-28 15M70 5q-5 18-21 21 14 7 10 18 18-9 15-28" />
          <path d="m36 44 5-9 5 9-5 9Z" fill="#e2cfa8" />
          <circle cx="14" cy="14" r="2" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
});
export { CornerFiligree };

function Flower({
  x,
  y,
  r = 7,
  color = "#f5e8c6",
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill={color}
      stroke="#b79b6f"
      strokeWidth=".5"
    >
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse
          key={i}
          cy={-r * 0.48}
          rx={r * 0.4}
          ry={r * 0.64}
          transform={`rotate(${i * 40})`}
        />
      ))}
      <circle r={r * 0.24} fill="#cfb178" />
    </g>
  );
}
function Garland({
  x = 0,
  y = 0,
  width = 170,
  depth = 48,
  color = "#f1e5cf",
}: {
  x?: number;
  y?: number;
  width?: number;
  depth?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 0Q${width / 2} ${depth * 2} ${width} 0`}
        fill="none"
        stroke="#c3a572"
      />
      {Array.from({ length: 19 }, (_, i) => {
        const t = i / 18;
        return (
          <Flower
            key={i}
            x={t * width}
            y={4 * depth * t * (1 - t)}
            r={4.4}
            color={i % 4 === 0 ? "#e7cbbc" : color}
          />
        );
      })}
    </g>
  );
}

const EventArt = memo(function EventArt({ kind }: { kind: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 320 235"
      className="event-art"
      fill="none"
      stroke="#ac9068"
      strokeWidth=".9"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}gold`} x2="1" y2="1">
          <stop stopColor="#f7ebd0" />
          <stop offset=".45" stopColor="#d0af76" />
          <stop offset=".7" stopColor="#fff2d7" />
          <stop offset="1" stopColor="#bea16d" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop stopColor="#e9ce8b" stopOpacity=".6" />
          <stop offset="1" stopColor="#faf6f0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M20 226V105Q18 82 45 79Q34 56 68 55Q58 30 95 31Q105 10 131 19Q147 0 160 5Q173 0 189 19Q215 10 225 31Q262 30 252 55Q286 56 275 79Q302 82 300 105V226Z"
        fill="#fbf3e4"
        stroke="#cdb58a"
        opacity=".65"
      />
      <ellipse
        cx="160"
        cy="115"
        rx="145"
        ry="105"
        fill={`url(#${id}glow)`}
        stroke="none"
      />
      {kind === "mandva" && (
        <>
          <path
            d="M28 211h264M40 202h240M58 198V74h204v124M42 74h236L160 21Z"
            fill="#efe0c6"
          />
          <path d="m53 67 107-37 107 37M160 21V9m-6 0h12M60 83h200M71 198V84m178 114V84" />
          <Garland x={69} y={79} width={182} depth={39} />
          {[57, 253].map((x) => (
            <g key={x} fill={`url(#${id}gold)`}>
              <path
                d={`M${x} 87h12v106h-12zM${x - 5} 84h22v8h-22zM${x - 5} 189h22v9h-22z`}
              />
              {[101, 121, 141, 161].map((y) => (
                <path
                  key={y}
                  d={`m${x + 6} ${y} 4 6-4 6-4-6Z`}
                  fill="#e8d7b7"
                />
              ))}
            </g>
          ))}
          <path
            d="M124 172q-16-30 6-45h60q22 15 6 45-5 17-36 17t-36-17Z"
            fill={`url(#${id}gold)`}
          />
          <ellipse cx="160" cy="127" rx="31" ry="7" fill="#e7d2ac" />
          <path
            d="M160 125q-29-29-39-11 22 3 39 11-5-39 18-32-13 19-18 32 26-29 40-10-24 6-40 10"
            fill="#abb69b"
          />
          <path d="M160 118q-19-17 0-39 19 22 0 39Z" fill="#bc9870" />
          <path d="m160 82-3 32m7-30-1 28M129 145q31 13 62 0M129 169q31 13 62 0M150 153h20m-10-8v17" />
          {[107, 213].map((x) => (
            <Flower key={x} x={x} y={191} r={13} />
          ))}
        </>
      )}
      {kind === "haldi" && (
        <>
          {[51, 105, 160, 215, 269].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 3v${35 + (i % 2) * 17}`} />
              {[0, 1, 2].map((j) => (
                <Flower
                  key={j}
                  x={x}
                  y={39 + (i % 2) * 17 + j * 11}
                  r={7}
                  color="#edcf81"
                />
              ))}
            </g>
          ))}
          <path
            d="M49 133q111 30 222 0-10 70-111 70T49 133Z"
            fill={`url(#${id}gold)`}
          />
          <ellipse cx="160" cy="133" rx="111" ry="30" fill="#f7e9c5" />
          <ellipse cx="160" cy="133" rx="98" ry="22" fill="#e7d8af" />
          <path d="M51 140Q15 113 30 103q19-10 26 18M269 140q36-27 21-37-19-10-26 18M106 206h108M135 199l-8 7m58-7 8 7M70 165q90 40 180 0" />
          {Array.from({ length: 13 }, (_, i) => (
            <Flower
              key={i}
              x={73 + i * 14.3}
              y={132 + Math.sin(i * 2.3) * 11}
              r={8}
              color={i % 2 ? "#f6e7b1" : "#ebc76c"}
            />
          ))}
          <path d="M142 128q18-28 36 0Z" fill="#fff4d3" />
          <path d="M160 122q-9-12 0-22 9 10 0 22Z" fill="#dbb46c" />
          {[75, 245].map((x) => (
            <g key={x}>
              <path d={`M${x - 15} 211h30`} />
              <Flower x={x} y={201} r={13} color="#edcf81" />
            </g>
          ))}
        </>
      )}
      {kind === "sangeet" && (
        <>
          <path
            d="M160 0v42M151 42h18M160 44v82M130 53q30-14 60 0M160 84q-18 40-52 22-24-18-17-40M160 84q18 40 52 22 24-18 17-40M160 110q-26 42-75 9-30-23-26-37M160 110q26 42 75 9 30-23 26-37"
            strokeWidth="2"
          />
          {[59, 91, 130, 190, 229, 261].map((x, i) => (
            <g key={x}>
              <ellipse
                cx={x}
                cy={i === 0 || i === 5 ? 83 : 66}
                rx="10"
                ry="3"
                fill={`url(#${id}gold)`}
              />
              <path
                d={`M${x - 3} ${i === 0 || i === 5 ? 80 : 63}v-16h6v16Z`}
                fill="#fff4db"
              />
              <path
                d={`M${x} ${i === 0 || i === 5 ? 61 : 44}q-6-8 0-15 6 7 0 15Z`}
                fill="#e1bf79"
                stroke="none"
              />
            </g>
          ))}
          {[90, 115, 140, 160, 180, 205, 230].map((x, i) => (
            <g key={x}>
              <path
                d={`M${x} ${112 + (i % 2) * 7}v${18 + (3 - Math.abs(3 - i)) * 5}`}
              />
              <path
                d={`m${x} ${139 + (i % 2) * 7} 4 7-4 7-4-7Z`}
                fill="#e5e0d6"
              />
            </g>
          ))}
          <ellipse cx="87" cy="185" rx="26" ry="12" fill="#f0e3cc" />
          <path d="m61 185 7 30q19 10 38 0l7-30M70 188l6 28m11-27v30m15-32-4 29" />
          <ellipse cx="230" cy="191" rx="20" ry="10" fill="#e5dcd0" />
          <path d="m210 191 6 24q14 8 28 0l6-24M224 194v23m12-23-2 23M145 199v-26l29-8v26" />
          <ellipse cx="140" cy="201" rx="7" ry="4" fill="#b99a67" />
          <ellipse cx="169" cy="193" rx="7" ry="4" fill="#b99a67" />
        </>
      )}
      {kind === "vivah" && (
        <>
          <path d="M111 154Q126 83 156 32h8q30 51 45 122Z" fill="#efdfc2" />
          {Array.from({ length: 11 }, (_, i) => {
            const w = 10 + i * 3.3,
              y = 40 + i * 10;
            return (
              <g key={i}>
                <path
                  d={`M${160 - w} ${y}q${w} 7 ${w * 2} 0l2 6q${-w - 2} 7 ${-w * 2 - 4} 0Z`}
                  fill={`url(#${id}gold)`}
                />
                {[-0.6, 0, 0.6].map((t) => (
                  <path key={t} d={`M${160 + w * t} ${y + 1}v5`} />
                ))}
              </g>
            );
          })}
          <path
            d="M151 32h18v-8h-18zM160 24V5m0 0q16-7 29 0l-29 7M102 156h116v10H102zM110 166h100v40H110zM98 207h124v8H98z"
            fill="#e7d3b1"
          />
          {[122, 148, 174, 200].map((x) => (
            <path key={x} d={`M${x} 204v-26q7-14 14 0v26`} fill="#d7bf99" />
          ))}
          <Garland x={43} y={84} width={98} depth={104} color="#f8edda" />
          <Garland x={179} y={84} width={98} depth={104} color="#ead1c5" />
          {[43, 141, 179, 277].map((x) => (
            <g key={x}>
              <Flower x={x} y={84} r={10} />
              <path d={`M${x} 86v17m-3-12v12m6-12v12`} />
            </g>
          ))}
        </>
      )}
    </svg>
  );
});
export { EventArt };

/** Decorative celebration pavilion, not a claimed architectural portrait of Aneri Heights. */
const VenuePavilion = memo(function VenuePavilion() {
  return (
    <svg
      className="pavilion-art"
      viewBox="0 0 700 350"
      fill="none"
      stroke="#b39870"
      strokeWidth="1"
      aria-hidden="true"
    >
      <path
        d="M90 302h520M110 290h480M130 275h440M153 269V124h394v145M135 124h430L350 43Z"
        fill="#f1e5cf"
      />
      <path d="m151 112 199-56 199 56M350 43V20m-5 0h10M162 133h376" />
      {[160, 235, 455, 530].map((x) => (
        <g key={x} fill="#e5d4b7">
          <path
            d={`M${x} 134h12v133h-12zM${x - 6} 133h24v9h-24zM${x - 6} 259h24v10h-24z`}
          />
          {[160, 190, 220].map((y) => (
            <path key={y} d={`m${x + 6} ${y} 5 8-5 8-5-8Z`} />
          ))}
        </g>
      ))}
      <Garland x={170} y={127} width={360} depth={66} />
      <Garland x={246} y={145} width={208} depth={38} />
      <path d="M280 267v-47q70-83 140 0v47Z" fill="#e7cfbf" />
      <path d="M295 259v-35q55-66 110 0v35M268 269h164M350 137v44" />
      <path d="M350 176q-16 19 0 31 16-12 0-31Z" fill="#dfc38e" />
      {[111, 589].map((x) => (
        <g key={x}>
          <path d={`M${x - 17} 277h34l-6 25h-22Z`} fill="#d3bb94" />
          {[-16, 0, 16].map((offset, i) => (
            <Flower
              key={i}
              x={x + offset}
              y={261 - Math.abs(offset)}
              r={18}
              color={i === 1 ? "#ead3c6" : "#f5ead5"}
            />
          ))}
        </g>
      ))}
    </svg>
  );
});
export { VenuePavilion };
