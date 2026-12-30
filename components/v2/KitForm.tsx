"use client";

import { useEffect, useRef } from "react";

// Kit (ConvertKit) embed. Kit's script replaces <script data-uid> with its form,
// so we add the script inside this box on mount. Tracking fires once when Kit
// shows its success message.
type W = { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

export default function KitForm({ uid, slug }: { uid: string; slug: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || el.querySelector("form, script")) return;
    const s = document.createElement("script");
    s.async = true;
    s.dataset.uid = uid;
    s.src = `https://brandally-llc.kit.com/${uid}/index.js`;
    el.appendChild(s);

    let fired = false;
    const obs = new MutationObserver(() => {
      const ok = el.querySelector<HTMLElement>(".formkit-alert-success");
      if (!fired && ok && ok.textContent?.trim() && ok.offsetParent !== null) {
        fired = true;
        const w = window as unknown as W;
        w.gtag?.("event", "generate_lead", { lead_magnet: slug });
        w.fbq?.("trackCustom", "LeadMagnetDownload", { lead_magnet: slug });
        obs.disconnect();
      }
    });
    obs.observe(el, { subtree: true, childList: true, attributes: true, characterData: true });
    return () => obs.disconnect();
  }, [uid, slug]);

  return <div ref={box} className="kit-embed min-h-[300px]" />;
}
