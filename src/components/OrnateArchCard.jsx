export default function OrnateArchCard({
  children,
  pointedBottom = false,
  showRoseCrest = true,
  className = '',
}) {
  return (
    <div className={`relative mx-auto w-full max-w-[376px] ${className}`}>
      {/* Blush Rose Crest crowning the arch peak */}
      {showRoseCrest && (
        <img
          src="/images/rose-crest.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[-18px] left-1/2 z-20 w-36 -translate-x-1/2 drop-shadow-[0_3px_8px_rgba(120,90,80,0.16)]"
        />
      )}

      {/* TOP SCALLOPED MUGHAL ARCH CAP */}
      <svg
        viewBox="0 0 360 92"
        className="block w-full overflow-visible"
        aria-hidden="true"
      >
        {/* Solid cream card fill inside arch */}
        <path
          d="M 12 92 L 12 72 C 12 56, 30 46, 56 46 C 98 46, 130 28, 180 6 C 230 28, 262 46, 304 46 C 330 46, 348 56, 348 72 L 348 92 Z"
          fill="#fdfaf5"
        />
        {/* Outer rose-gold hairline */}
        <path
          d="M 12 92 L 12 72 C 12 56, 30 46, 56 46 C 98 46, 130 28, 180 6 C 230 28, 262 46, 304 46 C 330 46, 348 56, 348 72 L 348 92"
          fill="none"
          stroke="#d1aba0"
          strokeWidth="1.3"
        />
        {/* Middle pearl-beaded line */}
        <path
          d="M 16.5 92 L 16.5 72 C 16.5 59, 32 50.5, 57 50.5 C 99 50.5, 131 32.5, 180 11 C 229 32.5, 261 50.5, 303 50.5 C 328 50.5, 343.5 59, 343.5 72 L 343.5 92"
          fill="none"
          stroke="#d9b7ac"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="0.5 5.5"
        />
        {/* Inner rose-gold hairline */}
        <path
          d="M 21 92 L 21 72 C 21 62, 35 55, 58 55 C 100 55, 132 37, 180 16 C 228 37, 260 55, 302 55 C 325 55, 339 62, 339 72 L 339 92"
          fill="none"
          stroke="#d1aba0"
          strokeWidth="1.1"
        />
      </svg>

      {/* MIDDLE CONTENT BODY WITH MATCHING DOUBLE BEADED SIDE BORDERS */}
      <div className="relative -my-[1px]">
        {/* Outer fill & border aligned identically to SVG x=12..348 */}
        <div
          className="pointer-events-none absolute inset-y-0 bg-[#fdfaf5]"
          style={{
            left: '3.333%',
            right: '3.333%',
            borderLeft: '1.3px solid #d1aba0',
            borderRight: '1.3px solid #d1aba0',
          }}
        />
        {/* Middle pearl-dotted border aligned to SVG x=16.5..343.5 */}
        <div
          className="pointer-events-none absolute inset-y-0"
          style={{
            left: '4.58%',
            right: '4.58%',
            borderLeft: '2.4px dotted #d9b7ac',
            borderRight: '2.4px dotted #d9b7ac',
          }}
        />
        {/* Inner hairline aligned to SVG x=21..339 */}
        <div
          className="pointer-events-none absolute inset-y-0"
          style={{
            left: '5.833%',
            right: '5.833%',
            borderLeft: '1.1px solid #d1aba0',
            borderRight: '1.1px solid #d1aba0',
          }}
        />

        {/* Actual Card Content */}
        <div className="relative z-10 px-9 py-2 text-center">{children}</div>
      </div>

      {/* BOTTOM CAP (Pointed Mughal Arch OR Soft Rounded Bottom) */}
      {pointedBottom ? (
        <svg
          viewBox="0 0 360 92"
          className="block w-full -scale-y-100 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 12 92 L 12 72 C 12 56, 30 46, 56 46 C 98 46, 130 28, 180 6 C 230 28, 262 46, 304 46 C 330 46, 348 56, 348 72 L 348 92 Z"
            fill="#fdfaf5"
          />
          <path
            d="M 12 92 L 12 72 C 12 56, 30 46, 56 46 C 98 46, 130 28, 180 6 C 230 28, 262 46, 304 46 C 330 46, 348 56, 348 72 L 348 92"
            fill="none"
            stroke="#d1aba0"
            strokeWidth="1.3"
          />
          <path
            d="M 16.5 92 L 16.5 72 C 16.5 59, 32 50.5, 57 50.5 C 99 50.5, 131 32.5, 180 11 C 229 32.5, 261 50.5, 303 50.5 C 328 50.5, 343.5 59, 343.5 72 L 343.5 92"
            fill="none"
            stroke="#d9b7ac"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="0.5 5.5"
          />
          <path
            d="M 21 92 L 21 72 C 21 62, 35 55, 58 55 C 100 55, 132 37, 180 16 C 228 37, 260 55, 302 55 C 325 55, 339 62, 339 72 L 339 92"
            fill="none"
            stroke="#d1aba0"
            strokeWidth="1.1"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 360 32"
          className="block w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 12 0 L 12 10 Q 12 24 26 24 L 334 24 Q 348 24 348 10 L 348 0 Z"
            fill="#fdfaf5"
          />
          <path
            d="M 12 0 L 12 10 Q 12 24 26 24 L 334 24 Q 348 24 348 10 L 348 0"
            fill="none"
            stroke="#d1aba0"
            strokeWidth="1.3"
          />
          <path
            d="M 16.5 0 L 16.5 9 Q 16.5 19.5 27 19.5 L 333 19.5 Q 343.5 19.5 343.5 9 L 343.5 0"
            fill="none"
            stroke="#d9b7ac"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="0.5 5.5"
          />
          <path
            d="M 21 0 L 21 8 Q 21 15 28 15 L 332 15 Q 339 15 339 8 L 339 0"
            fill="none"
            stroke="#d1aba0"
            strokeWidth="1.1"
          />
        </svg>
      )}
    </div>
  );
}