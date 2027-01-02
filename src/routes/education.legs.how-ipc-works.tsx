import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { LEGS_BASE } from "@/data/legs";
import { legsHead } from "@/lib/legs-head";

const PAGE = {
  title: "氣壓腿套是怎麼運作的？（動畫）",
  description:
    "用三段動畫認識間歇性充氣加壓：氣囊怎麼按壓小腿、為什麼由下往上、機器怎麼決定休息多久。",
  keywords: "間歇性充氣加壓、IPC、氣壓腿套",
  image: "/education-legs/img/ipc-vs-massager-2.webp",
  html: "",
};

export const Route = createFileRoute("/education/legs/how-ipc-works")({
  head: () => legsHead(`${LEGS_BASE}/how-ipc-works`, PAGE),
  component: HowIpcWorks,
});

function HowIpcWorks() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>();

  // 動畫頁是獨立頁面，依內容高度自動撐開，避免出現兩層捲軸
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let observer: ResizeObserver | undefined;
    const attach = () => {
      const body = frame.contentDocument?.body;
      if (!body) return;
      observer?.disconnect();
      const measure = () => setHeight(Math.ceil(body.getBoundingClientRect().height));
      observer = new ResizeObserver(measure);
      observer.observe(body);
      measure();
    };
    frame.addEventListener("load", attach);
    if (frame.contentDocument?.readyState === "complete") attach();
    return () => {
      observer?.disconnect();
      frame.removeEventListener("load", attach);
    };
  }, []);

  return (
    <>
      <div className="container-page py-5 text-sm text-muted-foreground">
        <Link to="/education/legs" className="hover:text-accent">
          ← 返回腿部循環專區
        </Link>
      </div>
      <iframe
        ref={ref}
        src="/education-legs/ipc/"
        title="氣壓腿套運作動畫"
        className="legs-frame"
        style={height ? { height } : undefined}
      />
    </>
  );
}
