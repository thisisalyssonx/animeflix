"use client";

import { useState } from "react";

interface StarRatingProps {
  rating: number;
  onRate: (rating: number) => void;
  size?: "sm" | "md" | "lg";
  readonly?: boolean;
}

const SIZES = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
};

export function StarRating({ rating, onRate, size = "md", readonly = false }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = hoverRating || rating;

  return (
    <div
      className="flex items-center gap-0.5"
      onMouseLeave={() => !readonly && setHoverRating(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => !readonly && onRate(star === rating ? 0 : star)}
          onMouseEnter={() => !readonly && setHoverRating(star)}
          className={`${readonly ? "cursor-default" : "cursor-pointer"} transition-all duration-200 ${
            !readonly ? "hover:scale-125 active:scale-95" : ""
          }`}
        >
          <svg
            className={`${SIZES[size]} transition-colors duration-200`}
            fill={star <= displayRating ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
          </svg>
          <style jsx>{`
            button svg {
              color: ${star <= displayRating ? "#f59e0b" : "#525252"};
            }
            button:hover svg {
              color: ${!readonly && star <= (hoverRating || rating) ? "#fbbf24" : !readonly ? "#78716c" : "#525252"};
            }
          `}</style>
        </button>
      ))}
    </div>
  );
}
