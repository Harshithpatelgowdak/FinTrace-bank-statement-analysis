"use client";

import { motion } from "framer-motion";


export default function TrustedBy() {
  return (
    <section className="relative py-28">

      
      <div className="flex flex-wrap items-center justify-center gap-16">

        <div className="flex items-center gap-4">
          <img src="/logos/visa.svg" alt="Visa" className="h-8 w-auto" />
          <img src="/logos/mastercard.svg" alt="Mastercard" className="h-8 w-auto" />
          <img src="/logos/paypal.svg" alt="PayPal" className="h-8 w-auto" />
        </div>

      </div>

    </section>
  );
}