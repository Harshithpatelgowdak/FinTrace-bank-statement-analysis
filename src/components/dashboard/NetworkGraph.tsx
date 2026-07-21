"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

const nodes = [
  { x: 50, y: 50, size: 22 },

  { x: 22, y: 28, size: 10 },
  { x: 18, y: 70, size: 10 },
  { x: 82, y: 26, size: 10 },
  { x: 78, y: 74, size: 10 },

  { x: 40, y: 15, size: 8 },
  { x: 64, y: 14, size: 8 },
  { x: 32, y: 84, size: 8 },
  { x: 66, y: 86, size: 8 },
];

const lines = [
  [0,1],[0,2],[0,3],[0,4],
  [1,5],[3,6],[2,7],[4,8],
  [5,6],[7,8]
];

export default function NetworkGraph() {
  return (
    <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/80 backdrop-blur-xl p-8">

      <div className="flex items-center justify-between">

        <div>

          <p className="uppercase tracking-[0.3em] text-sm text-[#D4AF37]">
            AI Network
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Entity Relationship Graph
          </h3>

        </div>

        <Cpu className="text-[#D4AF37]" size={28} />

      </div>

      <div className="relative mt-10 h-[340px]">

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {lines.map(([a,b],index)=>(
            <motion.line
              key={index}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="#D4AF37"
              strokeWidth=".4"
              initial={{ pathLength:0 }}
              whileInView={{ pathLength:1 }}
              viewport={{ once:true }}
              transition={{
                duration:1,
                delay:index*0.08
              }}
            />
          ))}
        </svg>

        {nodes.map((node,index)=>(
          <motion.div
            key={index}
            initial={{
              scale:0,
              opacity:0
            }}
            whileInView={{
              scale:1,
              opacity:1
            }}
            viewport={{ once:true }}
            transition={{
              delay:index*0.12
            }}
            animate={{
              scale:[1,1.15,1],
              boxShadow:[
                "0 0 10px rgba(212,175,55,.3)",
                "0 0 28px rgba(212,175,55,.9)",
                "0 0 10px rgba(212,175,55,.3)"
              ]
            }}
            style={{
              left:`${node.x}%`,
              top:`${node.y}%`,
              width:node.size,
              height:node.size
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]"
          />
        ))}

      </div>

    </div>
  );
}