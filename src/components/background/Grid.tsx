"use client";

export default function Grid() {
  return (
    <div
      className="absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(212,175,55,.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212,175,55,.15) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }}
    />
  );
}