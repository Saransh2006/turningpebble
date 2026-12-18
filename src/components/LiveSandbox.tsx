"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Sparkles, Wifi } from "lucide-react";

type AccentKey = "terracotta" | "cobalt" | "emerald" | "charcoal";

const ACCENTS: {
  id: AccentKey;
  label: string;
  hex: string;
  btnText: string;
}[] = [
  { id: "terracotta", label: "Terracotta", hex: "#C83E21", btnText: "#F2EDE4" },
  { id: "cobalt", label: "Cobalt", hex: "#1E3FD8", btnText: "#F2EDE4" },
  { id: "emerald", label: "Emerald", hex: "#047857", btnText: "#F2EDE4" },
  { id: "charcoal", label: "Charcoal", hex: "#121211", btnText: "#F2EDE4" },
];

const SPARKS = [
  { x: -56, y: -34, color: "#E8451E" },
  { x: 64, y: -36, color: "#1E3FD8" },
  { x: -38, y: 26, color: "#047857" },
  { x: 54, y: 24, color: "#10B981" },
  { x: 8, y: -44, color: "#E8451E" },
];

const SPRING = { type: "spring" as const, stiffness: 320, damping: 24 };

export default function LiveSandbox() {
  const [productName, setProductName] = useState(
    "Glen Auto-Clean Chimney 60cm"
  );
  const [rawPrice, setRawPrice] = useState("18990");
  const [inStock, setInStock] = useState(true);
  const [flashSale, setFlashSale] = useState(false);
  const [sparkKey, setSparkKey] = useState(0);
  const [accent, setAccent] = useState<AccentKey>("terracotta");

  const parsedPrice = Math.max(0, Number(rawPrice) || 0);
  const finalPrice = flashSale
    ? Math.round(parsedPrice * 0.85)
    : parsedPrice;
  const activeSwatch =
    ACCENTS.find((a) => a.id === accent) ?? ACCENTS[0];

  const handleToggleSale = () => {
    setFlashSale((prev) => {
      const next = !prev;
      if (next) setSparkKey((k) => k + 1);
      return next;
    });
  };

  return (
    <section
      id="sandbox"
      className="rounded-3xl border border-[#F2EDE4]/10 bg-[#1C1B19] px-6 py-12 sm:p-12 lg:p-14 text-[#F2EDE4]"
    >
      <div>
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#F2EDE4]/12 pb-8">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E8451E]">
              LIVE SANDBOX
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.96] text-[#F2EDE4]">
              We build the engine.{" "}
              <span className="font-serif-accent italic font-normal text-[#E8451E]">
                You hold the keys.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#8F8A82]">
            Edit anything on the left and watch the live mobile storefront
            respond instantly—zero code, zero developer fees.
          </p>
        </div>

        {/* Interactive Split Exhibit */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          {/* Left Controls */}
          <div className="lg:col-span-6 rounded-2xl border border-[#F2EDE4]/12 bg-[#121211] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EDE4]/12 pb-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8A82]">
                OWNER DASHBOARD CONTROLLER
              </span>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#10B981]">
                  ● LIVE SYNC • ₹0 DEV FEE
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="sb-product-name"
                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F8A82] block mb-2"
                >
                  Product Name
                </label>
                <input
                  id="sb-product-name"
                  type="text"
                  maxLength={48}
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full rounded-xl border border-[#F2EDE4]/12 bg-[#1C1B19] px-4 py-3 text-sm text-[#F2EDE4] focus:border-[#E8451E] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="sb-product-price"
                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#8F8A82] block mb-2"
                >
                  Price (₹)
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-[#E8451E]">
                    ₹
                  </span>
                  <input
                    id="sb-product-price"
                    type="number"
                    min={0}
                    max={999999}
                    value={rawPrice}
                    onChange={(e) => setRawPrice(e.target.value)}
                    className="w-full rounded-xl border border-[#F2EDE4]/12 bg-[#1C1B19] pl-9 pr-4 py-3 font-mono text-sm text-[#F2EDE4] focus:border-[#E8451E] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Stock Toggle */}
                <div className="flex items-center justify-between rounded-xl border border-[#F2EDE4]/12 bg-[#1C1B19] px-4 py-3.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#8F8A82] block">
                      Stock
                    </span>
                    <span
                      className={`mt-0.5 block text-sm font-semibold ${
                        inStock ? "text-[#10B981]" : "text-rose-400"
                      }`}
                    >
                      {inStock ? "In Stock" : "Sold Out"}
                    </span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={inStock}
                    aria-label="Toggle Stock Status"
                    onClick={() => setInStock((v) => !v)}
                    className={`relative flex h-7 w-12 items-center rounded-full p-1 transition-colors ${
                      inStock ? "bg-[#10B981]" : "bg-[#F2EDE4]/20"
                    }`}
                  >
                    <motion.span
                      layout
                      transition={SPRING}
                      className={`h-5 w-5 rounded-full bg-white ${
                        inStock ? "ml-auto" : "mr-auto"
                      }`}
                    />
                  </button>
                </div>

                {/* Flash Sale Toggle */}
                <button
                  type="button"
                  aria-pressed={flashSale}
                  onClick={handleToggleSale}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors ${
                    flashSale
                      ? "border-[#F2EDE4] bg-[#F2EDE4] text-[#121211]"
                      : "border-[#F2EDE4]/12 bg-[#1C1B19] text-[#F2EDE4] hover:border-[#F2EDE4]/35"
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.06em] block ${
                        flashSale ? "text-[#E8451E]" : "text-[#8F8A82]"
                      }`}
                    >
                      Flash Sale
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-bold">
                      -15% OFF
                    </span>
                  </div>
                  <Sparkles className="h-4 w-4" />
                </button>
              </div>

              {/* Storefront Accent Swatches */}
              <div className="rounded-xl border border-[#F2EDE4]/12 bg-[#1C1B19] p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#8F8A82] block mb-3">
                  Storefront Accent Swatches
                </span>
                <div className="flex flex-wrap gap-2">
                  {ACCENTS.map((item) => {
                    const active = accent === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setAccent(item.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                          active
                            ? "border-[#F2EDE4] bg-[#F2EDE4] text-[#121211]"
                            : "border-[#F2EDE4]/15 bg-transparent text-[#F2EDE4]/80 hover:border-[#F2EDE4]/40"
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-black/20"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Preview: Warm Bone Mobile Storefront Card */}
          <div className="lg:col-span-6 flex justify-center">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING}
              className="w-full max-w-[340px] rounded-[2.4rem] border border-[#F2EDE4]/15 bg-[#121211] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            >
              <div className="overflow-hidden rounded-[1.9rem] bg-[#EAE4D7] text-[#121211]">
                <div className="flex items-center justify-between px-5 pt-3.5 pb-2 font-mono text-[10px] text-[#6B6660]">
                  <span>9:41</span>
                  <div className="h-3.5 w-16 rounded-full bg-[#121211]" />
                  <Wifi className="h-3.5 w-3.5 text-[#121211]" />
                </div>

                <div className="flex items-center justify-between border-b border-[#121211]/12 px-5 py-2.5">
                  <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#121211]">
                    GLENNEPAL.COM
                  </span>
                  <ShoppingBag className="h-4 w-4 text-[#121211]" />
                </div>

                <div className="relative mx-4 mt-4 flex h-44 items-center justify-center rounded-2xl bg-[#DDD5C6] overflow-hidden">
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-10 rounded-t-md bg-[#121211]" />
                    <div className="h-5 w-36 rounded-b-lg bg-[#F2EDE4] shadow-sm flex items-center justify-center">
                      <span
                        className="h-1.5 w-10 rounded-full"
                        style={{ backgroundColor: activeSwatch.hex }}
                      />
                    </div>
                  </div>

                  <motion.span
                    layout
                    transition={SPRING}
                    className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                      inStock
                        ? "bg-[#10B981]/18 text-[#065F46]"
                        : "bg-rose-200 text-rose-800"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        inStock ? "bg-[#059669]" : "bg-rose-600"
                      }`}
                    />
                    {inStock ? "In Stock" : "Sold Out"}
                  </motion.span>

                  <AnimatePresence>
                    {flashSale && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={SPRING}
                        className="absolute right-3 top-3 rounded-full bg-[#E8451E] px-2.5 py-1 font-mono text-[10px] font-bold text-[#F2EDE4]"
                      >
                        -15% OFF
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6B6660]">
                    LIVE STOREFRONT
                  </span>

                  <motion.h3
                    key={productName}
                    initial={{ opacity: 0.65, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={SPRING}
                    className="mt-1.5 min-h-[2.85rem] font-display text-xl font-extrabold leading-tight tracking-[-0.02em] text-[#121211] break-words"
                  >
                    {productName.trim() || "Untitled Product"}
                  </motion.h3>

                  <div className="relative mt-3 inline-flex items-baseline gap-2.5">
                    {sparkKey > 0 && flashSale && (
                      <div
                        key={sparkKey}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2"
                      >
                        {SPARKS.map((spark, i) => (
                          <motion.span
                            key={i}
                            initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                            animate={{
                              x: spark.x,
                              y: spark.y,
                              opacity: 0,
                              scale: 1.25,
                            }}
                            transition={{ duration: 0.55, ease: "easeOut" }}
                            style={{ backgroundColor: spark.color }}
                            className="absolute h-2 w-2 rounded-full"
                          />
                        ))}
                      </div>
                    )}

                    <motion.span
                      key={finalPrice}
                      initial={{ opacity: 0.6, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={SPRING}
                      className="font-display text-2xl font-extrabold text-[#121211]"
                    >
                      ₹{finalPrice.toLocaleString("en-IN")}
                    </motion.span>

                    {flashSale && parsedPrice > 0 && (
                      <span className="font-mono text-xs text-[#6B6660] line-through">
                        ₹{parsedPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    disabled={!inStock}
                    whileTap={inStock ? { scale: 0.97 } : undefined}
                    transition={SPRING}
                    style={{
                      backgroundColor: inStock ? activeSwatch.hex : "#CFC7B8",
                      color: inStock ? activeSwatch.btnText : "#6B6660",
                    }}
                    className={`mt-5 w-full rounded-full py-3 font-display text-xs font-bold uppercase tracking-[0.04em] transition-colors ${
                      inStock ? "" : "cursor-not-allowed"
                    }`}
                  >
                    {inStock ? "Buy Now — Instant Checkout" : "Sold Out"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
