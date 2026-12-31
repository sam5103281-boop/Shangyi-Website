import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { CareSubNav } from "@/components/CareSubNav";

export const Route = createFileRoute("/care/ipc")({
  head: () => ({
    meta: [
      { title: "認識間歇性充氣加壓（IPC）｜上怡生醫" },
      {
        name: "description",
        content:
          "了解三段式腿套的加壓順序、壓力梯度與靜脈血液回填時間測量，並比較一般氣壓按摩設備的設計差異。",
      },
    ],
    links: [
      { rel: "canonical", href: "https://www.shangyi-care.com/care/ipc" },
    ],
  }),
  component: IpcArticle,
});

function IpcArticle() {
  return (
    <>
      <CareSubNav />
      <div className="container-page">
        <article className="sy-ipc">
          <style>{styles}</style>
          <h1 className="font-display">認識間歇性充氣加壓</h1>
          <p>
            間歇性充氣加壓（Intermittent Pneumatic Compression，簡稱
            IPC）是一種透過氣囊反覆充氣與洩氣，對肢體施加規律壓力的技術。
          </p>
          <p>
            以腿部使用的多段式 IPC
            為例，腿套內設有多個獨立氣囊，由主機控制各段氣囊的充氣順序、壓力大小及加壓間隔。
          </p>
          <p>其運作方式具有兩項主要特點：</p>
          <ul>
            <li>
              <strong>分段加壓</strong>
              　各段氣囊依照預設程序逐一充氣，分別對腿部不同位置施加壓力。
            </li>
            <li>
              <strong>方向性加壓</strong>
              　從肢體遠端往靠近心臟的方向依序加壓，使壓力由下往上逐步建立。
            </li>
          </ul>
          <p>
            使用時，隨著氣囊依序充氣，可以感受到腿套由下往上逐段收緊，洩氣後再放鬆，形成規律的加壓循環。
          </p>
          <h2 className="font-display">順序梯度加壓</h2>
          <p>除了充氣順序，各段氣囊的壓力分布也是加壓技術的重要設計。</p>
          <p>
            腿部靜脈血液主要由下往上流向心臟。順序梯度加壓依循這個方向，將下段壓力設定得較高，再往上逐段降低，形成壓力梯度。
          </p>
          <p>
            以三段式小腿氣囊為例，下段、中段及上段的預設壓力分別為{" "}
            <strong>45、40、30 mmHg</strong>。
          </p>
          <p>
            當下一段氣囊開始充氣時，前一段仍維持原有壓力，使各段壓力能夠連續建立。待上段達到預設壓力後，三段氣囊同步洩氣。
          </p>
          <Sequence />
          <h2 className="font-display">靜脈血液回填時間測量</h2>
          <p>
            氣囊加壓時，腿部靜脈中的部分血液會往上移動。當氣囊洩氣、外部壓力解除後，靜脈便會逐漸重新充滿血液。
          </p>
          <p>
            這段過程所需要的時間，稱為
            <strong>靜脈血液回填時間（Venous Refill Time，VRT）</strong>。
          </p>
          <p>
            每個人的回填時間可能有所不同，也會受到身體姿勢等因素影響。因此，部分
            IPC 設備具備靜脈血液回填偵測功能（Venous Refill
            Detection，VRD），作為設定加壓間隔的依據。
          </p>
          <h3>回填時間的測量原理</h3>
          <p>
            隨著靜脈逐漸重新充盈，腿部體積也會產生細微變化。透過與小腿保持接觸的氣囊，設備可以感測這些變化所產生的壓力差異。
          </p>
          <p>
            當壓力變化逐漸趨於平穩，設備便能據此估算回填時間，設定後續兩次加壓之間的等待間隔。
          </p>
          <Refill />
          <h2 className="font-display">IPC 與一般氣壓按摩設備的差異</h2>
          <p>
            氣壓按摩設備與 IPC
            都可能採用氣囊設計，部分按摩設備也具備分段加壓及強度調整功能，因此在外觀與使用感受上容易混淆。
          </p>
          <p>兩者的主要差異在於設計用途、壓力控制方式及加壓程序。</p>
          <table aria-label="一般氣壓按摩設備與三段式梯度加壓設備比較">
            <thead>
              <tr>
                <th scope="col">比較項目</th>
                <th scope="col">一般氣壓按摩設備</th>
                <th scope="col">三段式梯度加壓設備（IPC）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">設計用途</th>
                <td>肌肉按摩與日常放鬆</td>
                <td>依預設程序進行間歇性加壓</td>
              </tr>
              <tr>
                <th scope="row">壓力設定</th>
                <td>部分機型可自行調整按摩強度</td>
                <td>各段採固定預設壓力</td>
              </tr>
              <tr>
                <th scope="row">加壓順序</th>
                <td>依機型及按摩模式而異</td>
                <td>由小腿下段向上依序加壓</td>
              </tr>
              <tr>
                <th scope="row">壓力分布</th>
                <td>依機型及按摩程序而異</td>
                <td>由下往上逐段降低</td>
              </tr>
              <tr>
                <th scope="row">洩氣方式</th>
                <td>依按摩程序而異</td>
                <td>三段氣囊同步洩氣</td>
              </tr>
              <tr>
                <th scope="row">加壓間隔</th>
                <td>依預設按摩程序運作</td>
                <td>依開機後首次測得的回填時間設定</td>
              </tr>
              <tr>
                <th scope="row">溫熱功能</th>
                <td>部分機型具備</td>
                <td>未配置</td>
              </tr>
              <tr>
                <th scope="row">滾輪揉捏</th>
                <td>部分機型具備</td>
                <td>未配置</td>
              </tr>
            </tbody>
          </table>
          <small>
            本表以常見氣壓按摩設備及具回填偵測功能的三段式梯度加壓設備為例。不同機型的功能與設計有所差異，實際用途及使用限制請參閱各產品使用說明書。
          </small>
          <h2 className="font-display">相關研究與文獻</h2>
          <p>
            間歇性充氣加壓的相關研究涵蓋壓力分布、氣囊設計、靜脈血液回填時間及加壓週期等面向。
          </p>
          <ul>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://pubmed.ncbi.nlm.nih.gov/14745323/"
              >
                壓力設定與血流動力學研究
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://pubmed.ncbi.nlm.nih.gov/18002407/"
              >
                氣囊設計與加壓方式研究
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.muxin-care.com/publications/1702655"
              >
                靜脈血液回填時間與加壓週期研究
              </a>
            </li>
          </ul>
          <small>
            各研究採用的設備及研究條件有所不同，僅供技術原理延伸閱讀。
          </small>
          <a
            href="https://www.muxin-care.com/publications"
            target="_blank"
            rel="noopener noreferrer"
          >
            瀏覽沐欣文獻中心 →
          </a>
        </article>
      </div>
    </>
  );
}

function Player({
  children,
  caption,
}: {
  children: ReactNode;
  caption: string;
}) {
  const [state, setState] = useState("still");
  const [cycle, setCycle] = useState(0);
  function restart() {
    setCycle((n) => n + 1);
    setState("playing");
  }
  return (
    <figure>
      <div
        key={cycle}
        className={state}
        onAnimationEnd={() => setState("done")}
      >
        {children}
      </div>
      <button
        type="button"
        disabled={state === "done"}
        onClick={() => setState(state === "playing" ? "paused" : "playing")}
      >
        {state === "playing"
          ? "暫停"
          : state === "paused"
            ? "繼續播放"
            : state === "done"
              ? "播放完畢"
              : "播放動畫"}
      </button>
      <button type="button" onClick={restart}>
        重新播放
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
function Sequence() {
  return (
    <Player caption="mmHg（毫米汞柱）為壓力單位。數值為本例預設壓力，動畫時間經縮短。">
      <svg
        viewBox="0 0 440 320"
        role="img"
        aria-label="小腿氣囊由下往上依序充氣，三段同步洩氣"
        fill="#163852"
        fontSize="20"
      >
        <image href={leg} x="-30" width="240" height="320" />
        <g transform="translate(-30 0)">
          <path
            d="M108 110 Q138 115 161 106 L169 148 Q137 155 112 150Z"
            fill="#c7dce2"
            opacity="1"
          />
          <path
            className="motion upper"
            d="M108 110 Q138 115 161 106 L169 148 Q137 155 112 150Z"
            fill="#5999a7"
            opacity="1"
          />
          <path
            d="M112 152 Q143 157 169 150 L164 193 Q140 200 115 195Z"
            fill="#c7dce2"
            opacity="1"
          />
          <path
            className="motion mid"
            d="M112 152 Q143 157 169 150 L164 193 Q140 200 115 195Z"
            fill="#237787"
            opacity="1"
          />
          <path
            d="M115 197 Q143 201 164 195 L157 236 Q140 242 116 238Z"
            fill="#c7dce2"
            opacity="1"
          />
          <path
            className="motion lower"
            d="M115 197 Q143 201 164 195 L157 236 Q140 242 116 238Z"
            fill="#173e5d"
            opacity="1"
          />
        </g>
        <path
          d="M57 232V116m-9 11 9-11 9 11"
          fill="none"
          stroke="#006870"
          strokeWidth="3"
        />
        <text x="190" y="78" fill="#006870">
          氣囊預設壓力
        </text>
        <g transform="translate(0 135)">
          <path d="M145 -7H182" stroke="#71939b" />
          <text x="190">上段</text>
          <text x="259" fontSize="30" fontWeight="bold">
            30
          </text>
          <text x="306">mmHg</text>
        </g>
        <g transform="translate(0 179)">
          <path d="M145 -7H182" stroke="#71939b" />
          <text x="190">中段</text>
          <text x="259" fontSize="30" fontWeight="bold">
            40
          </text>
          <text x="306">mmHg</text>
        </g>
        <g transform="translate(0 223)">
          <path d="M145 -7H182" stroke="#71939b" />
          <text x="190">下段</text>
          <text x="259" fontSize="30" fontWeight="bold">
            45
          </text>
          <text x="306">mmHg</text>
        </g>
      </svg>
    </Player>
  );
}
function Refill() {
  return (
    <Player caption="回填測量原理示意，曲線不代表實際測量數據。">
      <svg
        viewBox="0 0 440 320"
        role="img"
        aria-label="靜脈重新充盈時，氣囊壓力變化逐漸趨緩"
        fill="#163852"
        fontSize="20"
      >
        <image href={leg} x="-30" width="240" height="320" />
        <g transform="translate(-30 0)">
          <path
            d="M108 110 Q138 115 161 106 L169 148 Q137 155 112 150Z"
            fill="#c7dce2"
            opacity=".45"
          />
          <path
            className=""
            d="M108 110 Q138 115 161 106 L169 148 Q137 155 112 150Z"
            fill="#5999a7"
            opacity=".1"
          />
          <path
            d="M112 152 Q143 157 169 150 L164 193 Q140 200 115 195Z"
            fill="#c7dce2"
            opacity=".45"
          />
          <path
            className=""
            d="M112 152 Q143 157 169 150 L164 193 Q140 200 115 195Z"
            fill="#237787"
            opacity=".42"
          />
          <path
            d="M115 197 Q143 201 164 195 L157 236 Q140 242 116 238Z"
            fill="#c7dce2"
            opacity=".45"
          />
          <path
            className=""
            d="M115 197 Q143 201 164 195 L157 236 Q140 242 116 238Z"
            fill="#173e5d"
            opacity=".1"
          />
          <path
            className="motion vein"
            d="M129 88 Q152 139 140 190 T132 248"
            stroke="#1266ac"
            fill="none"
            strokeLinecap="round"
          />
        </g>
        <path d="M139 173H178" stroke="#277580" strokeDasharray="3 3" />
        <text x="181" y="84">
          氣囊壓力變化
        </text>
        <path d="M182 100V216H405" fill="none" stroke="#79969b" />
        <path
          className="motion trace"
          pathLength="1"
          d="M183 208 Q221 113 392 113"
          fill="none"
          stroke="#00777c"
          strokeWidth="4"
        />
        <text x="365" y="241">
          時間
        </text>
        <g className="motion result">
          <circle cx="392" cy="113" r="6" fill="#027479" />
          <text x="228" y="187">
            壓力趨於平穩
          </text>
          <text x="181" y="281">
            估算回填時間
          </text>
        </g>
      </svg>
    </Player>
  );
}
const styles = `.sy-ipc{max-width:800px;margin:auto;font-size:clamp(17px,2vw,18px);line-height:1.88;padding:48px 0 84px;color:var(--foreground);overflow-wrap:anywhere}
.sy-ipc h1,.sy-ipc h2,.sy-ipc h3{color:var(--primary);line-height:1.4;font-weight:600}
.sy-ipc h1{font-size:clamp(28px,5vw,44px);margin:10px 0 26px}
.sy-ipc h2{font-size:clamp(23px,4vw,31px);margin:48px 0 20px;border-top:1px solid var(--hairline);padding-top:34px}
.sy-ipc h3{font-size:21px;margin:24px 0 10px}
.sy-ipc p,.sy-ipc ul{margin:14px 0}.sy-ipc ul{list-style:disc;padding-left:1.3em}.sy-ipc li{margin:9px 0}.sy-ipc li::marker{color:var(--accent)}
.sy-ipc a,.sy-ipc button{color:var(--primary);text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:5px}
.sy-ipc button{padding:8px 14px;min-height:44px;cursor:pointer;font-size:16px}
.sy-ipc small,.sy-ipc figcaption{display:block;font-size:15px;color:var(--muted-foreground);line-height:1.7;margin:12px 0}
.sy-ipc figure{margin:22px auto;max-width:620px;text-align:center}
.sy-ipc svg{display:block;width:100%;height:auto;background:white}
.sy-ipc table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:16px;line-height:1.65}
.sy-ipc th,.sy-ipc td{border-bottom:1px solid var(--hairline);text-align:left;padding:14px 12px;vertical-align:top}
.sy-ipc thead,.sy-ipc tbody th{background:var(--surface-muted);color:var(--primary)}
.sy-ipc th:first-child{width:21%}
@media(max-width:560px){.sy-ipc{padding-top:28px}.sy-ipc th,.sy-ipc td{padding:10px 5px;font-size:15px}.sy-ipc th:first-child{width:23%}.sy-ipc h2{margin-top:32px;padding-top:24px}}
.sy-ipc svg .motion{animation-duration:18s;animation-timing-function:ease-in-out;animation-fill-mode:both;transform-box:fill-box;transform-origin:center}
.sy-ipc .lower{animation-name:ipcLower}.sy-ipc .mid{animation-name:ipcMid}.sy-ipc .upper{animation-name:ipcUpper}
@keyframes ipcLower{0%,7%,90%,100%{opacity:0;transform:scaleX(.94)}24%,76%{opacity:1;transform:scaleX(1.07)}}
@keyframes ipcMid{0%,24%,90%,100%{opacity:0;transform:scaleX(.94)}41%,76%{opacity:1;transform:scaleX(1.07)}}
@keyframes ipcUpper{0%,41%,90%,100%{opacity:0;transform:scaleX(.94)}58%,76%{opacity:1;transform:scaleX(1.07)}}
.sy-ipc .vein{animation-name:ipcVein}.sy-ipc .trace{animation-name:ipcTrace;stroke-dasharray:1}.sy-ipc .result{animation-name:ipcResult}
@keyframes ipcVein{0%,10%{stroke-width:3}75%,100%{stroke-width:10}}
@keyframes ipcTrace{0%,10%{stroke-dashoffset:1}77%,100%{stroke-dashoffset:0}}
@keyframes ipcResult{0%,76%{opacity:0}82%,100%{opacity:1}}
.sy-ipc .paused .motion{animation-play-state:paused}
.sy-ipc .still .motion{animation:none;opacity:1}
.sy-ipc .still .vein{stroke-width:10}`;
const leg =
  "data:image/webp;base64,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";
