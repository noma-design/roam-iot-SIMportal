"use client";

import { useEffect, useRef, useState } from "react";
import { GHOST_BTN, MaskIcon } from "@/components/ui/MaskIcon";

const GHOST_ACTIONS = [
  { label: "Send SMS", icon: "/assets/icon-sms.svg" },
  { label: "Re-register", icon: "/assets/icon-reregister.svg" },
  { label: "Edit Metadata", icon: "/assets/icon-pencil-ghost.svg" },
  { label: "IMEI Lock", icon: "/assets/icon-imei-lock.svg" },
] as const;

const ICON_SIZE = 20;

export function ManageSimCard() {
  return (
    <section className="card py-6">
      <h2 className="mb-4 text-xl font-medium text-roam-navy">Manage SIM</h2>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 border-b border-[#d7d7d7] pb-3">
          {GHOST_ACTIONS.map((action) => (
            <GhostActionButton key={action.label} label={action.label} icon={action.icon} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="inline-flex h-[44px] items-center justify-center gap-2 rounded-md border border-[#f8ac59] bg-[#f8ac59] px-5 text-[15px] font-medium text-white shadow-[0_2px_6px_rgba(0,0,0,0.1)] transition-colors hover:brightness-95 active:brightness-90"
          >
            Suspend
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/pause-white.svg" alt="" width={20} height={20} className="size-5" />
          </button>
          <button
            type="button"
            className="inline-flex h-[44px] items-center justify-center gap-2 rounded-md border border-[#dc2626] bg-[#dc2626] px-5 text-[15px] font-medium text-white shadow-[0_2px_6px_rgba(0,0,0,0.1)] transition-colors hover:brightness-95 active:brightness-90"
          >
            Terminate
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/terminate-white.svg"
              alt=""
              width={20}
              height={20}
              className="size-5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

function GhostActionButton({ label, icon }: { label: string; icon: string }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [showIcon, setShowIcon] = useState(true);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    function measure() {
      const el = btnRef.current;
      const labelEl = labelRef.current;
      if (!el || !labelEl) return;

      const style = getComputedStyle(el);
      const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const gap = parseFloat(style.columnGap || style.gap) || 8;
      const needed = padX + labelEl.scrollWidth + gap + ICON_SIZE;
      setShowIcon(el.clientWidth + 0.5 >= needed);
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(btn);
    return () => ro.disconnect();
  }, [label]);

  return (
    <button
      ref={btnRef}
      type="button"
      className={`${GHOST_BTN} w-full min-w-0 overflow-hidden whitespace-nowrap`}
    >
      <span ref={labelRef} className="shrink-0 whitespace-nowrap">
        {label}
      </span>
      {showIcon ? <MaskIcon src={icon} size={ICON_SIZE} /> : null}
    </button>
  );
}
