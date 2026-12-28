import React from 'react';
import type { StimulusGroup } from '../types/cbt';

interface StimulusVisualsProps {
  stimulus: StimulusGroup;
}

export const StimulusVisuals: React.FC<StimulusVisualsProps> = ({ stimulus }) => {
  if (stimulus.visualType === 'discount-table' && stimulus.tableData) {
    return (
      <div className="my-4 rounded-xl border border-slate-200 overflow-hidden bg-white">
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[520px] text-left border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white text-sm font-semibold">
                {stimulus.tableData.columns.map((col) => (
                  <th key={col} className="py-3 px-4 border-b border-blue-700 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm sm:text-[15px] text-slate-800 divide-y divide-slate-200">
              {stimulus.tableData.rows.map((row, idx) => (
                <tr key={row.item} className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">{row.item}</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">{row.price}</td>
                  <td className="py-3 px-4 font-medium text-blue-700 whitespace-nowrap">{row.storeA}</td>
                  <td className="py-3 px-4 font-medium text-amber-700 whitespace-nowrap">{row.storeB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sm:hidden px-3 py-1.5 bg-slate-50 border-t border-slate-200 text-[11px] font-medium text-slate-500 text-right">
          Geser tabel ke samping →
        </div>
      </div>
    );
  }

  if (stimulus.visualType === 'lampshade-geometry') {
    return (
      <div className="my-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Realistic SVG illustration of the trapezoid lampshade */}
        <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 320 210"
            className="w-full max-w-[280px] h-auto"
            role="img"
            aria-label="Ilustrasi kap lampu berbentuk limas persegi terpancung"
          >
            <defs>
              <linearGradient id="shadeFront" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#92623a" />
                <stop offset="48%" stopColor="#b07d4f" />
                <stop offset="100%" stopColor="#7a4e2a" />
              </linearGradient>
              <linearGradient id="shadeSide" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5e3a1e" />
                <stop offset="100%" stopColor="#7a4d28" />
              </linearGradient>
              <linearGradient id="innerGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#fde68a" stopOpacity="0.2" />
              </linearGradient>
              <pattern id="fabricLines" width="6" height="6" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#452711" strokeWidth="0.9" strokeOpacity="0.35" />
              </pattern>
            </defs>
            {/* Soft shadow underneath */}
            <ellipse cx="160" cy="176" rx="112" ry="16" fill="#cbd5e1" fillOpacity="0.55" />
            {/* Inner glow peek at bottom */}
            <polygon points="56,162 204,174 268,148 124,138" fill="url(#innerGlow)" />
            {/* Back-left open rim line */}
            <polygon points="122,42 198,42 224,52 96,52" fill="#fde68a" fillOpacity="0.55" stroke="#5e3a1e" strokeWidth="2" />
            {/* Right face */}
            <polygon points="198,42 224,52 268,148 204,174" fill="url(#shadeSide)" stroke="#452711" strokeWidth="1.2" />
            <polygon points="198,42 224,52 268,148 204,174" fill="url(#fabricLines)" />
            {/* Front face */}
            <polygon points="96,52 224,52 268,148 56,162" fill="none" />
            <polygon points="122,42 198,42 204,174 56,162" fill="url(#shadeFront)" stroke="#452711" strokeWidth="1.2" />
            <polygon points="122,42 198,42 204,174 56,162" fill="url(#fabricLines)" />
            {/* Clean brass frame edges */}
            <path d="M56 162 L204 174 L268 148" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M122 42 L198 42 L224 52" fill="none" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M122 42 L96 52 L56 162" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
            {/* Left slight perspective side */}
            <polygon points="96,52 122,42 56,162" fill="#6b4423" fillOpacity="0.88" stroke="#452711" strokeWidth="1" />
          </svg>
          <figcaption className="mt-2 text-xs font-medium text-slate-500 text-center">
            Ilustrasi model kap lampu kain (terbuka atas &amp; bawah)
          </figcaption>
        </figure>

        {/* Exact geometric diagram of truncated square pyramid */}
        <figure className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 340 270"
            className="w-full max-w-[320px] h-auto"
            role="img"
            aria-label="Diagram geometri limas persegi terpancung dengan rusuk atas 9 cm, rusuk alas 27 cm, dan rusuk tegak 15 cm"
          >
            {/* Labels for regions */}
            <text x="232" y="76" fontSize="13" fontWeight="700" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif">
              Bagian I
            </text>
            <line x1="196" y1="73" x2="225" y2="73" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="232" y="168" fontSize="13" fontWeight="700" fill="#0057ff" fontFamily="Plus Jakarta Sans, sans-serif">
              Bagian II
            </text>
            <text x="232" y="183" fontSize="11" fill="#64748b" fontFamily="DM Sans, sans-serif">
              (Kap Lampu)
            </text>
            <line x1="205" y1="168" x2="226" y2="168" stroke="#0057ff" strokeWidth="1.2" />

            {/* Bagian I (dashed top cut pyramid) */}
            <line x1="145" y1="26" x2="108" y2="112" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="145" y1="26" x2="176" y2="112" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="145" y1="26" x2="196" y2="96" stroke="#64748b" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="145" y1="26" x2="128" y2="96" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />

            {/* Top square EFGH fill */}
            <polygon points="108,112 176,112 196,96 128,96" fill="#dbeafe" fillOpacity="0.65" />

            {/* Bagian II shaded faces */}
            <polygon points="108,112 176,112 184,226 60,226" fill="#eff6ff" fillOpacity="0.55" />
            <polygon points="176,112 196,96 226,192 184,226" fill="#bfdbfe" fillOpacity="0.55" />

            {/* Hidden back edges */}
            <line x1="128" y1="96" x2="102" y2="192" stroke="#64748b" strokeWidth="1.4" strokeDasharray="5 4" />
            <line x1="102" y1="192" x2="60" y2="226" stroke="#64748b" strokeWidth="1.4" strokeDasharray="5 4" />
            <line x1="102" y1="192" x2="226" y2="192" stroke="#64748b" strokeWidth="1.4" strokeDasharray="5 4" />
            <line x1="128" y1="96" x2="196" y2="96" stroke="#0f172a" strokeWidth="2" />
            <line x1="128" y1="96" x2="108" y2="112" stroke="#0f172a" strokeWidth="2" />

            {/* Solid visible edges of Bagian II */}
            <polygon points="108,112 176,112 184,226 60,226" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
            <polyline points="176,112 196,96 226,192 184,226" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />

            {/* Vertex Dots */}
            <circle cx="145" cy="26" r="3" fill="#475569" />

            {/* Vertex Labels */}
            <text x="141" y="18" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">T</text>
            <text x="93" y="114" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">E</text>
            <text x="163" y="128" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">F</text>
            <text x="200" y="96" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">G</text>
            <text x="116" y="91" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">H</text>
            <text x="44" y="232" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">A</text>
            <text x="184" y="242" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">B</text>
            <text x="232" y="198" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">C</text>
            <text x="102" y="184" fontSize="13" fontWeight="700" fill="#64748b" fontFamily="Plus Jakarta Sans, sans-serif">D</text>

            {/* Dimensions */}
            <rect x="76" y="88" width="42" height="19" rx="4" fill="#ffffff" fillOpacity="0.95" stroke="#0057ff" strokeWidth="1" />
            <text x="97" y="101" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0057ff" fontFamily="IBM Plex Mono, monospace">9 cm</text>

            <rect x="33" y="156" width="49" height="19" rx="4" fill="#ffffff" fillOpacity="0.95" stroke="#d97706" strokeWidth="1" />
            <text x="57.5" y="169" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309" fontFamily="IBM Plex Mono, monospace">15 cm</text>

            <rect x="97" y="234" width="52" height="20" rx="4" fill="#ffffff" fillOpacity="0.95" stroke="#059669" strokeWidth="1" />
            <text x="123" y="248" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857" fontFamily="IBM Plex Mono, monospace">27 cm</text>
          </svg>
          <figcaption className="mt-1 text-xs font-medium text-slate-500 text-center">
            Rancangan limas persegi terpancung (HE = 9 cm, AE = 15 cm, AB = 27 cm)
          </figcaption>
        </figure>
      </div>
    );
  }

  if (stimulus.visualType === 'soybean-charts') {
    // Exact pie chart angles from total 5000 kg:
    // Day 1: 1250 (25% = 90 deg) from -90 deg to 0 deg
    // Day 3: 2250 (45% = 162 deg) from 0 deg to 162 deg
    // Day 2: 1500 (30% = 108 deg) from 162 deg to 270 deg (-90 deg)
    return (
      <div className="my-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Pie Chart */}
        <figure className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col items-center justify-center">
          <div className="text-xs font-semibold text-slate-600 mb-2 text-center">
            Kebutuhan Bahan Baku Kedelai (kg)
          </div>
          <svg
            viewBox="0 0 240 240"
            className="w-full max-w-[220px] h-auto"
            role="img"
            aria-label="Diagram lingkaran kebutuhan kedelai: Hari ke-1 1.250 kg, Hari ke-2 1.500 kg, Hari ke-3 2.250 kg"
          >
            {/* Center (120,120), r=92 */}
            {/* Day 1: 25% (-90° to 0°): top to right */}
            <path
              d="M 120 120 L 120 28 A 92 92 0 0 1 212 120 Z"
              fill="#0057ff"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            {/* Day 3: 45% (0° to 162°): right to bottom-left */}
            <path
              d="M 120 120 L 212 120 A 92 92 0 0 1 32.5 148.4 Z"
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            {/* Day 2: 30% (162° to 270°): bottom-left to top */}
            <path
              d="M 120 120 L 32.5 148.4 A 92 92 0 0 1 120 28 Z"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="2.5"
            />

            {/* Slice Labels */}
            <text x="158" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" fontFamily="DM Sans, sans-serif">
              Hari ke-1
            </text>
            <text x="158" y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" fontFamily="IBM Plex Mono, monospace">
              1.250
            </text>

            <text x="76" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff" fontFamily="DM Sans, sans-serif">
              Hari ke-2
            </text>
            <text x="76" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" fontFamily="IBM Plex Mono, monospace">
              1.500
            </text>

            <text x="128" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Hari ke-3
            </text>
            <text x="128" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
              2.250
            </text>
          </svg>
          <div className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
            Total 3 hari: <strong className="text-slate-900">5.000 kg</strong>
          </div>
        </figure>

        {/* Faithful Flowchart SVG */}
        <figure className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 flex flex-col items-center justify-center overflow-x-auto">
          <div className="text-xs font-semibold text-slate-600 mb-2 text-center">
            Diagram Alir Pengolahan Kedelai
          </div>
          <svg
            viewBox="0 0 560 390"
            className="w-full min-w-[320px] max-w-[540px] h-auto"
            role="img"
            aria-label="Diagram alir pengolahan kedelai menjadi tempe 400 gram, tempe 200 gram, tahu potong, dan susu kedelai"
          >
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
              </marker>
            </defs>

            {/* Mulai */}
            <rect x="44" y="12" width="102" height="32" rx="16" fill="#0f172a" />
            <text x="95" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff" fontFamily="DM Sans, sans-serif">
              Mulai
            </text>
            <line x1="95" y1="44" x2="95" y2="66" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />

            {/* Bahan baku kedelai (parallelogram) */}
            <polygon points="40,68 164,68 150,104 26,104" fill="#eff6ff" stroke="#0057ff" strokeWidth="1.6" />
            <text x="95" y="83" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Bahan baku
            </text>
            <text x="95" y="97" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              kedelai
            </text>
            <line x1="95" y1="104" x2="95" y2="128" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />

            {/* Decision 1: Impor? */}
            <polygon points="95,130 148,158 95,186 42,158" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="95" y="162" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e" fontFamily="DM Sans, sans-serif">
              Impor?
            </text>

            {/* Impor -> Ya -> Pembuatan tempe */}
            <line x1="148" y1="158" x2="188" y2="158" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <text x="167" y="151" textAnchor="middle" fontSize="11" fontWeight="700" fontStyle="italic" fill="#047857">Ya</text>
            <rect x="190" y="138" width="98" height="40" rx="6" fill="#eff6ff" stroke="#0057ff" strokeWidth="1.6" />
            <text x="239" y="155" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">Pembuatan</text>
            <text x="239" y="170" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">tempe</text>

            {/* Pembuatan tempe -> Ukuran 400 g? */}
            <line x1="288" y1="158" x2="318" y2="158" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <polygon points="366,128 416,158 366,188 316,158" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="366" y="155" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">Ukuran</text>
            <text x="366" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">400 gram?</text>

            {/* Ukuran 400 g -> Ya -> Tempe 400 gram */}
            <line x1="416" y1="158" x2="452" y2="158" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <text x="434" y="151" textAnchor="middle" fontSize="11" fontWeight="700" fontStyle="italic" fill="#047857">Ya</text>
            <polygon points="462,138 548,138 536,178 450,178" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="499" y="155" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">Tempe</text>
            <text x="499" y="169" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">400 gram</text>

            {/* Ukuran 400 g -> Tidak -> Tempe 200 gram */}
            <line x1="366" y1="188" x2="366" y2="216" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <text x="386" y="206" fontSize="11" fontWeight="700" fontStyle="italic" fill="#b91c1c">Tidak</text>
            <polygon points="326,218 416,218 404,256 314,256" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="366" y="234" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">Tempe</text>
            <text x="366" y="248" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">200 gram</text>

            {/* Impor -> Tidak -> Tahu? */}
            <line x1="95" y1="186" x2="95" y2="212" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <text x="72" y="203" fontSize="11" fontWeight="700" fontStyle="italic" fill="#b91c1c">Tidak</text>
            <polygon points="95,214 142,238 95,262 48,238" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
            <text x="95" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">Tahu?</text>

            {/* Tahu? -> Ya -> Pembuatan tahu -> tahu potong */}
            <line x1="142" y1="238" x2="180" y2="238" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <text x="160" y="231" textAnchor="middle" fontSize="11" fontWeight="700" fontStyle="italic" fill="#047857">Ya</text>
            <rect x="182" y="218" width="98" height="40" rx="6" fill="#eff6ff" stroke="#0057ff" strokeWidth="1.6" />
            <text x="231" y="235" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">Pembuatan</text>
            <text x="231" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">tahu</text>
            <line x1="231" y1="258" x2="231" y2="282" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <polygon points="190,284 282,284 270,318 178,318" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="230" y="299" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">Tahu</text>
            <text x="230" y="312" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">potong</text>

            {/* Tahu? -> Tidak -> Pembuatan susu kedelai -> susu kedelai */}
            <line x1="95" y1="262" x2="95" y2="282" stroke="#475569" strokeWidth="1.6" markerEnd="url(#arrow)" />
            <text x="115" y="276" fontSize="11" fontWeight="700" fontStyle="italic" fill="#b91c1c">Tidak</text>
            <rect x="36" y="284" width="118" height="36" rx="6" fill="#eff6ff" stroke="#0057ff" strokeWidth="1.6" />
            <text x="95" y="299" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f172a">Pembuatan susu</text>
            <text x="95" y="313" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f172a">kedelai</text>
            <line x1="95" y1="320" x2="95" y2="334" stroke="#475569" strokeWidth="1.6" />
            <polygon points="50,334 150,334 138,364 38,364" fill="#dcfce7" stroke="#059669" strokeWidth="1.5" />
            <text x="95" y="353" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065f46">Susu kedelai</text>

            {/* Join lines to Selesai */}
            <polyline points="499,178 499,348 398,348" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <polyline points="366,256 366,332" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <polyline points="231,318 231,348 300,348" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="145" y1="348" x2="231" y2="348" stroke="#475569" strokeWidth="1.5" />

            {/* Selesai */}
            <rect x="302" y="332" width="94" height="32" rx="16" fill="#0f172a" />
            <text x="349" y="352" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
              Selesai
            </text>
          </svg>
        </figure>
      </div>
    );
  }

  if (stimulus.visualType === 'oil-spill') {
    return (
      <figure className="my-4 rounded-xl border border-slate-200 bg-sky-50/60 p-4 flex flex-col items-center">
        <svg
          viewBox="0 0 460 130"
          className="w-full max-w-[460px] h-auto"
          role="img"
          aria-label="Skema dua tumpahan minyak A dan B dengan jarak antar pusat 192 meter"
        >
          {/* Distance baseline */}
          <line x1="115" y1="106" x2="355" y2="106" stroke="#0057ff" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="115" y1="60" x2="115" y2="112" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="355" y1="60" x2="355" y2="112" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="190" y="95" width="90" height="20" rx="5" fill="#ffffff" stroke="#0057ff" strokeWidth="1" />
          <text x="235" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0057ff" fontFamily="IBM Plex Mono, monospace">
            d = 192 m
          </text>

          {/* Spill A */}
          <circle cx="115" cy="58" r="36" fill="#0f172a" fillOpacity="0.82" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="115" cy="58" r="3" fill="#fbbf24" />
          <line x1="115" y1="58" x2="151" y2="58" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="115" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif">
            A
          </text>
          <text x="115" y="76" textAnchor="middle" fontSize="10.5" fill="#bae6fd" fontFamily="IBM Plex Mono, monospace">
            r₀ = 8 m
          </text>
          <text x="115" y="15" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
            2× lipat / 2 jam
          </text>

          {/* Spill B */}
          <circle cx="355" cy="58" r="20" fill="#1e293b" fillOpacity="0.85" stroke="#f59e0b" strokeWidth="2.5" />
          <circle cx="355" cy="58" r="2.8" fill="#38bdf8" />
          <line x1="355" y1="58" x2="375" y2="58" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="355" y="49" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif">
            B
          </text>
          <text x="355" y="92" textAnchor="middle" fontSize="10.5" fill="#334155" fontFamily="IBM Plex Mono, monospace">
            r₀ = 2 m
          </text>
          <text x="355" y="15" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
            4× lipat / 2 jam
          </text>
        </svg>
        <figcaption className="mt-1 text-xs text-slate-600 text-center">
          Ilustrasi skematis awal (<span className="font-mono">t = 0</span>, tidak sesuai skala sebenarnya) · tebal awal sama <span className="font-mono">0,8 m</span>
        </figcaption>
      </figure>
    );
  }

  return null;
};
