"use client";

import { useEffect, useState } from "react";
import type { ZodiacSign } from "@/lib/zodiac";

type Props = {
  sign: ZodiacSign;
};

export default function ZodiacCard({ sign }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Reset then fade in whenever sign changes
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [sign]);

  return (
    <div
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Outer glow wrapper */}
      <div className={`rounded-2xl p-[1px] bg-gradient-to-br from-yellow-400/60 via-purple-500/40 to-blue-500/60 shadow-2xl ${sign.glowColor} animate-glow-pulse`}>
        <div className={`rounded-2xl bg-gradient-to-br ${sign.bgGradient} p-6 sm:p-8`}>

          {/* Header: Symbol + Name */}
          <div className="flex flex-col items-center gap-2 mb-6">
            <div className="relative">
              <span
                className="text-8xl sm:text-9xl select-none animate-float block"
                aria-label={sign.name}
              >
                {sign.symbol}
              </span>
              {/* Glow behind symbol */}
              <div
                className="absolute inset-0 blur-3xl opacity-30 rounded-full -z-10"
                style={{ background: sign.luckyColorHex }}
              />
            </div>

            <div className="text-center">
              <p className="text-slate-400 text-sm tracking-[0.3em] uppercase font-light">
                {sign.nameEn}
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-white to-purple-300 mt-1">
                {sign.name}
              </h2>
              <p className="text-slate-400 text-sm mt-1">{sign.dateRange}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent mb-6" />

          {/* Element & Lucky info */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <InfoBadge label="エレメント" value={sign.element} colorClass={sign.elementColor} />
            <InfoBadge label="ラッキーナンバー" value={String(sign.luckyNumber)} colorClass="text-yellow-300" />
            <InfoBadge
              label="ラッキーカラー"
              value={sign.luckyColor}
              colorClass="text-white"
              dot={sign.luckyColorHex}
            />
          </div>

          {/* Personality */}
          <div className="mb-5">
            <SectionTitle title="性格・特徴" />
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              {sign.personality}
            </p>
          </div>

          {/* Strengths */}
          <div className="mb-5">
            <SectionTitle title="強み" />
            <div className="flex flex-wrap gap-2">
              {sign.strengths.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-yellow-400/30 text-yellow-200 bg-yellow-400/10"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div>
            <SectionTitle title="キーワード" />
            <div className="flex flex-wrap gap-2">
              {sign.keywords.map((k) => (
                <span
                  key={k}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-purple-400/40 text-purple-200 bg-purple-400/10"
                >
                  ✦ {k}
                </span>
              ))}
            </div>
          </div>

          {/* Lucky Color Swatch */}
          <div className="mt-6 flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
            <div
              className="w-10 h-10 rounded-full flex-shrink-0 ring-2 ring-white/20 ring-offset-2 ring-offset-transparent"
              style={{ backgroundColor: sign.luckyColorHex }}
            />
            <div>
              <p className="text-xs text-slate-400 mb-0.5">ラッキーカラー</p>
              <p className="text-sm font-semibold text-white">{sign.luckyColor}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-xs font-semibold tracking-widest text-yellow-400/70 uppercase mb-2">
      {title}
    </h3>
  );
}

function InfoBadge({
  label,
  value,
  colorClass,
  dot,
}: {
  label: string;
  value: string;
  colorClass: string;
  dot?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/5 border border-white/10">
      <p className="text-[10px] text-slate-400 text-center">{label}</p>
      <div className="flex items-center gap-1">
        {dot && (
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: dot }}
          />
        )}
        <p className={`text-sm font-bold ${colorClass}`}>{value}</p>
      </div>
    </div>
  );
}
