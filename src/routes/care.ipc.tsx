import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CareSubNav } from "@/components/CareSubNav";

const URL = "https://www.shangyi-care.com/care/ipc";
const TITLE = "認識間歇性充氣加壓（IPC）";
const DESC = "用動畫認識間歇性充氣加壓的基本運作方式。適不適合使用，請先詢問醫師或護理師。";

export const Route = createFileRoute("/care/ipc")({
  head: () => ({
    meta: [
      { title: `${TITLE}｜上怡生醫` },
      { name: "description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: IpcArticle,
});

function IpcArticle() {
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
      <CareSubNav />
      <iframe
        ref={ref}
        src="/care-ipc/"
        title="氣壓腿套運作動畫"
        className="block min-h-[80vh] w-full border-0"
        style={height ? { height } : undefined}
      />
    </>
  );
}
