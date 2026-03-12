"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import ZodiacCard from "@/components/ZodiacCard";
import { getZodiacSign, type ZodiacSign } from "@/lib/zodiac";

const StarField = dynamic(() => import("@/components/StarField"), { ssr: false });

const MONTHS = [
  "1月", "2月", "3月", "4月", "5月", "6月",
  "7月", "8月", "9月", "10月", "11月", "12月",
];

function getDaysInMonth(month: number): number {
  // Use a non-leap year as default; the actual year doesn't matter for zodiac
  return new Date(2001, month, 0).getDate();
}

export default function Home() {
  const [month, setMonth] = useState<number>(1);
  const [day, setDay] = useState<number>(1);
  const [result, setResult] = useState<ZodiacSign | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const daysInMonth = getDaysInMonth(month);
  // Clamp day if month changes to a shorter month
  const clampedDay = Math.min(day, daysInMonth);

  const handleMonthChange = (m: number) => {
    setMonth(m);
    setDay(Math.min(day, getDaysInMonth(m)));
    setResult(null);
    setError("");
  };

  const handleDayChange = (d: number) => {
    setDay(d);
    setResult(null);
    setError("");
  };

  const handleSubmit = () => {
    setError("");
    setLoading(true);
    setTimeout(() => {
      const sign = getZodiacSign(month, clampedDay);
      if (!sign) {
        setError("星座の判定に失敗しました。入力を確認してください。");
      } else {
        setResult(sign);
      }
      setLoading(false);
    }, 600);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center px-4 py-12 overflow-x-hidden">
      {/* Animated star background */}
      <StarField />

      {/* Background gradients */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0d1b4b] to-[#2d1b69] -z-10" />
      <div className="fixed top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-800/10 blur-[120px] -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-800/10 blur-[120px] -z-10" />

      <div className="relative z-10 w-full max-w-lg">

        {/* Title section */}
        <header className="text-center mb-10">
          <p className="text-yellow-300/60 text-xs tracking-[0.5em] uppercase mb-3 animate-pulse">
            ✦ Celestial Oracle ✦
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-white to-purple-300">
              星座占い
            </span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            生年月日を入力して、あなたの星座と<br className="sm:hidden" />
            運命のメッセージを受け取りましょう
          </p>
        </header>

        {/* Input Card */}
        <div className="rounded-2xl p-[1px] bg-gradient-to-br from-yellow-400/30 via-purple-500/30 to-blue-500/30 mb-8">
          <div className="rounded-2xl bg-white/5 backdrop-blur-md p-6 sm:p-8 border border-white/5">

            <p className="text-center text-slate-300 text-sm mb-6 tracking-wide">
              ── 誕生日を選択してください ──
            </p>

            <div className="flex gap-4 mb-6">
              {/* Month select */}
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-2 tracking-wider uppercase">
                  月
                </label>
                <div className="relative">
                  <select
                    value={month}
                    onChange={(e) => handleMonthChange(Number(e.target.value))}
                    className="w-full appearance-none bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all cursor-pointer"
                  >
                    {MONTHS.map((m, i) => (
                      <option key={m} value={i + 1}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    ▾
                  </span>
                </div>
              </div>

              {/* Day select */}
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-2 tracking-wider uppercase">
                  日
                </label>
                <div className="relative">
                  <select
                    value={clampedDay}
                    onChange={(e) => handleDayChange(Number(e.target.value))}
                    className="w-full appearance-none bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all cursor-pointer"
                  >
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                      (d) => (
                        <option key={d} value={d}>
                          {d}日
                        </option>
                      )
                    )}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    ▾
                  </span>
                </div>
              </div>
            </div>

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full relative overflow-hidden group rounded-xl py-4 font-bold text-base tracking-wider transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, #b45309 0%, #7c3aed 50%, #1d4ed8 100%)",
              }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-white/10 to-yellow-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span className="relative flex items-center justify-center gap-2 text-white">
                {loading ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    星座を読み解いています...
                  </>
                ) : (
                  <>✦ 占う ✦</>
                )}
              </span>
            </button>

            {error && (
              <p className="mt-3 text-center text-red-400 text-sm">{error}</p>
            )}
          </div>
        </div>

        {/* Result */}
        {result && (
          <div>
            <p className="text-center text-yellow-400/70 text-xs tracking-[0.4em] uppercase mb-4 animate-pulse">
              ✦ Your Zodiac Sign ✦
            </p>
            <ZodiacCard sign={result} />
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-600 text-xs">
          <p>✦ Celestial Oracle — 星座占いアプリ ✦</p>
        </footer>
      </div>
    </main>
  );
}
