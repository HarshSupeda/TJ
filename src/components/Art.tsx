import { useId } from "react";

export function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 65"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M50 53C24 41 38 18 50 5c12 13 26 36 0 48Z" />
      <path d="M50 53C18 55 15 29 17 18c20 2 32 16 33 35ZM50 53c32 2 35-24 33-35-20 2-32 16-33 35Z" />
      <path d="M50 54C20 65 7 47 5 35c19-2 34 4 45 19Zm0 0c30 11 43-7 45-19-19-2-34 4-45 19ZM25 61h50" />
    </svg>
  );
}

export function Crest({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`crest ${className}`}
      viewBox="0 0 150 160"
      aria-label="TJ monogram"
      role="img"
    >
      <g fill="none" stroke="currentColor" strokeWidth=".8">
        <path d="M75 8C53 25 30 20 26 45v59c0 24 31 40 49 48 18-8 49-24 49-48V45c-4-25-27-20-49-37Z" />
        <path d="M75 17C53 33 35 27 34 48v54c0 19 25 34 41 42 16-8 41-23 41-42V48c-1-21-19-15-41-31Z" />
        <path d="M18 110C0 72 13 38 31 29M132 110c18-38 5-72-13-81" />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(0 ${i * 10})`}>
            <path d="M16 42q-13-5-9-13 11 1 9 13Zm0 0q12-4 9-12-10 2-9 12M134 42q13-5 9-13-11 1-9 13Zm0 0q-12-4-9-12 10 2 9 12" />
          </g>
        ))}
      </g>
      <text x="42" y="108" className="crest-letter">
        T
      </text>
      <text x="69" y="117" className="crest-letter">
        J
      </text>
    </svg>
  );
}

function Rose({
  x,
  y,
  size = 1,
  blush = false,
  rotation = 0,
}: {
  x: number;
  y: number;
  size?: number;
  blush?: boolean;
  rotation?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation}) scale(${size})`}
      stroke={blush ? "#cdb8aa" : "#c9bc9f"}
      strokeWidth=".65"
    >
      <g fill={blush ? "#ecddd3" : "#f9f3e7"}>
        {Array.from({ length: 7 }, (_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-10"
            rx="12"
            ry="17"
            transform={`rotate(${i * 51})`}
          />
        ))}
      </g>
      <path
        fill={blush ? "#e5cec1" : "#f3e9d7"}
        d="M-15-6Q-7-24 9-14q18 6 9 21Q8 22-7 14q-15-5-8-20Z"
      />
      <path
        fill="none"
        d="M-13-6Q7-21 13-2Q17 12 0 13Q-15 11-8-3Q-1-13 7-4Q12 5 2 7q-9 1-6-6q3-5 6-1"
      />
    </g>
  );
}

export function Floral({
  className = "",
  variant = "canopy",
}: {
  className?: string;
  variant?: "canopy" | "spray";
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`floral-art ${className}`}
      viewBox={variant === "canopy" ? "0 0 1000 300" : "0 0 420 500"}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#83977c" />
          <stop offset="1" stopColor="#c6ccba" />
        </linearGradient>
      </defs>
      {[0, 1].map((side) => (
        <g
          key={side}
          transform={
            variant === "canopy"
              ? side
                ? "translate(1000 0) scale(-1 1)"
                : ""
              : side
                ? "translate(350 480) rotate(180)"
                : "translate(30 20)"
          }
        >
          <path
            d="M-25 5Q130 35 320 8M0 0Q55 145 27 280M0 15Q110 40 185 135"
            stroke="#a6ac91"
            strokeWidth="2"
          />
          {Array.from({ length: 33 }, (_, i) => {
            const x = (i * 67) % 330,
              y = (i * 43) % 90;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31})`}>
                <path
                  d="M0 0q-16-35-36-24Q-32 1 0 0q20-27 36-12Q24 12 0 0"
                  fill={`url(#${id})`}
                  opacity=".6"
                />
                <path d="M-35-24 0 0 36-12" stroke="#89997c" strokeWidth=".5" />
              </g>
            );
          })}
          {Array.from({ length: 24 }, (_, i) => (
            <Rose
              key={i}
              x={((i * 71) % 300) - 10}
              y={((i * 47) % 110) + 8}
              size={0.58 + (i % 4) * 0.19}
              blush={i % 3 === 0}
              rotation={i * 29}
            />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <Rose
              key={i}
              x={(i % 2) * 32 + 5}
              y={i * 20 + 80}
              size={0.8 - i * 0.04}
              blush={i % 4 === 0}
            />
          ))}
          {[110, 200, 285].map((x, i) => (
            <g key={x} stroke="#c0b496" strokeWidth=".7">
              <path d={`M${x} 60q-10 50 12 ${55 + i * 12}`} />
              {Array.from({ length: 5 }, (_, j) => (
                <ellipse
                  key={j}
                  cx={x + 3 + (j % 2) * 8}
                  cy={78 + j * 10}
                  rx="3"
                  ry="6"
                  fill="#f7efdf"
                />
              ))}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Pillar({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`pillar-art ${className}`}
      viewBox="0 0 150 700"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#d0bfa0" />
          <stop offset=".25" stopColor="#f9f1df" />
          <stop offset=".6" stopColor="#e9dcc4" />
          <stop offset="1" stopColor="#c7b798" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`} stroke="#bda987" strokeWidth=".7">
        <path d="M15 30h120v20H15zM25 50h100v22H25zM32 72h86v25H32zM45 97h60v505H45zM32 602h86v22H32zM25 624h100v22H25zM15 646h120v24H15zM7 670h136v17H7z" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${49 + i * 8} 107v485`} opacity=".6" />
        ))}
        {[118, 185, 495, 563].map((y) => (
          <g key={y}>
            <path d={`M40 ${y}h70v22H40z`} />
            {Array.from({ length: 7 }, (_, i) => (
              <path
                key={i}
                d={`M${44 + i * 10} ${y + 3}q9 8 0 16q-9-8 0-16Z`}
                fill="none"
              />
            ))}
          </g>
        ))}
        <path d="M10 12h130v18H10zM20 0h110v12H20z" />
        {[0, 1].map((i) => (
          <path
            key={i}
            d={
              i
                ? "M105 100q55-30 28-49-28-11-23 9 19 4 13-7"
                : "M45 100Q-10 70 17 51q28-11 23 9-19 4-13-7"
            }
            fill="none"
            strokeWidth="5"
          />
        ))}
      </g>
      <g transform="translate(37 242) scale(.7)">
        <Lotus />
      </g>
    </svg>
  );
}

function Shikhar({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#dec69a">
      <path d="M-70 200Q-45 100-10 36h20q35 64 60 164Z" fill="#ede0c8" />
      {Array.from({ length: 13 }, (_, i) => {
        const y = 45 + i * 12,
          w = 13 + i * 4.4;
        return (
          <g key={i}>
            <path
              d={`M${-w} ${y}q${w} 10 ${w * 2} 0l3 7q${-w - 3} 12 ${-w * 2 - 6} 0Z`}
              fill={i % 2 ? "#f7eddb" : "#e5d4b4"}
            />
            {[-0.65, -0.3, 0, 0.3, 0.65].map((j) => (
              <path key={j} d={`M${w * j} ${y + 1}v7`} opacity=".6" />
            ))}
          </g>
        );
      })}
      <path d="M-14 34h28v8h-28zM-10 22h20v11h-20zM0 4l9 18H-9ZM0 4v-33" />
      <path d="M0-29q21-11 35 1L0-15" fill="#d9ba84" />
      <path d="M-76 202h152v12H-76zM-80 214h160v9H-80z" fill="#f4e8d1" />
    </g>
  );
}

export function Temple({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`temple-art ${className}`}
      viewBox="0 0 1000 500"
      role="img"
      aria-label="Original ivory and champagne illustration inspired by the shikhars and carved stone architecture of BAPS Swaminarayan Mandir, Nadiad"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#f5ebd9" />
          <stop offset="1" stopColor="#d8c29c" />
        </linearGradient>
        <radialGradient id={`${id}h`}>
          <stop stopColor="#e5cfaa" stopOpacity=".35" />
          <stop offset="1" stopColor="#faf6f0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="500" cy="280" rx="470" ry="220" fill={`url(#${id}h)`} />
      <g stroke="#af9367" strokeWidth="1" strokeLinejoin="round">
        <g opacity=".67">
          <Shikhar x={217} y={148} scale={0.67} />
          <Shikhar x={783} y={148} scale={0.67} />
        </g>
        <Shikhar x={365} y={87} scale={0.95} />
        <Shikhar x={635} y={87} scale={0.95} />
        <Shikhar x={500} y={26} scale={1.15} />
        <path d="M150 306h700v99H150z" fill={`url(#${id})`} />
        <path d="M130 300h740v13H130zM138 287h724v13H138z" fill="#eee0c7" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`translate(${161 + i * 57} 315)`}>
            <path
              d="M0 80V24Q4 11 19 0q15 11 19 24v56"
              fill="#c6b18e"
              opacity=".42"
            />
            <path
              d="M0 80V24Q-1 15 8 15q-3-10 11-15 14 5 11 15 9 0 8 9v56"
              fill="none"
            />
            <path
              d="M-5 0h10v80H-5zM-9 0H9v7H-9zM-9 72H9v8H-9z"
              fill="#f7ead3"
            />
          </g>
        ))}
        <path
          d="M416 286v-22q12-10 31-13l53-37 53 37q19 3 31 13v22Z"
          fill="#f4e7cf"
        />
        <path d="m410 265 90-61 90 61M429 265l71-47 71 47" fill="none" />
        <path
          d="M458 402v-86q0-22 42-41 42 19 42 41v86"
          fill="#b29a75"
          opacity=".7"
        />
        <path d="M465 402v-86q0-18 35-34 35 16 35 34v86" fill="#dac6a2" />
        {[442, 548].map((x) => (
          <g key={x} transform={`translate(${x} 285) scale(.15 .175)`}>
            <Pillar />
          </g>
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <path
            key={i}
            d={`M${140 - i * 17} ${405 + i * 12}h${720 + i * 34}v10H${140 - i * 17}Z`}
            fill={i % 2 ? "#ecdec7" : "#f7eddd"}
          />
        ))}
        {Array.from({ length: 39 }, (_, i) => (
          <path key={i} d={`M${143 + i * 19} 291v8m-4-4h8`} opacity=".7" />
        ))}
        <path d="M414 405h172l54 58H360Z" fill="#eee1cc" />
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={`M${414 - i * 10} ${408 + i * 10}h${172 + i * 20}`}
          />
        ))}
      </g>
      <g stroke="#9aa387" fill="#b1b8a1" opacity=".55">
        {[90, 910].map((x) => (
          <g key={x}>
            <path d={`M${x} 419v-124`} fill="none" />
            {Array.from({ length: 10 }, (_, i) => (
              <ellipse
                key={i}
                cx={x + (i % 2 ? -13 : 13)}
                cy={308 + i * 10}
                rx="18"
                ry="10"
                transform={`rotate(${i % 2 ? 40 : -40} ${x} ${308 + i * 10})`}
              />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}

export { EventArt, CornerFiligree, VenuePavilion } from "./CeremonyArt";

export function Bow() {
  return (
    <svg viewBox="0 0 500 260" className="bow-art" aria-hidden="true">
      <defs>
        <linearGradient id="silk" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#bfa575" />
          <stop offset=".3" stopColor="#f5e6c6" />
          <stop offset=".55" stopColor="#d4bd91" />
          <stop offset=".75" stopColor="#fbefda" />
          <stop offset="1" stopColor="#c2a574" />
        </linearGradient>
      </defs>
      <g fill="url(#silk)" stroke="#bca171" strokeWidth=".7">
        <path
          className="bow-loop bow-loop-left"
          d="M246 112C90-38 34 14 100 93q49 55 146 19Z"
        />
        <path
          className="bow-loop bow-loop-right"
          d="M254 112C410-38 466 14 400 93q-49 55-146 19Z"
        />
        <path
          className="bow-tails"
          d="M241 110q-19 76-77 130l-15-44-40 2q79-50 116-93ZM259 110q19 76 77 130l15-44 40 2q-79-50-116-93Z"
        />
        <path className="bow-knot" d="M238 94q12-7 24 0l8 32q-20 11-40 0Z" />
        <path
          d="M105 55q68 6 130 51M395 55q-68 6-130 51M227 123l-62 90m108-90 62 90"
          fill="none"
        />
      </g>
    </svg>
  );
}
