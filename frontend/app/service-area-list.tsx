"use client";

import { useState } from "react";

type ServiceAreaListProps = {
  areas: readonly string[];
  dark?: boolean;
  language?: "en" | "hi";
};

export default function ServiceAreaList({
  areas,
  dark = false,
  language = "en",
}: ServiceAreaListProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hiddenCount = Math.max(areas.length - 6, 0);
  const showLabel =
    language === "hi"
      ? `सभी ${areas.length} इलाके देखें`
      : `Show all ${areas.length} service areas`;
  const hideLabel = language === "hi" ? "कम इलाके दिखाएं" : "Show fewer areas";

  return (
    <div
      className={`service-area-list${dark ? " dark" : ""}${
        isExpanded ? " is-expanded" : ""
      }`}
    >
      <div className="service-area-chips">
        {areas.map((area) => (
          <span key={area}>{area}</span>
        ))}
      </div>
      {hiddenCount > 0 ? (
        <button
          className="service-area-toggle"
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((current) => !current)}
        >
          {isExpanded ? hideLabel : showLabel}
          <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
        </button>
      ) : null}
    </div>
  );
}
