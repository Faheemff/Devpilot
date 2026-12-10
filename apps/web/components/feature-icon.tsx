const paths = {
  map: (
    <>
      <rect x="3.5" y="4" width="6" height="5.5" rx="1.2" />
      <rect x="14.5" y="14.5" width="6" height="5.5" rx="1.2" />
      <path d="M9.5 6.8h3a2 2 0 0 1 2 2v5.7" />
      <path d="M12.5 16.8H10a2 2 0 0 1-2-2v-4" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4.2 4.2M8.2 10.8h5.2M10.8 8.2v5.2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.3 19 6v5c0 4.3-2.8 7.8-7 9.7C7.8 18.8 5 15.3 5 11V6l7-2.7Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  book: (
    <>
      <path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v12H7a2 2 0 0 1-2-2V4.5Z" />
      <path d="M5 16.5a2 2 0 0 1 2-2h11M9 8h5M9 11h5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.5 8 4.3-8 4.3-8-4.3 8-4.3Z" />
      <path d="m4 12 8 4.3 8-4.3M4 16.5l8 4 8-4" />
    </>
  ),
  code: (
    <>
      <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
};

export type FeatureIconName = keyof typeof paths;

export function FeatureIcon({ name }: { name: FeatureIconName }) {
  return (
    <span className="feature-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      >
        {paths[name]}
      </svg>
    </span>
  );
}
