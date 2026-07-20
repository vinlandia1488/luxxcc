import React from "react";

const TIER_LABEL = {
  Legit: { color: "#8a9a7a" },
  "Semi-Legit": { color: "#e8ca75" },
  Blatant: { color: "#c99a4b" },
  Rage: { color: "#ff7e7e" },
  Custom: { color: "#c99a4b" },
};

export default function ConfigCard({ listing, owned, onBuy, onDownload }) {
  const tier = TIER_LABEL[listing.tier] || TIER_LABEL.Custom;
  const previewLines = (listing.preview || "").split("\n").slice(0, 5).join("\n");

  return (
    <div className="space-y-4 rounded-[22px] border border-white/10 bg-[#0b0b0d] p-5 transition-colors hover:border-[#2c2c31]">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-wide text-white">{listing.name}</h3>
        <span
          className="rounded-none px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em]"
          style={{ color: tier.color, border: `1px solid ${tier.color}40`, background: `${tier.color}12` }}
        >
          {listing.tier}
        </span>
      </div>

      {listing.description && (
        <p className="line-clamp-2 text-sm leading-relaxed text-[#9a9a9f]">{listing.description}</p>
      )}

      {previewLines && (
        <div className="overflow-hidden rounded-none border border-white/8 bg-[#080809] p-3">
          <pre className="overflow-hidden whitespace-pre font-mono text-[11px] leading-relaxed text-[#6d6d73]" style={{ maxHeight: "72px" }}>
            {previewLines}
          </pre>
        </div>
      )}

      <div className="flex items-center justify-between pt-0.5">
        <span className="text-sm font-semibold text-[#dcdce0]">
          {Number(listing.price) > 0 ? `$${Number(listing.price).toFixed(2)}` : "Free"}
        </span>

        {owned ? (
          <button
            onClick={() => onDownload?.(listing)}
            className="rounded-none border border-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#cfcfd4] transition-colors hover:text-white"
          >
            Download
          </button>
        ) : (
          <button
            onClick={() => onBuy?.(listing)}
            className="rounded-none border border-[#2c2c31] bg-[#131316] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#dcdce0] transition-colors hover:bg-[#1a1a1e]"
          >
            {Number(listing.price) > 0 ? "Buy" : "Claim"}
          </button>
        )}
      </div>

      {listing.ownerName && (
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#6d6d73]">By {listing.ownerName}</p>
      )}
    </div>
  );
}
