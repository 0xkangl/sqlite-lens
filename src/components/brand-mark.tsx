export type BrandMarkProps = {
  size?: number;
  className?: string;
};

/**
 * SQLite Viewer 精密分度页盘徽标（Datum Page Cylinder）：
 * 三层平切存储盘片 + 右侧读写切口 + 工业朱红基准定位点。
 */
export function BrandMark({ size = 18, className }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M 6 9.5 C 6 6.8 10.5 5 16 5 C 21.5 5 26 6.8 26 9.5 C 26 12.2 21.5 14 16 14 C 10.5 14 6 12.2 6 9.5 Z"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M 6 16 C 6 18.7 10.5 20.5 16 20.5 C 20.4 20.5 24.1 19.3 25.4 17.6"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="butt"
      />
      <path
        d="M 6 22.5 C 6 25.2 10.5 27 16 27 C 21.5 27 26 25.2 26 22.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="butt"
      />
      <circle cx="23.5" cy="15.2" r="3.2" fill="var(--signal-accent)" />
    </svg>
  );
}

export default BrandMark;
