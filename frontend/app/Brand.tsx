import { Mail, ArrowUpRight, Code2, Globe } from "lucide-react";
export function Mark() {
  return (
    <svg className="sgMark" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="sg" x2=".8" y2="1">
          <stop stopColor="#9677ff" />
          <stop offset="1" stopColor="#4421c7" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="19" fill="url(#sg)" />
      <path
        d="M10 31Q23 29 32 37Q41 29 54 31V48Q43 46 32 53Q21 46 10 48Z"
        fill="#9df7eb"
      />
      <path
        d="M13 26Q23 25 31 33V48Q22 42 13 43ZM51 26Q41 25 33 33V48Q42 42 51 43Z"
        fill="white"
      />
      <path
        className="sgStar"
        d="M32 5L36 14L46 15L38 22L40 31L32 26L24 31L26 22L18 15L28 14Z"
        fill="#ffd449"
      />
    </svg>
  );
}
function Sky() {
  return (
    <g className="sparkle">
      {[
        [31, 35],
        [66, 98],
        [220, 22],
        [317, 54],
        [290, 143],
        [81, 161],
        [126, 29],
        [340, 109],
      ].map(([x, y], i) => (
        <path
          key={x}
          fill={i % 2 ? "#ffdb74" : "#ecfcff"}
          transform={
            "translate(" +
            x +
            " " +
            y +
            ") scale(" +
            (i % 3 === 0 ? 1.2 : 0.64) +
            ")"
          }
          d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8"
        />
      ))}
    </g>
  );
}
export function LoginArt() {
  return (
    <div className="loginArt">
      <svg viewBox="0 0 360 185" aria-hidden="true">
        <defs>
          <linearGradient id="shell" x2=".3" y2="1">
            <stop stopColor="white" />
            <stop offset=".62" stopColor="#eff5ff" />
            <stop offset="1" stopColor="#96b1fa" />
          </linearGradient>
          <linearGradient id="visor" x2=".6" y2="1">
            <stop stopColor="#4a518f" />
            <stop offset="1" stopColor="#0d133c" />
          </linearGradient>
          <linearGradient id="cover">
            <stop stopColor="#8461ff" />
            <stop offset="1" stopColor="#4a29c4" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="106" r="93" fill="#aba6ff" opacity=".14" />
        <ellipse
          cx="180"
          cy="106"
          rx="152"
          ry="45"
          transform="rotate(-16 180 106)"
          stroke="#aba9ff"
          strokeDasharray="4 6"
          fill="none"
        />
        <Sky />
        <g transform="rotate(-25 59 64)">
          <circle cx="59" cy="64" r="19" fill="#ff946d" />
          <path
            d="M41 57Q58 64 77 57"
            fill="none"
            stroke="#ffdc80"
            strokeWidth="6"
          />
          <path
            d="M40 62C-14 78 132 78 78 62"
            stroke="#fff3b4"
            strokeWidth="4"
            fill="none"
          />
        </g>
        <g className="hoverbot">
          <path d="M180 50V25" stroke="#8bafff" strokeWidth="5" />
          <circle cx="180" cy="24" r="8" fill="#ffd85c" />
          <rect x="101" y="70" width="158" height="40" rx="18" fill="#7ee9ed" />
          <rect
            x="114"
            y="38"
            width="132"
            height="91"
            rx="40"
            fill="url(#shell)"
          />
          <rect
            x="125"
            y="49"
            width="110"
            height="66"
            rx="30"
            fill="url(#visor)"
            stroke="#8494df"
            strokeWidth="3"
          />
          <path
            d="M139 68Q143 59 157 58"
            stroke="#829ad3"
            strokeLinecap="round"
            strokeWidth="4"
            fill="none"
          />
          <g className="blink" fill="#7cfbf6">
            <rect x="151" y="70" width="12" height="20" rx="6" />
            <rect x="197" y="70" width="12" height="20" rx="6" />
          </g>
          <path
            d="M171 94Q180 104 189 94"
            fill="none"
            stroke="#7cfbf6"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M111 120Q143 111 180 134Q217 111 249 120V170Q209 161 180 184Q144 161 111 170Z"
            fill="#fff1b2"
          />
          <path
            d="M105 126Q144 120 180 140Q216 120 255 126V178Q213 174 180 191Q147 174 105 178Z"
            fill="url(#cover)"
            stroke="#bda4ff"
            strokeWidth="3"
          />
          <path d="M180 141V185" stroke="#aa8aff" strokeWidth="4" />
          <path
            d="M215 135L220 144L230 145L222 152L224 162L215 157L206 162L208 152L200 145L210 144Z"
            fill="#ffdb6f"
          />
          <ellipse cx="111" cy="150" rx="14" ry="18" fill="url(#shell)" />
          <ellipse cx="249" cy="150" rx="14" ry="18" fill="url(#shell)" />
        </g>
        <g className="pencil">
          <g transform="translate(288 40) rotate(30)">
            <rect width="14" height="57" rx="5" fill="#ffbf46" />
            <path d="M0 52L7 70L14 52" fill="#fff2d6" />
            <path d="M4 63L7 70L10 63" fill="#312976" />
            <rect width="14" height="12" rx="3" fill="#f97896" />
            <path d="M0 14H14" stroke="white" strokeWidth="4" />
          </g>
        </g>
      </svg>
    </div>
  );
}
export function Credit({ bn }: { bn: boolean }) {
  return (
    <footer id="contact">
      <div className="credit">
        <svg viewBox="0 0 360 185" aria-hidden="true">
          <Sky />
          <g className="devScreen">
            <rect
              x="82"
              y="26"
              width="196"
              height="127"
              rx="14"
              fill="#a49afb"
            />
            <rect
              x="89"
              y="33"
              width="182"
              height="112"
              rx="8"
              fill="#13163f"
            />
            {["#ff8a92", "#ffdb74", "#61e4c6"].map((fill, i) => (
              <circle key={i} cx={104 + 12 * i} cy="46" r="3.5" fill={fill} />
            ))}
            <g strokeWidth="6" strokeLinecap="round">
              <path d="M109 68H143M109 124H147" stroke="#b197ff" />
              <path
                className="typing"
                d="M123 82H192M123 110H174"
                stroke="#77ecde"
              />
              <path d="M138 96H208" stroke="#ffcb70" />
            </g>
            <path
              d="M57 150H303Q300 164 284 164H76Q60 164 57 150Z"
              fill="#d5dbff"
            />
            <path d="M154 150H206L200 156H160Z" fill="#968ce1" />
          </g>
          <g className="codeBadge">
            <rect
              x="217"
              y="61"
              width="83"
              height="60"
              rx="15"
              fill="#6cead2"
            />
            <path
              d="M242 82L232 91L242 100M276 82L286 91L276 100M264 74L254 108"
              stroke="#123454"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </svg>
        <div>
          <small>BUILT BY</small>
          <h2>NTDevs</h2>
          <div className="contactLinks">
            <a href="mailto:nasrullahtamim@gmail.com">
              <Mail />
              nasrullahtamim@gmail.com
            </a>
            <a
              href="https://github.com/NTamim01"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 />
              GitHub · NTamim01
              <ArrowUpRight />
            </a>
            <a
              href="https://ntamim01.github.io/my-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe />
              {bn ? "পোর্টফোলিও" : "Portfolio"}
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
      <p>
        SchoolGame ·{" "}
        {bn
          ? "অনুশীলনের খসড়া প্রশ্ন • কাল্পনিক অ্যাকাউন্ট ব্যবহার করুন"
          : "Draft practice materials • Use fictional accounts"}
      </p>
    </footer>
  );
}
