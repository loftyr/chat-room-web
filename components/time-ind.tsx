"use client";

import React from "react";

type IndoTimeProps = {
  utcTime: string | Date; // required
  locale?: string; // optional
  showSeconds?: boolean; // optional
  className?: string; // optional styling
};

const TimeInd: React.FC<IndoTimeProps> = ({
  utcTime,
  locale = "en-ID",
  showSeconds = true,
  className = "",
}) => {
  if (!utcTime) return null;

  const dateObj = typeof utcTime === "string" ? new Date(utcTime) : utcTime;

  const formatted = dateObj.toLocaleString(locale, {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12: false,
  });

  return <span className={className}>{formatted}</span>;
};

export default TimeInd;
