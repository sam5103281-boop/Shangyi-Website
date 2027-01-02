/** 腿部循環衛教專區：20 篇文章的目錄。內文在 ./pages/*.json（pro- 開頭為專業版）。 */
export type LegsTopic = "circulation" | "surgery" | "caregiver" | "device";

export interface LegsArticle {
  slug: string;
  topic: LegsTopic;
  title: string;
  excerpt: string;
  image: string;
  proTitle: string;
}

export const LEGS_BASE = "/education/legs";

export const legsArticles: LegsArticle[] = [
  {
    "slug": "edema-how",
    "topic": "circulation",
    "title": "水腫怎麼形成？從組織液與淋巴回流看腿部腫脹",
    "excerpt": "腳踝變粗、鞋子變緊、襪子勒出一圈痕跡。水腫到底是哪裡多了水？這篇用最簡單的方式說明。",
    "image": "/education-legs/img/edema-how-2.webp",
    "proTitle": "下肢水腫的病生理：微血管液體交換與五種機轉（專業版）"
  },
  {
    "slug": "ache-vs-edema",
    "topic": "circulation",
    "title": "腿部痠脹與水腫的辨識",
    "excerpt": "腿痠、腿脹、襪子有勒痕，是水腫嗎？在家可以先看四件事，再決定要不要就醫。",
    "image": "/education-legs/img/ache-vs-edema-2.webp",
    "proTitle": "腿痠、腿脹與水腫的理學檢查：怎麼看、怎麼量（專業版）"
  },
  {
    "slug": "causes-and-clinic",
    "topic": "circulation",
    "title": "腳水腫的常見原因與就醫科別",
    "excerpt": "腳腫要看哪一科？先看急不急，再看可能的原因。看診前準備好幾項資料，醫師比較容易找到原因。",
    "image": "/education-legs/img/causes-and-clinic-2.webp",
    "proTitle": "下肢水腫的系統性評估：從病程與單雙側出發（專業版）"
  },
  {
    "slug": "lymph-vs-venous",
    "topic": "circulation",
    "title": "淋巴水腫和靜脈造成的水腫，有什麼不同？",
    "excerpt": "同樣是腿腫，可能是淋巴出問題，也可能是靜脈回流不順，兩者還常常一起出現。",
    "image": "/education-legs/img/lymph-vs-venous-2.webp",
    "proTitle": "淋巴水腫與靜脈性水腫：病生理、分期與鑑別（專業版）"
  },
  {
    "slug": "varicose-veins",
    "topic": "circulation",
    "title": "靜脈曲張：怎麼觀察、何時就醫、有哪些治療",
    "excerpt": "腿上浮起彎彎曲曲的青筋，需要處理嗎？這篇依序說明：是什麼、怎麼觀察、什麼時候就醫、有哪些治療、平常可以怎麼做。",
    "image": "/education-legs/img/varicose-veins-2.webp",
    "proTitle": "靜脈曲張：逆流的病生理、評估與治療選擇（專業版）"
  },
  {
    "slug": "vv-vs-cvi",
    "topic": "circulation",
    "title": "靜脈曲張與慢性靜脈功能不全的差異",
    "excerpt": "腿上有青筋，就是靜脈功能不好嗎？醫師說的「慢性靜脈功能不全」又是什麼？兩個名稱常被混在一起，其實說的是不同的事。",
    "image": "/education-legs/img/vv-vs-cvi-2.webp",
    "proTitle": "從靜脈曲張到慢性靜脈功能不全：CEAP 分級怎麼用（專業版）"
  },
  {
    "slug": "cvi-longterm",
    "topic": "circulation",
    "title": "慢性靜脈功能不全的長期照護",
    "excerpt": "慢性靜脈功能不全通常需要長期照顧。重點不是一次治好，而是每天把幾件小事做好。",
    "image": "/education-legs/img/cvi-longterm-2.webp",
    "proTitle": "慢性靜脈功能不全的長期處置：加壓、體重、皮膚與藥物（專業版）"
  },
  {
    "slug": "venous-ulcer",
    "topic": "circulation",
    "title": "小腿或腳踝的傷口一直不好：認識靜脈性潰瘍",
    "excerpt": "小腿或腳踝的傷口兩個星期還沒好，就不要再等了。這類傷口通常不會自己好，需要醫療人員處理。",
    "image": "/education-legs/img/venous-ulcer-2.webp",
    "proTitle": "靜脈性腿部潰瘍：評估、加壓與傷口照護的證據（專業版）"
  },
  {
    "slug": "postop-swelling",
    "topic": "surgery",
    "title": "為什麼開完刀，腿會腫？",
    "excerpt": "下肢手術後腿腫很常見。先了解為什麼會腫，再學會分辨：哪些是正常的恢復過程，哪些要趕快聯絡醫院。",
    "image": "/education-legs/img/postop-swelling-2.webp",
    "proTitle": "下肢手術後腫脹：機轉、時間軸與血栓的鑑別（專業版）"
  },
  {
    "slug": "knee-replacement-swelling",
    "topic": "surgery",
    "title": "人工膝關節置換後的腫脹：多久會消、怎麼照顧",
    "excerpt": "換完膝關節，腫和痛是復健路上最常遇到的關卡。這篇整理國外醫院給病人的具體做法。",
    "image": "/education-legs/img/knee-replacement-swelling-2.webp",
    "proTitle": "全膝關節置換後的腫脹與血栓預防：指引與數據（專業版）"
  },
  {
    "slug": "hospital-clot-prevention",
    "topic": "surgery",
    "title": "住院與手術後，怎麼預防腿部血栓",
    "excerpt": "家人要住院或開刀，聽到「血栓」兩個字很緊張？先了解醫院會做什麼、病人和家屬可以做什麼。",
    "image": "/education-legs/img/hospital-clot-prevention-2.webp",
    "proTitle": "住院病人的靜脈血栓預防：風險評估與機械性預防（專業版）"
  },
  {
    "slug": "after-vv-surgery",
    "topic": "surgery",
    "title": "靜脈曲張術後返家照護",
    "excerpt": "手術做完回到家，可以走路嗎？彈性襪要穿多久？哪些狀況要趕快回醫院？這篇整理返家後的重點。",
    "image": "/education-legs/img/after-vv-surgery-2.webp",
    "proTitle": "靜脈曲張介入治療後：術式、加壓與併發症的辨識（專業版）"
  },
  {
    "slug": "leg-elevation-exercise",
    "topic": "circulation",
    "title": "抬腿與腳踝運動：每天可以做的腿部循環照護",
    "excerpt": "不用器材、在家就能做。抬腿讓液體比較容易回流，腳踝運動則是讓小腿肌肉動起來。",
    "image": "/education-legs/img/leg-elevation-exercise-2.webp",
    "proTitle": "抬腿與踝部運動的生理基礎與證據（專業版）"
  },
  {
    "slug": "travel-legs",
    "topic": "circulation",
    "title": "長途搭車、搭飛機時的腿腫與血栓預防",
    "excerpt": "返鄉、出國、長途車程。坐超過四個小時，腿部血栓的風險會增加一些。多數人風險很低，但有幾件事值得先知道。",
    "image": "/education-legs/img/travel-legs-2.webp",
    "proTitle": "旅行相關靜脈血栓：風險數據與預防建議（專業版）"
  },
  {
    "slug": "massage-heat-compression",
    "topic": "circulation",
    "title": "腿部按摩、熱敷與加壓照護的適用情況",
    "excerpt": "腿痠腿脹時，很多人會按一按、熱敷一下。這些做法多數時候沒問題，但有幾種情況，應該先就醫找原因。",
    "image": "/education-legs/img/massage-heat-compression-2.webp",
    "proTitle": "按摩、熱敷與加壓：各自的機轉與證據（專業版）"
  },
  {
    "slug": "stocking-donning",
    "topic": "device",
    "title": "彈性襪穿戴困難的原因與改善方式",
    "excerpt": "醫師建議穿彈性襪，但每天早上都穿得滿頭大汗，甚至穿不上去？這很常見，而且有方法可以改善。",
    "image": "/education-legs/img/stocking-donning-2.webp",
    "proTitle": "彈性襪的壓力、合身度與安全：臨床要點（專業版）"
  },
  {
    "slug": "ipc-vs-massager",
    "topic": "device",
    "title": "氣壓式加壓設備和一般按摩機，有什麼不同？",
    "excerpt": "外觀都是包住腿、充氣再放氣，差別在哪裡？選購前先看懂用途，也學會查證。",
    "image": "/education-legs/img/ipc-vs-massager-2.webp",
    "proTitle": "間歇性充氣加壓（IPC）：作用原理、參數與臨床證據（專業版）"
  },
  {
    "slug": "home-ipc-before",
    "topic": "device",
    "title": "在家使用氣壓式加壓設備前，要先知道的事",
    "excerpt": "醫師建議在家使用氣壓式加壓設備，或家人正在考慮。開始之前，先確認這幾件事。",
    "image": "/education-legs/img/home-ipc-before-2.webp",
    "proTitle": "居家加壓治療前的評估：動脈、心臟、神經與皮膚（專業版）"
  },
  {
    "slug": "caregiver-parents",
    "topic": "caregiver",
    "title": "爸媽的腳腫了，子女可以怎麼幫忙？",
    "excerpt": "發現爸媽的腳踝變粗、鞋子穿不下，該帶去看醫生嗎？不住在一起，又能做什麼？",
    "image": "/education-legs/img/caregiver-parents-2.webp",
    "proTitle": "年長者下肢水腫的評估重點：給照護團隊的整理（專業版）"
  },
  {
    "slug": "immobile-care",
    "topic": "caregiver",
    "title": "長期臥床或行動不便時的腿部照護",
    "excerpt": "家人中風、骨折或體力衰退後，大部分時間躺著或坐著。腿部少了活動，需要多留意幾件事。",
    "image": "/education-legs/img/immobile-care-2.webp",
    "proTitle": "活動受限病人的下肢照護：血栓、水腫與皮膚（專業版）"
  }
];

export interface LegsPage {
  title: string;
  description: string;
  keywords: string;
  image: string;
  html: string;
}

const pages = import.meta.glob<LegsPage>("./pages/*.json", { import: "default" });

/** 依檔名載入單頁內容；找不到時回傳 null。 */
export async function loadLegsPage(name: string): Promise<LegsPage | null> {
  const load = pages[`./pages/${name}.json`];
  return load ? await load() : null;
}
