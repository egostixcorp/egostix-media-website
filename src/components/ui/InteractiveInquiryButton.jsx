"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const InteractiveInquiryButton = ({
  href = "/contact",
  label = "Start a Project",
  className = "",
  onClick,
}) => {
  const content = (
    <span className="inline-flex items-center justify-center gap-2">
      <span>{label}</span>
      <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
    </span>
  );

  const classes = `group key key--primary ${className}`.trim();

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
};

export default InteractiveInquiryButton;
