import Link from "next/link";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="DevPilot AI home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 17.5 11.5 5l2.1 5.2L19 12.5l-8 6.5 1.1-5.5L5 17.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
          <path d="m13.6 10.2 1.2 2.6" stroke="currentColor" strokeLinecap="round" />
        </svg>
      </span>
      <span>
        devpilot<span style={{ color: "#a59eff" }}>.</span>ai
      </span>
    </Link>
  );
}
