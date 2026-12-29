const paths: Record<string, string> = {
  roof: "M4 12 L12 5 L20 12 V20 H4 Z",
  water: "M12 3 C12 3 6 11 6 15 a6 6 0 0 0 12 0 C18 11 12 3 12 3 Z",
  foundation: "M4 18 H20 M6 18 V10 H18 V18 M9 10 V7 H15 V10",
  gutters: "M4 8 H20 V12 H4 Z M7 12 V18 M17 12 V18",
  cleaning: "M5 19 H19 M8 19 V9 H16 V19 M10 9 V6 H14 V9",
  home: "M4 11 L12 4 L20 11 V20 H4 Z M10 20 V14 H14 V20",
  auto: "M4 14 H20 L18 9 H6 Z M7 17 a1.5 1.5 0 1 0 0.1 0 M17 17 a1.5 1.5 0 1 0 0.1 0",
  bundle: "M4 11 L10 6 L16 11 V18 H4 Z M14 12 H20 V18 H14",
  landlord: "M5 20 V8 H12 V20 M12 12 H19 V20 M8 11 H9 M8 15 H9",
  condo: "M6 20 V5 H18 V20 M9 8 H11 M13 8 H15 M9 12 H11 M13 12 H15 M9 16 H11 M13 16 H15",
  renters: "M7 20 V10 L12 6 L17 10 V20 M10 20 V15 H14 V20",
  hvac: "M12 4 V20 M4 12 H20 M7 7 L17 17 M17 7 L7 17",
};

export function OptionIcon({ name }: { name: string }) {
  return (
    <svg className="option-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name] ?? paths.home} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
