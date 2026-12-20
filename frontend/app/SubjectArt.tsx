const palettes = [
  ["#5144ce", "#9980ff"],
  ["#007d83", "#53dbc6"],
  ["#b33560", "#ff9277"],
  ["#00604f", "#27bf91"],
  ["#994223", "#ffb244"],
  ["#1562a2", "#44d0f0"],
  ["#3a3193", "#5789f9"],
  ["#14644b", "#93d762"],
  ["#201655", "#6d49cb"],
  ["#973867", "#ffa04d"],
];
const sun = "#ffda62",
  ink = "#292359",
  paper = "#fff9e4";
function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <path d="M0 5V-35" stroke="#663758" strokeWidth="6" />
      <path d="M-23 -9L0 -67L23 -9Z" fill="#046659" />
      <path d="M-18 -25L0 -67L18 -25Z" fill="#92e675" />
    </g>
  );
}
function Coin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <circle r="22" fill="#ef8528" />
      <circle cy="-4" r="20" fill={sun} stroke="#fff097" strokeWidth="3" />
      <text textAnchor="middle" y="5" fill="#9c4313" fontSize="24">
        ৳
      </text>
    </g>
  );
}
export default function SubjectArt({ index: i }: { index: number }) {
  const [a, b] = palettes[i];
  return (
    <svg
      className="lessonArt"
      viewBox="0 0 320 174"
      role="img"
      aria-label={
        ["123", "⚗", "ABC", "অ", "🇧🇩", "🌏", "💻", "🌱", "🪐", "৳"][i]
      }
    >
      <defs>
        <linearGradient id={"sky" + i} x2="1" y2="1">
          <stop stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="174" fill={"url(#sky" + i + ")"} />
      <circle cx="161" cy="92" r="73" fill="white" opacity=".12" />
      <ellipse cx="160" cy="147" rx="89" ry="10" fill={ink} opacity=".19" />
      <g className="sparks" fill={paper}>
        {[
          [46, 48],
          [260, 118],
          [239, 28],
          [71, 100],
          [287, 50],
          [115, 21],
        ].map(([x, y], j) => (
          <path
            key={x}
            transform={
              "translate(" + x + " " + y + ") scale(" + (j % 2 ? 0.55 : 1) + ")"
            }
            d="M0 -11Q1 -1 10 0Q1 1 0 11Q-1 1 -10 0Q-1 -1 0 -11"
          />
        ))}
      </g>
      <g className="artObject">
        {
          [
            <g key="math" transform="rotate(-10 157 80)">
              <rect x="109" y="23" width="98" height="128" rx="16" fill={ink} />
              <rect
                x="109"
                y="17"
                width="98"
                height="126"
                rx="16"
                fill={paper}
              />
              <rect
                x="120"
                y="29"
                width="76"
                height="33"
                rx="7"
                fill="#94f0d9"
              />
              <text x="132" y="53" fontSize="24" fill={ink}>
                123
              </text>
              {Array.from({ length: 9 }, (_, j) => (
                <rect
                  key={j}
                  x={121 + (j % 3) * 26}
                  y={71 + Math.floor(j / 3) * 22}
                  width="21"
                  height="16"
                  rx="5"
                  fill={j % 3 === 2 ? "#ff7664" : "#9789ff"}
                />
              ))}
              <text x="64" y="92" fill={sun} fontSize="52">
                +
              </text>
              <text x="225" y="98" fill={paper} fontSize="50">
                ÷
              </text>
            </g>,
            <g key="lab">
              <path
                d="M136 33H178M144 33V73L105 128Q96 147 121 147H202Q222 146 212 127L171 73V33"
                stroke={paper}
                strokeWidth="8"
                fill="#c0ffff"
                fillOpacity=".41"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d="M132 99Q160 90 188 105L207 133Q209 140 198 140H119Q110 140 113 132Z"
                fill="#b1ef48"
              />
              {[
                [160, 59, 6],
                [147, 119, 8],
                [185, 129, 4],
                [199, 49, 12],
                [218, 24, 6],
                [119, 64, 9],
              ].map(([x, y, r]) => (
                <circle
                  key={x}
                  cx={x}
                  cy={y}
                  r={r}
                  fill="none"
                  stroke={paper}
                  strokeWidth="3"
                />
              ))}
            </g>,
            <g key="english">
              <path d="M71 80L157 94L251 79V146L160 157L71 145Z" fill={ink} />
              <path
                d="M80 69Q123 60 160 85Q197 60 242 69V134Q199 128 160 148Q126 130 80 134Z"
                fill={paper}
              />
              <path d="M160 85V148" stroke="#ffc586" strokeWidth="5" />
              <text x="98" y="60" fontSize="48" fill={sun}>
                A
              </text>
              <text x="146" y="50" fontSize="34" fill={paper}>
                B
              </text>
              <text x="187" y="60" fontSize="46" fill="#a8fcdf">
                C
              </text>
              {[0, 1, 2].map((j) => (
                <path
                  key={j}
                  transform={"translate(0 " + j * 12 + ")"}
                  d="M96 88L141 96M180 96L225 88"
                  stroke="#dfaa94"
                  strokeWidth="4"
                />
              ))}
            </g>,
            <g key="bangla" transform="rotate(-8 160 86)">
              <rect x="92" y="32" width="139" height="116" fill={ink} rx="10" />
              <rect
                x="92"
                y="25"
                width="139"
                height="116"
                fill="#ffcf75"
                rx="10"
              />
              <rect
                x="105"
                y="37"
                width="114"
                height="91"
                fill={paper}
                rx="6"
              />
              <text x="111" y="103" fontSize="55" fill="#006952">
                অ
              </text>
              <text x="167" y="107" fontSize="47" fill="#d74d51">
                ক
              </text>
              <path
                d="M200 123h25"
                stroke="white"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>,
            <g key="flag">
              <circle cx="203" cy="85" r="53" fill={sun} />
              <path d="M41 146Q90 94 157 139Q212 95 277 146Z" fill="#14735b" />
              <path d="M106 147V23" stroke={paper} strokeWidth="6" />
              <path
                d="M109 31C155 9 177 55 225 30V100C177 125 155 79 109 101Z"
                fill="#006a4e"
              />
              <circle cx="161" cy="66" r="22" fill="#f42a41" />
            </g>,
            <g key="earth">
              <circle
                cx="156"
                cy="86"
                r="65"
                fill="#235acf"
                stroke="#b4f9ff"
                strokeWidth="4"
              />
              <path
                d="M96 71L113 44L140 28L168 27L151 44L157 58L126 64L127 82L147 97L144 114L124 102L113 80ZM162 83L183 73L207 81L197 106L184 115L173 142L161 123L165 104L151 95ZM175 50L189 37L207 54L212 68L189 63Z"
                fill="#92ef92"
              />
              <path d="M182 71C141 13 228 14 198 60L182 82Z" fill="#ff6459" />
              <circle cx="185" cy="45" r="10" fill={paper} />
            </g>,
            <g key="ict">
              <rect
                x="78"
                y="30"
                width="164"
                height="107"
                rx="12"
                fill="#bfdeff"
              />
              <rect x="87" y="39" width="146" height="89" rx="6" fill={ink} />
              <path
                d="M136 64L111 83L136 101M184 64L209 83L184 101M169 53L151 111"
                stroke="#6ef1d3"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path d="M58 137H262L249 149H71Z" fill={paper} />
            </g>,
            <g key="nature">
              <Tree x={83} y={129} />
              <Tree x={236} y={124} />
              <path d="M49 143Q159 107 270 143L166 158Z" fill="#065b49" />
              <path d="M160 118V69" stroke={paper} strokeWidth="7" />
              <path
                d="M160 92Q97 92 108 40Q162 37 160 92M160 72Q156 25 217 24Q218 76 160 72"
                fill="#cafa76"
              />
              <path d="M125 101H196L187 146H135Z" fill="#ff9760" />
              <rect x="119" y="94" width="83" height="14" rx="6" fill={sun} />
            </g>,
            <g key="space" transform="rotate(-22 160 85)">
              <circle cx="160" cy="85" r="54" fill="#ffac58" />
              <path
                d="M116 60Q157 72 204 60M120 115Q159 128 199 115"
                stroke="#ffe08a"
                strokeWidth="10"
                fill="none"
              />
              <path
                d="M105 72C-4 117 326 117 214 72"
                fill="none"
                stroke={paper}
                strokeWidth="10"
              />
              <circle cx="249" cy="63" r="15" fill="#70ebdb" />
            </g>,
            <g key="money">
              <rect x="88" y="54" width="144" height="90" rx="17" fill={ink} />
              <path
                d="M105 66L123 22L217 53L206 81Z"
                fill="#92f6b3"
                stroke="#239b79"
                strokeWidth="5"
              />
              <rect
                x="88"
                y="67"
                width="144"
                height="77"
                rx="15"
                fill="#693daf"
              />
              <rect
                x="186"
                y="88"
                width="52"
                height="30"
                rx="11"
                fill="#ccb8ff"
              />
              <circle cx="201" cy="103" r="6" fill={ink} />
              <Coin x={108} y={126} />
              <Coin x={199} y={45} />
            </g>,
          ][i]
        }
      </g>
    </svg>
  );
}
