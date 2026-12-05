import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
}

export default function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div className="label">
        <span>
          {index} — {label}
        </span>
      </div>
      <h2 className="display section-title">{title}</h2>
    </div>
  );
}
