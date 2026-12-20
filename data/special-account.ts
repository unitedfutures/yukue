import type { BudgetYear } from "./budget";

/**
 * 特別会計データ（令和7年度 当初予算）
 * 出典: 財務省「令和7年版特別会計ガイドブック（参考データ集）」
 *   特別会計歳入の内訳／歳出の内訳（令和7年度当初予算）
 *
 * ■ 粗計と純計
 *  各特別会計の予算額を単純合計した「総額（粗計）」には、会計間の繰入れや
 *  国債整理基金特別会計の借換償還など、相当額の重複が含まれる。
 *  重複を除いた「純計」は、歳出204.1兆円・歳入144.7兆円。
 *  当ビューは会計別の全体像を示すため粗計（総額）を表示する。
 */

// 会計別 歳出総額（令和7年度当初予算・億円）。金額の大きい順。
const specialSpending2025: BudgetYear = {
  year: 2025,
  label: "令和7年度",
  total: 4294812, // 429.5兆円
  items: [
    { id: "sa-kokusai-seiri", name: "国債整理基金", amount: 2221185, descriptionKey: "sa-kokusai-seiri" },
    { id: "sa-nenkin", name: "年金", amount: 1003175, descriptionKey: "sa-nenkin" },
    { id: "sa-kofuzei", name: "交付税及び譲与税配付金", amount: 507193, descriptionKey: "sa-kofuzei" },
    { id: "sa-zaito", name: "財政投融資", amount: 224941, descriptionKey: "sa-zaito" },
    { id: "sa-energy", name: "エネルギー対策", amount: 159077, descriptionKey: "sa-energy" },
    { id: "sa-roudou", name: "労働保険", amount: 75558, descriptionKey: "sa-roudou" },
    { id: "sa-kodomo", name: "子ども・子育て支援", amount: 57801, descriptionKey: "sa-kodomo" },
    { id: "sa-gaikoku", name: "外国為替資金", amount: 15458, descriptionKey: "sa-gaikoku" },
    { id: "sa-shokuryo", name: "食料安定供給", amount: 13348, descriptionKey: "sa-shokuryo" },
    { id: "sa-fukko", name: "東日本大震災復興", amount: 6462, descriptionKey: "sa-fukko" },
    { id: "sa-jidosha", name: "自動車安全", amount: 4549, descriptionKey: "sa-jidosha" },
    { id: "sa-ringya", name: "国有林野事業債務管理", amount: 3347, descriptionKey: "sa-ringya" },
    { id: "sa-tokkyo", name: "特許", amount: 1544, descriptionKey: "sa-tokkyo" },
    { id: "sa-jishin", name: "地震再保険", amount: 1174, descriptionKey: "sa-jishin" },
  ],
};

// 会計別 歳入総額（令和7年度当初予算・億円）。金額の大きい順。
const specialRevenue2025: BudgetYear = {
  year: 2025,
  label: "令和7年度",
  total: 4343737, // 434.4兆円（会計別の積み上げ値。公表合計4,343,739と2億円の丸め差）
  items: [
    { id: "sa-kokusai-seiri", name: "国債整理基金", amount: 2221185, descriptionKey: "sa-kokusai-seiri" },
    { id: "sa-nenkin", name: "年金", amount: 1003175, descriptionKey: "sa-nenkin" },
    { id: "sa-kofuzei", name: "交付税及び譲与税配付金", amount: 516313, descriptionKey: "sa-kofuzei" },
    { id: "sa-zaito", name: "財政投融資", amount: 225304, descriptionKey: "sa-zaito" },
    { id: "sa-energy", name: "エネルギー対策", amount: 159077, descriptionKey: "sa-energy" },
    { id: "sa-roudou", name: "労働保険", amount: 79126, descriptionKey: "sa-roudou" },
    { id: "sa-kodomo", name: "子ども・子育て支援", amount: 57801, descriptionKey: "sa-kodomo" },
    { id: "sa-gaikoku", name: "外国為替資金", amount: 49430, descriptionKey: "sa-gaikoku" },
    { id: "sa-shokuryo", name: "食料安定供給", amount: 13555, descriptionKey: "sa-shokuryo" },
    { id: "sa-fukko", name: "東日本大震災復興", amount: 6462, descriptionKey: "sa-fukko" },
    { id: "sa-jidosha", name: "自動車安全", amount: 5161, descriptionKey: "sa-jidosha" },
    { id: "sa-ringya", name: "国有林野事業債務管理", amount: 3347, descriptionKey: "sa-ringya" },
    { id: "sa-tokkyo", name: "特許", amount: 2627, descriptionKey: "sa-tokkyo" },
    { id: "sa-jishin", name: "地震再保険", amount: 1174, descriptionKey: "sa-jishin" },
  ],
};

export const specialSpendingData: BudgetYear[] = [specialSpending2025];
export const specialRevenueData: BudgetYear[] = [specialRevenue2025];

export function getSpecialYear(year: number, side: "spending" | "revenue"): BudgetYear | null {
  const list = side === "revenue" ? specialRevenueData : specialSpendingData;
  return list.find((d) => d.year === year) ?? null;
}

export const SPECIAL_LATEST_YEAR = 2025;

/** 純計（会計間の重複を除いたネット）の全体値（億円） */
export const specialNet = {
  spending: 2041000, // 204.1兆円
  revenue: 1447000, // 144.7兆円
};

/** 歳出純計の性質別内訳（令和7年度当初予算・億円） */
export const specialNetSpendingBreakdown: { label: string; amount: number }[] = [
  { label: "国債償還費等", amount: 859000 },
  { label: "社会保障給付費", amount: 789000 },
  { label: "地方交付税交付金等", amount: 216000 },
  { label: "財政融資資金への繰入れ", amount: 100000 },
  { label: "その他", amount: 72000 },
  { label: "復興経費", amount: 6000 },
];
