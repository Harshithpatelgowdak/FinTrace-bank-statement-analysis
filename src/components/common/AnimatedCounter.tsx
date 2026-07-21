"use client";

import CountUp from "react-countup";

interface AnimatedCounterProps {
  end: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

export default function AnimatedCounter({
  end,
  decimals = 0,
  suffix = "",
  prefix = "",
}: AnimatedCounterProps) {
  return (
    <CountUp
      end={end}
      duration={2.5}
      decimals={decimals}
      separator=","
      prefix={prefix}
      suffix={suffix}
      enableScrollSpy
      scrollSpyOnce
    />
  );
}