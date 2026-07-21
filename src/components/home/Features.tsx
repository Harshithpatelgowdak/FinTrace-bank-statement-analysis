"use client";
import FeatureCard from "./FeatureCard";
import {
  BrainCircuit,
  ShieldCheck,
  Network,
  FileSearch,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Intelligence",
    description:
      "Analyze millions of financial transactions using advanced AI models.",
  },
  {
    icon: ShieldCheck,
    title: "Fraud Detection",
    description:
      "Instantly identify suspicious activities with machine learning.",
  },
  {
    icon: Network,
    title: "Network Analysis",
    description:
      "Discover hidden relationships between entities and transactions.",
  },
  {
    icon: FileSearch,
    title: "Smart Investigation",
    description:
      "Generate investigation reports automatically with AI assistance.",
  },
];

export default function Features() {
  return (
    <section
  className="
    relative
    min-h-screen
    flex
    items-center
    justify-center
    py-16
  "
>

      <div className="mx-auto mb-20 max-w-5xl text-center">

<p
  className="
    mx-auto
    mt-8
    max-w-3xl
    text-center
    text-xl
    leading-9
    text-neutral-400
    color: #D4AF37
  "
>  PLATFORM CAPABILITIES
</p>

<h2
  className="
    mx-auto
    max-w-4xl
    text-center
    text-5xl
    font-black
    leading-[1.05]
    md:text-7xl
  "
>          Intelligence that powers
          <br />
          every investigation.
        </h2>
          <br></br>
<p
  className="
    mx-auto
    mt-8
    max-w-3xl
    text-center
    text-xl
    leading-9
    text-neutral-400
  "
>          FinTrace combines AI, graph analytics and financial intelligence
          into one enterprise investigation platform.
        </p>

        <div className="mx-auto mt-20 grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}
        </div>

      </div>

    </section>
  );
}