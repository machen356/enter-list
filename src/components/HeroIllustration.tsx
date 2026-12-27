interface BookSpec {
  x: number;
  w: number;
  h: number;
  fill: string;
}

interface ShelfSpec {
  bottom: number;
  books: BookSpec[];
}

const SHELVES: ShelfSpec[] = [
  {
    bottom: 135,
    books: [
      { x: 68, w: 10, h: 22, fill: '#D9A441' },
      { x: 80, w: 8, h: 18, fill: '#8C9A78' },
      { x: 90, w: 12, h: 25, fill: '#C46B46' },
      { x: 104, w: 8, h: 20, fill: '#F8F0E4' },
      { x: 114, w: 11, h: 24, fill: '#8298AD' },
      { x: 127, w: 10, h: 17, fill: '#9C6C7C' },
      { x: 139, w: 9, h: 23, fill: '#D9A441' },
      { x: 150, w: 13, h: 26, fill: '#9B6A49' },
      { x: 165, w: 9, h: 19, fill: '#F8F0E4' },
    ],
  },
  {
    bottom: 167,
    books: [
      { x: 68, w: 9, h: 21, fill: '#8298AD' },
      { x: 79, w: 11, h: 25, fill: '#C46B46' },
      { x: 92, w: 8, h: 18, fill: '#F8F0E4' },
      { x: 102, w: 12, h: 23, fill: '#8C9A78' },
      { x: 116, w: 8, h: 26, fill: '#D9A441' },
      { x: 126, w: 10, h: 19, fill: '#9C6C7C' },
      { x: 138, w: 12, h: 24, fill: '#9B6A49' },
      { x: 152, w: 11, h: 20, fill: '#C46B46' },
      { x: 165, w: 9, h: 22, fill: '#8C9A78' },
    ],
  },
  {
    bottom: 199,
    books: [
      { x: 68, w: 11, h: 23, fill: '#D9A441' },
      { x: 81, w: 9, h: 19, fill: '#8C9A78' },
      { x: 92, w: 12, h: 25, fill: '#8298AD' },
      { x: 106, w: 8, h: 21, fill: '#C46B46' },
      { x: 116, w: 10, h: 24, fill: '#F8F0E4' },
      { x: 128, w: 8, h: 17, fill: '#9C6C7C' },
      { x: 138, w: 12, h: 26, fill: '#9B6A49' },
      { x: 152, w: 9, h: 20, fill: '#8C9A78' },
      { x: 163, w: 11, h: 23, fill: '#D9A441' },
    ],
  },
  {
    bottom: 224,
    books: [
      { x: 68, w: 10, h: 20, fill: '#C46B46' },
      { x: 80, w: 12, h: 24, fill: '#8298AD' },
      { x: 94, w: 8, h: 18, fill: '#F8F0E4' },
      { x: 104, w: 11, h: 22, fill: '#8C9A78' },
      { x: 117, w: 9, h: 26, fill: '#D9A441' },
      { x: 128, w: 12, h: 21, fill: '#9B6A49' },
      { x: 142, w: 9, h: 19, fill: '#9C6C7C' },
      { x: 153, w: 11, h: 23, fill: '#C46B46' },
      { x: 166, w: 8, h: 17, fill: '#F8F0E4' },
    ],
  },
];

/** 主视觉插画：旧书店、咖啡桌、一只打盹的猫与一盏落地灯 */
export function HeroIllustration() {
  return (
    <svg
      className="ticket-scene"
      viewBox="0 0 520 280"
      role="img"
      aria-label="插画：拱门书架、咖啡桌、打盹的猫和暖色落地灯"
    >
      <defs>
        <clipPath id="scene-clip">
          <rect width="520" height="280" />
        </clipPath>
        <clipPath id="arch-clip">
          <path d="M60 226 V118 A60 60 0 0 1 180 118 V226 Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#scene-clip)">
        {/* 墙面与地板 */}
        <rect width="520" height="280" fill="#EFE3D2" />
        <circle cx="372" cy="104" r="98" fill="#E8CEB2" />
        <circle
          cx="372"
          cy="104"
          r="86"
          fill="none"
          stroke="#1C1917"
          strokeWidth="1.2"
          strokeDasharray="2 8"
          opacity="0.3"
        />
        <rect y="226" width="520" height="54" fill="#E4D2BB" />
        <path d="M0 226 H520" stroke="#1C1917" strokeWidth="2.2" />

        {/* 墙上的小字与装饰星 */}
        <text
          x="496"
          y="36"
          textAnchor="end"
          fontFamily="Figtree Variable, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2.4"
          fill="#1C1917"
        >
          BOOKS &amp; COFFEE
        </text>
        <path d="M386 46 H496" stroke="#1C1917" strokeWidth="1.4" />
        <path d="M262 70 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z" fill="#C46B46" />
        <path d="M300 46 l2 4.6 4.6 2 -4.6 2 -2 4.6 -2-4.6 -4.6-2 4.6-2z" fill="#D9A441" />
        <circle cx="52" cy="64" r="3.5" fill="#1C1917" />
        <circle cx="36" cy="84" r="1.8" fill="#1C1917" />

        {/* 地毯 */}
        <ellipse
          cx="340"
          cy="240"
          rx="108"
          ry="13"
          fill="#DCC3A6"
          stroke="#1C1917"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />

        {/* 拱门书架 */}
        <path
          d="M44 226 V116 A76 76 0 0 1 196 116 V226 Z"
          fill="#7A4E32"
          stroke="#1C1917"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M60 226 V118 A60 60 0 0 1 180 118 V226 Z"
          fill="#F8F0E4"
          stroke="#1C1917"
          strokeWidth="2.2"
        />

        <g clipPath="url(#arch-clip)">
          {SHELVES.map((shelf, shelfIndex) => (
            <g key={shelfIndex}>
              {shelf.books.map((book, bookIndex) => (
                <g key={bookIndex}>
                  <rect
                    x={book.x}
                    y={shelf.bottom - book.h}
                    width={book.w}
                    height={book.h}
                    rx="1.5"
                    fill={book.fill}
                    stroke="#1C1917"
                    strokeWidth="1.6"
                  />
                  <path
                    d={`M${book.x + 2} ${shelf.bottom - book.h + 4.5} H${book.x + book.w - 2}`}
                    stroke="#1C1917"
                    strokeWidth="1.1"
                    opacity="0.55"
                  />
                </g>
              ))}
              <path
                d={`M60 ${shelf.bottom + 1} H180`}
                stroke="#1C1917"
                strokeWidth="2.4"
              />
            </g>
          ))}
        </g>

        {/* 拱门里的吊灯 */}
        <path d="M120 62 V82" stroke="#1C1917" strokeWidth="2" />
        <path
          d="M107 96 Q120 78 133 96 Z"
          fill="#D9A441"
          stroke="#1C1917"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="120" cy="99" r="3.2" fill="#F8F0E4" stroke="#1C1917" strokeWidth="1.3" />

        {/* 打盹的猫 */}
        <g>
          <path
            d="M270 247 C283 246 286 237 279 234"
            fill="none"
            stroke="#1C1917"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <ellipse cx="258" cy="246" rx="18" ry="8.5" fill="#1C1917" />
          <circle cx="239" cy="241" r="8.2" fill="#1C1917" />
          <path
            d="M232 237 L231 227 L239 232 Z M241 232 L247 227 L248 237 Z"
            fill="#1C1917"
            stroke="#1C1917"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M234.5 241 Q237 243.5 239.5 241 M241 241 Q243.5 243.5 246 241"
            fill="none"
            stroke="#F8F0E4"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path d="M228 244 L222 243 M229 246.5 L223 248" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* 绿植 */}
        <g>
          <path d="M222 170 C208 162 200 146 202 132 C218 138 226 152 222 170 Z" fill="#8C9A78" stroke="#1C1917" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M222 164 C238 160 250 146 250 128 C234 132 224 146 222 164 Z" fill="#6F8265" stroke="#1C1917" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M222 158 C214 142 220 124 234 114 C240 130 234 148 222 158 Z" fill="#8C9A78" stroke="#1C1917" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M222 172 C212 166 202 166 194 172 C202 179 214 179 222 172 Z" fill="#6F8265" stroke="#1C1917" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M222 170 C218 156 216 144 216 136 M222 164 C230 152 238 142 244 134" fill="none" stroke="#1C1917" strokeWidth="1.2" opacity="0.55" />
          <path d="M204 194 H240 L235 226 H209 Z" fill="#C46B46" stroke="#1C1917" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="199" y="187" width="46" height="9" rx="3" fill="#D07A52" stroke="#1C1917" strokeWidth="2.2" />
          <path d="M214 206 H230" stroke="#1C1917" strokeWidth="1.4" opacity="0.5" />
        </g>

        {/* 咖啡桌 */}
        <g>
          <path d="M345 194 V224" stroke="#1C1917" strokeWidth="3.2" />
          <path d="M319 226 Q345 217 371 226" fill="none" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />

          {/* 花瓶与枝叶 */}
          <path d="M345 158 C341 146 336 138 330 132" fill="none" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M345 158 C350 144 357 136 364 130" fill="none" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M345 150 C334 150 328 140 330 130 C340 134 346 142 345 150 Z" fill="#8C9A78" stroke="#1C1917" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M347 148 C358 146 366 137 366 126 C355 130 348 138 347 148 Z" fill="#6F8265" stroke="#1C1917" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="330" cy="130" r="5" fill="#D9A441" stroke="#1C1917" strokeWidth="1.6" />
          <circle cx="365" cy="126" r="4.2" fill="#C46B46" stroke="#1C1917" strokeWidth="1.6" />
          <path d="M335 180 L337 158 Q345 150 353 158 L355 180 Z" fill="#E4CCAB" stroke="#1C1917" strokeWidth="2" strokeLinejoin="round" />
          <path d="M337 168 H353" stroke="#1C1917" strokeWidth="1.3" opacity="0.5" />

          {/* 左侧咖啡杯 */}
          <g>
            <path d="M301 150 C297 143 305 139 301 131" fill="none" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
            <path d="M310 149 C314 142 307 137 311 129" fill="none" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
            <ellipse cx="307" cy="180" rx="19" ry="4" fill="#F8F0E4" stroke="#1C1917" strokeWidth="1.8" />
            <path d="M319 164 C329 164 329 174 317 175" fill="none" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M295 160 H319 L316 174 Q307 180 298 174 Z" fill="#F8F0E4" stroke="#1C1917" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M298 168 H316" stroke="#C46B46" strokeWidth="2.6" />
            <ellipse cx="307" cy="160" rx="12" ry="4" fill="#7A4E32" stroke="#1C1917" strokeWidth="2" />
          </g>

          {/* 右侧咖啡杯 */}
          <g>
            <path d="M365 148 C361 141 369 136 365 128" fill="none" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
            <path d="M374 147 C378 140 371 135 375 127" fill="none" stroke="#1C1917" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
            <ellipse cx="371" cy="180" rx="19" ry="4" fill="#F8F0E4" stroke="#1C1917" strokeWidth="1.8" />
            <path d="M383 163 C393 163 393 173 381 174" fill="none" stroke="#1C1917" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M359 159 H383 L380 173 Q371 179 362 173 Z" fill="#C46B46" stroke="#1C1917" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M363 167 H379" stroke="#F8F0E4" strokeWidth="2.4" strokeDasharray="2 3" />
            <ellipse cx="371" cy="159" rx="12" ry="4" fill="#E9D8BE" stroke="#1C1917" strokeWidth="2" />
          </g>

          {/* 桌面 */}
          <rect x="268" y="180" width="154" height="14" rx="7" fill="#7A4E32" stroke="#1C1917" strokeWidth="2.4" />
          <path d="M280 185 H410" stroke="#F8F0E4" strokeWidth="1.4" opacity="0.3" strokeLinecap="round" />
        </g>

        {/* 落地灯 */}
        <g>
          <path d="M446 226 H484" stroke="#1C1917" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M465 226 V92" stroke="#1C1917" strokeWidth="2.8" />
          <path d="M448 92 L455 62 H475 L482 92 Z" fill="#D9A441" stroke="#1C1917" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M455 69 H475" stroke="#1C1917" strokeWidth="1.3" opacity="0.5" />
          <path d="M452 100 l-5 8 M465 102 v9 M478 100 l5 8" stroke="#C46B46" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
