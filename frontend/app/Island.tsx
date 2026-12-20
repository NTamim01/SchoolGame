export default function Island() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 430">
      <defs>
        <linearGradient id="stone" x2="0" y2="1">
          <stop stopColor="#8655bc" />
          <stop offset="1" stopColor="#30216e" />
        </linearGradient>
        <linearGradient id="water" x2="0" y2="1">
          <stop stopColor="#6cfff8" />
          <stop offset="1" stopColor="#4c91ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="270" cy="200" r="175" fill="#9186ff" opacity=".19" />
      <ellipse
        cx="260"
        cy="206"
        rx="246"
        ry="108"
        transform="rotate(-25 260 206)"
        fill="none"
        stroke="#ccbcff"
        strokeDasharray="5 9"
      />
      {[
        [70, 100],
        [422, 90],
        [468, 253],
        [153, 356],
        [92, 193],
        [345, 385],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          fill="#ffe68b"
          d="M0 -14 Q2 -2 12 0 Q2 2 0 14 Q-2 2 -12 0 Q-2 -2 0 -14"
        />
      ))}
      <g transform="rotate(-22 430 144)">
        <circle cx="430" cy="144" r="29" fill="#ffaf57" />
        <path
          d="M401 138C340 158 510 158 459 138"
          stroke="#ffe693"
          strokeWidth="7"
          fill="none"
        />
      </g>
      <path
        d="M80 246L127 311L175 314L210 378L241 342L284 394L343 318L387 319L442 241Z"
        fill="url(#stone)"
      />
      <ellipse cx="260" cy="247" rx="182" ry="56" fill="#18868b" />
      <ellipse cx="260" cy="233" rx="184" ry="56" fill="#55d7a4" />
      <ellipse cx="260" cy="224" rx="160" ry="47" fill="#a6ec79" />
      <path
        d="M265 226 Q375 247 278 279 L269 420 H207 L216 283 Q327 253 252 226"
        fill="url(#water)"
      />
      {[121, 153, 361, 400].map((x, i) => (
        <g
          key={x}
          transform={"translate(" + x + " " + (225 + (i % 2) * 18) + ")"}
        >
          <path stroke="#805175" strokeWidth="9" d="M0 0V-39" />
          <path fill="#0c9684" d="M-28 -14L0 -79L28 -14Z" />
          <path fill="#3ad5a1" d="M-23 -36L0 -86L22 -36Z" />
        </g>
      ))}
      {[260, 201, 319].map((x, i) => (
        <g
          key={x}
          transform={
            "translate(" + x + " 226) scale(" + (i ? 0.78 : 1.24) + ")"
          }
        >
          <path
            d="M0 -142V-184L36 -173L0 -162"
            fill="#ffc44d"
            stroke="#ffd479"
            strokeWidth="3"
          />
          <rect x="-31" y="-102" width="62" height="102" fill="#fff1ce" />
          <rect x="10" y="-102" width="21" height="102" fill="#ffbc98" />
          <path fill={i ? "#6951df" : "#f45088"} d="M-41 -98L0 -160L41 -98Z" />
          <path
            fill="#493888"
            d="M-8 -60V-77Q0 -91 8 -77V-60Z M-14 0V-24Q0 -48 14 -24V0Z"
          />
        </g>
      ))}
    </svg>
  );
}
