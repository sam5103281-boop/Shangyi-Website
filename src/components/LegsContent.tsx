import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

const PHONE_HREF = "tel:0800222215";
const LINE_URL = "https://line.me/ti/p/@shangyi";

/** 顯示腿部循環衛教專區的內文，並接上進場動畫與 LINE 留言按鈕。 */
export function LegsContent({ html, sticky = true }: { html: string; sticky?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // 進場動畫：沒有 JavaScript 時內容維持可見
    const items = Array.from(root.querySelectorAll(".rv"));
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      for (const el of items) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
      }
      root.classList.add("js");
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("in");
            io?.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      for (const el of items) io.observe(el);
    }

    // 複製留言範本後開啟 LINE
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element | null)?.closest?.("[data-leave]");
      if (!button) return;
      const box = button.parentElement;
      const text = box?.querySelector("[data-leave-msg]")?.textContent ?? "";
      const done = box?.querySelector<HTMLElement>("[data-leave-ok]");
      navigator.clipboard?.writeText(text).then(
        () => {
          if (done) done.hidden = false;
        },
        () => {
          /* 無法複製時仍會開啟 LINE，範本文字可手動選取 */
        },
      );
      trackEvent("click_line", { link_url: LINE_URL, cta_position: "leave_message" });
      window.open(LINE_URL, "_blank", "noopener");
    };
    root.addEventListener("click", onClick);

    return () => {
      io?.disconnect();
      root.removeEventListener("click", onClick);
    };
  }, [html]);

  return (
    <div className="legs-edu" ref={ref}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {sticky && (
        <div className="sticky-cta" role="region" aria-label="聯絡我們">
          <a data-cta-pos="sticky" href={PHONE_HREF}>
            免費電話諮詢
          </a>
          <a className="l" data-cta-pos="sticky" href={LINE_URL}>
            LINE 留言詢問
          </a>
        </div>
      )}
    </div>
  );
}
