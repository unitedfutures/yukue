import type { BudgetYear } from "./budget";

/**
 * 特別会計データ（令和5〜7年度 当初予算・会計別）
 * 出典: 財務省「特別会計ガイドブック（参考データ集）」各年版
 *   ・令和7年版: 特別会計歳入・歳出総額の推移（令和2〜7年度）／歳入の内訳／歳出の内訳
 *   ・令和6年版・令和5年版: 各年度の歳入の内訳／歳出の内訳
 *
 * ■ 粗計と純計
 *  各特別会計の予算額を単純合計した「総額（粗計）」には、会計間の繰入れや
 *  国債整理基金特別会計の借換償還など、相当額の重複が含まれる。
 *  重複を除いた「純計」は各年度 specialNetByYear を参照。
 *  当ビューは会計別の全体像を示すため粗計（総額）を表示する。
 *
 * ■ 会計構成の変遷（推移表の注記より）
 *  ・令和7年度: 子ども・子育て支援特別会計を新設（年金特会の子ども・子育て支援
 *    勘定と労働保険特会の雇用勘定（育児休業給付関係）を統合）。令和5・6年度には
 *    独立した会計として存在しないため sa-kodomo を含まない（13会計）。
 *  ・令和7年度: エネルギー対策特会に先端半導体・人工知能関連技術勘定を新設。
 *
 * ■ 令和8年度（2026）について
 *  歳出総額441.7兆円・純計216.2兆円など集計値は公表済みだが、会計別の内訳は
 *  特別会計ガイドブック（参考データ集）が未公表のため本データには含めない。
 */

// ── 会計別 歳入・歳出（当初予算・億円）。各年度とも金額（歳出）の大きい順 ──

// 令和7年度（2025）: 14会計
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

const specialRevenue2025: BudgetYear = {
  year: 2025,
  label: "令和7年度",
  total: 4343739, // 434.4兆円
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

// 令和6年度（2024）: 13会計（子ども・子育て支援特別会計の新設前）
const specialSpending2024: BudgetYear = {
  year: 2024,
  label: "令和6年度",
  total: 4360362, // 436.0兆円
  items: [
    { id: "sa-kokusai-seiri", name: "国債整理基金", amount: 2251390, descriptionKey: "sa-kokusai-seiri" },
    { id: "sa-nenkin", name: "年金", amount: 1032184, descriptionKey: "sa-nenkin" },
    { id: "sa-kofuzei", name: "交付税及び譲与税配付金", amount: 518671, descriptionKey: "sa-kofuzei" },
    { id: "sa-zaito", name: "財政投融資", amount: 266414, descriptionKey: "sa-zaito" },
    { id: "sa-energy", name: "エネルギー対策", amount: 159959, descriptionKey: "sa-energy" },
    { id: "sa-roudou", name: "労働保険", amount: 86423, descriptionKey: "sa-roudou" },
    { id: "sa-shokuryo", name: "食料安定供給", amount: 15158, descriptionKey: "sa-shokuryo" },
    { id: "sa-gaikoku", name: "外国為替資金", amount: 13172, descriptionKey: "sa-gaikoku" },
    { id: "sa-fukko", name: "東日本大震災復興", amount: 6331, descriptionKey: "sa-fukko" },
    { id: "sa-jidosha", name: "自動車安全", amount: 4604, descriptionKey: "sa-jidosha" },
    { id: "sa-ringya", name: "国有林野事業債務管理", amount: 3401, descriptionKey: "sa-ringya" },
    { id: "sa-tokkyo", name: "特許", amount: 1521, descriptionKey: "sa-tokkyo" },
    { id: "sa-jishin", name: "地震再保険", amount: 1133, descriptionKey: "sa-jishin" },
  ],
};

const specialRevenue2024: BudgetYear = {
  year: 2024,
  label: "令和6年度",
  total: 4406099, // 440.6兆円
  items: [
    { id: "sa-kokusai-seiri", name: "国債整理基金", amount: 2251390, descriptionKey: "sa-kokusai-seiri" },
    { id: "sa-nenkin", name: "年金", amount: 1032184, descriptionKey: "sa-nenkin" },
    { id: "sa-kofuzei", name: "交付税及び譲与税配付金", amount: 525737, descriptionKey: "sa-kofuzei" },
    { id: "sa-zaito", name: "財政投融資", amount: 266851, descriptionKey: "sa-zaito" },
    { id: "sa-energy", name: "エネルギー対策", amount: 159959, descriptionKey: "sa-energy" },
    { id: "sa-roudou", name: "労働保険", amount: 91511, descriptionKey: "sa-roudou" },
    { id: "sa-shokuryo", name: "食料安定供給", amount: 15371, descriptionKey: "sa-shokuryo" },
    { id: "sa-gaikoku", name: "外国為替資金", amount: 44630, descriptionKey: "sa-gaikoku" },
    { id: "sa-fukko", name: "東日本大震災復興", amount: 6331, descriptionKey: "sa-fukko" },
    { id: "sa-jidosha", name: "自動車安全", amount: 5233, descriptionKey: "sa-jidosha" },
    { id: "sa-ringya", name: "国有林野事業債務管理", amount: 3401, descriptionKey: "sa-ringya" },
    { id: "sa-tokkyo", name: "特許", amount: 2369, descriptionKey: "sa-tokkyo" },
    { id: "sa-jishin", name: "地震再保険", amount: 1133, descriptionKey: "sa-jishin" },
  ],
};

// 令和5年度（2023）: 13会計
const specialSpending2023: BudgetYear = {
  year: 2023,
  label: "令和5年度",
  total: 4419088, // 441.9兆円
  items: [
    { id: "sa-kokusai-seiri", name: "国債整理基金", amount: 2394737, descriptionKey: "sa-kokusai-seiri" },
    { id: "sa-nenkin", name: "年金", amount: 995058, descriptionKey: "sa-nenkin" },
    { id: "sa-kofuzei", name: "交付税及び譲与税配付金", amount: 495436, descriptionKey: "sa-kofuzei" },
    { id: "sa-zaito", name: "財政投融資", amount: 249374, descriptionKey: "sa-zaito" },
    { id: "sa-energy", name: "エネルギー対策", amount: 140594, descriptionKey: "sa-energy" },
    { id: "sa-roudou", name: "労働保険", amount: 86565, descriptionKey: "sa-roudou" },
    { id: "sa-gaikoku", name: "外国為替資金", amount: 24193, descriptionKey: "sa-gaikoku" },
    { id: "sa-shokuryo", name: "食料安定供給", amount: 15280, descriptionKey: "sa-shokuryo" },
    { id: "sa-fukko", name: "東日本大震災復興", amount: 7301, descriptionKey: "sa-fukko" },
    { id: "sa-jidosha", name: "自動車安全", amount: 4564, descriptionKey: "sa-jidosha" },
    { id: "sa-ringya", name: "国有林野事業債務管理", amount: 3440, descriptionKey: "sa-ringya" },
    { id: "sa-tokkyo", name: "特許", amount: 1454, descriptionKey: "sa-tokkyo" },
    { id: "sa-jishin", name: "地震再保険", amount: 1090, descriptionKey: "sa-jishin" },
  ],
};

const specialRevenue2023: BudgetYear = {
  year: 2023,
  label: "令和5年度",
  total: 4445979, // 444.6兆円
  items: [
    { id: "sa-kokusai-seiri", name: "国債整理基金", amount: 2394737, descriptionKey: "sa-kokusai-seiri" },
    { id: "sa-nenkin", name: "年金", amount: 995058, descriptionKey: "sa-nenkin" },
    { id: "sa-kofuzei", name: "交付税及び譲与税配付金", amount: 511770, descriptionKey: "sa-kofuzei" },
    { id: "sa-zaito", name: "財政投融資", amount: 249883, descriptionKey: "sa-zaito" },
    { id: "sa-energy", name: "エネルギー対策", amount: 140594, descriptionKey: "sa-energy" },
    { id: "sa-roudou", name: "労働保険", amount: 89517, descriptionKey: "sa-roudou" },
    { id: "sa-gaikoku", name: "外国為替資金", amount: 29881, descriptionKey: "sa-gaikoku" },
    { id: "sa-shokuryo", name: "食料安定供給", amount: 15310, descriptionKey: "sa-shokuryo" },
    { id: "sa-fukko", name: "東日本大震災復興", amount: 7301, descriptionKey: "sa-fukko" },
    { id: "sa-jidosha", name: "自動車安全", amount: 5215, descriptionKey: "sa-jidosha" },
    { id: "sa-ringya", name: "国有林野事業債務管理", amount: 3440, descriptionKey: "sa-ringya" },
    { id: "sa-tokkyo", name: "特許", amount: 2181, descriptionKey: "sa-tokkyo" },
    { id: "sa-jishin", name: "地震再保険", amount: 1090, descriptionKey: "sa-jishin" },
  ],
};

export const specialSpendingData: BudgetYear[] = [
  specialSpending2025,
  specialSpending2024,
  specialSpending2023,
];
export const specialRevenueData: BudgetYear[] = [
  specialRevenue2025,
  specialRevenue2024,
  specialRevenue2023,
];

export function getSpecialYear(year: number, side: "spending" | "revenue"): BudgetYear | null {
  const list = side === "revenue" ? specialRevenueData : specialSpendingData;
  return list.find((d) => d.year === year) ?? null;
}

/** その年度の特別会計（会計別）データがあるか */
export function hasSpecial(year: number): boolean {
  return specialSpendingData.some((d) => d.year === year);
}

/** 会計別データがある年度（新しい順） */
export const SPECIAL_YEARS: number[] = specialSpendingData.map((d) => d.year);

/** 最新の特別会計データ年度 */
export const SPECIAL_LATEST_YEAR = 2025;

/** 純計（会計間の重複を除いたネット）の年度別の値（億円）
 *  出典: 特別会計ガイドブック 歳出の内訳／歳入の内訳（各年版）の合計行 */
export const specialNetByYear: Record<number, { spending: number; revenue: number }> = {
  2025: { spending: 2040797, revenue: 1446672 }, // 歳出204.1兆 / 歳入144.7兆
  2024: { spending: 2079163, revenue: 1509608 }, // 歳出207.9兆 / 歳入151.0兆
  2023: { spending: 1973137, revenue: 1438037 }, // 歳出197.3兆 / 歳入143.8兆
};

export function getSpecialNet(year: number): { spending: number; revenue: number } {
  return specialNetByYear[year] ?? specialNetByYear[SPECIAL_LATEST_YEAR];
}

/** 歳出純計の性質別内訳（年度別・億円）
 *  出典: 特別会計ガイドブック「歳出の内訳」の合計行（各年版） */
export const specialNetSpendingBreakdownByYear: Record<
  number,
  { label: string; amount: number }[]
> = {
  2025: [
    { label: "国債償還費等", amount: 858503 },
    { label: "社会保障給付費等", amount: 788900 },
    { label: "地方交付税交付金等", amount: 215509 },
    { label: "財政融資資金への繰入れ", amount: 100000 },
    { label: "その他", amount: 77885 },
  ],
  2024: [
    { label: "国債償還費等", amount: 896823 },
    { label: "社会保障給付費等", amount: 784266 },
    { label: "地方交付税交付金等", amount: 221539 },
    { label: "財政融資資金への繰入れ", amount: 100000 },
    { label: "その他", amount: 76535 },
  ],
  2023: [
    { label: "国債償還費等", amount: 819642 },
    { label: "社会保障給付費等", amount: 753842 },
    { label: "地方交付税交付金等", amount: 198710 },
    { label: "財政融資資金への繰入れ", amount: 120000 },
    { label: "その他", amount: 80944 },
  ],
};

export function getSpecialNetSpendingBreakdown(
  year: number
): { label: string; amount: number }[] {
  return (
    specialNetSpendingBreakdownByYear[year] ??
    specialNetSpendingBreakdownByYear[SPECIAL_LATEST_YEAR]
  );
}
