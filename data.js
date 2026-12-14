
const COMPANIES = [
  { id: "charaani", name: "キャラアニ", shopId: "kadokawa" },
  { id: "medicos", name: "メディコス", shopId: "medicos" },
  { id: "thechar", name: "THEキャラ", shopId: "thechar" },
  { id: "ensky", name: "エンスカイ", shopId: "jumpstore" },
  { id: "chugai", name: "中外鉱業", shopId: "chugai" },
  { id: "showanote", name: "ショウワノート", shopId: "jumpstore" },
  { id: "jumpstore", name: "ジャンプキャラクターズストア", shopId: "jumpstore" },
  { id: "movic", name: "アニメイト（ムービック）", shopId: "jumpstore" }
];

const CHARACTERS = [
  "越前リョーマ", "手塚国光", "不二周助", "不二裕太",
  "乾 貞治", "跡部景吾", "忍足侑士", "忍足謙也",
  "幸村精市", "真田弦一郎", "柳 蓮二", "仁王雅治",
  "丸井ブン太", "切原赤也", "観月はじめ",
  "白石蔵ノ介", "遠山金太郎", "木手永四郎",
  "種ヶ島修二", "大曲竜次", "越知月光",
  "毛利寿三郎", "君島育斗", "遠野篤京",
  "入江奏多"
];

const GROUPS = [
  "青学", "氷帝", "立海", "比嘉", "四天宝寺", "U-17"
];

const PRODUCTS = [
  // キャラアニ：会場先行
  {
    id: "ca-01", companyId: "charaani",
    name: "アクリルスタンド おにぎりVer.",
  　characters: ["越前リョーマ","手塚国光","不二周助","乾 貞治","跡部景吾","幸村精市","仁王雅治","丸井ブン太","白石蔵ノ介","入江奏多"],
    price: 1650, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "ca-02", companyId: "charaani",
    name: "ふぉとカードコレクション おにぎりVer.",
    characters: ["越前リョーマ","手塚国光","不二周助","乾 貞治","跡部景吾","幸村精市","仁王雅治","丸井ブン太","白石蔵ノ介","入江奏多"],
    price: 550, salesType: "both", category: "random",
    maxQuantity: 50, maxBoxes: 5, boxSize: 10,
    allowMixed: false, priority: 2
  },
  {
    id: "ca-03", companyId: "charaani",
    name: "きらきら缶バッジコレクション おにぎりVer.",
    characters: ["越前リョーマ","手塚国光","不二周助","乾 貞治","跡部景吾","幸村精市","仁王雅治","丸井ブン太","白石蔵ノ介","入江奏多"],
    price: 550, salesType: "both", category: "random",
    maxQuantity: 50, maxBoxes: 5, boxSize: 10,
    allowMixed: false, priority: 2
  },
  // キャラアニ：EC先行受注
  {
    id: "ca-04", companyId: "charaani",
    name: "BIGアクリルスタンド おにぎりVer.",
    characters: ["越前リョーマ","手塚国光","不二周助","乾 貞治","跡部景吾","幸村精市","仁王雅治","丸井ブン太","白石蔵ノ介","入江奏多"],
    price: 4400, salesType: "online", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "ca-05", companyId: "charaani",
    name: "きらきらアクリルブロック おにぎりVer.",
    characters: ["越前リョーマ","手塚国光","不二周助","乾 貞治","跡部景吾","幸村精市","仁王雅治","丸井ブン太","白石蔵ノ介","入江奏多"],
    price: 1650, salesType: "online", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "ca-06", companyId: "charaani",
    name: "A4クリアファイル2枚セット おにぎりVer.",
    characters: ["越前リョーマ","幸村精市","手塚国光","跡部景吾","不二周助","乾 貞治","仁王雅治","丸井ブン太","白石蔵ノ介","入江奏多"],
    price: 1100, salesType: "online", category: "open",
    maxQuantity: 5, priority: 2
  },

  // メディコス
  {
    id: "me-01", companyId: "medicos",
    name: "BIGアクリルスタンド",
    characters: ["不二周助","観月はじめ","跡部景吾","幸村精市","切原赤也","白石蔵ノ介"],
    price: 2035, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "me-02", companyId: "medicos",
    name: "ミニフォトカードコレクション",
    characters: ["不二周助","観月はじめ","跡部景吾","幸村精市","切原赤也","白石蔵ノ介"],
    price: 330, salesType: "both", category: "random",
    maxQuantity: 30, maxBoxes: 5, boxSize: 15,
    allowMixed: false, priority: 2
  },
  {
    id: "me-03", companyId: "medicos",
    name: "ブロマイドセット",
    characters: ["不二周助","観月はじめ","跡部景吾","幸村精市","切原赤也","白石蔵ノ介"],
    price: 1485, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "me-04", companyId: "medicos",
    name: "クリアカードコレクション",
    characters: ["不二周助","観月はじめ","跡部景吾","幸村精市","切原赤也","白石蔵ノ介"],
    price: 495, salesType: "both", category: "random",
    maxQuantity: 30, maxBoxes: 5, boxSize: 12,
    allowMixed: false, priority: 2
  },
  {
    id: "me-05", companyId: "medicos",
    name: "缶バッジコレクション",
    characters: ["不二周助","観月はじめ","跡部景吾","幸村精市","切原赤也","白石蔵ノ介"],
    price: 550, salesType: "both", category: "random",
    maxQuantity: 30, maxBoxes: 5, boxSize: 6,
    allowMixed: false, priority: 2
  },
  {
    id: "me-06", companyId: "medicos",
    name: "アクリルブロックコレクション",
    characters: ["不二周助","観月はじめ","跡部景吾","幸村精市","切原赤也","白石蔵ノ介"],
    price: 990, salesType: "both", category: "random",
    maxQuantity: 30, maxBoxes: 5, boxSize: 6,
    allowMixed: false, priority: 2
  },

  // THEキャラ
  {
    id: "tc-01", companyId: "thechar",
    name: "インスタントフォト風カード winter ver.",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","幸村精市","柳 蓮二","白石蔵ノ介","遠山金太郎"],
    price: 440, salesType: "both", category: "random",
    maxQuantity: 50, maxBoxes: 5, boxSize: 8,
    allowMixed: false, priority: 2
  },
  {
    id: "tc-02", companyId: "thechar",
    name: "カンバッジ winter ver.",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","幸村精市","柳 蓮二","白石蔵ノ介","遠山金太郎"],
    price: 605, salesType: "both", category: "random",
    maxQuantity: 50, maxBoxes: 5, boxSize: 8,
    allowMixed: false, priority: 2
  },
  {
    id: "tc-03", companyId: "thechar",
    name: "オーロラアクリルチャーム winter ver.",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","幸村精市","柳 蓮二","白石蔵ノ介","遠山金太郎"],
    price: 990, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "tc-04", companyId: "thechar",
    name: "アクリルフィギュア winter ver.",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","幸村精市","柳 蓮二","白石蔵ノ介","遠山金太郎"],
    price: 2090, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "tc-05", companyId: "thechar",
    name: "硬質カードケース winter ver.",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","幸村精市","柳 蓮二","白石蔵ノ介","遠山金太郎"],
    price: 990, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },

  // エンスカイ
  {
    id: "en-01", companyId: "ensky",
    name: "JF2027限定 生ブロマイド（6枚セット）",
    characters: [],
    price: 1430, salesType: "venue", category: "open",
    maxQuantity: null, priority: 2
  },
  {
    id: "en-02", companyId: "ensky",
    name: "JF2027先行 アクリルスタンド",
    characters: ["不二周助","不二裕太","跡部景吾","仁王雅雅","忍足謙也","遠野篤京"],
    price: 1650, salesType: "venue", category: "open",
    maxQuantity: 5, priority: 2
  },

  // 中外鉱業
  {
    id: "ch-01", companyId: "chugai",
    name: "アクリルフィギュアスタンド JF2027代表スーツver.",
    characters: ["不二周助","跡部景吾","幸村精市","真田弦一郎","仁王雅治","丸井ブン太","切原赤也","木手永四郎","白石蔵ノ介","遠山金太郎","種ヶ島修二","大曲竜次","越知月光","毛利寿三郎"],
    price: 2200, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "ch-02", companyId: "chugai",
    name: "トレーディングメタル缶バッジ JF2027代表スーツver.",
    characters: ["不二周助","跡部景吾","幸村精市","真田弦一郎","仁王雅治","丸井ブン太","切原赤也","木手永四郎","白石蔵ノ介","遠山金太郎","種ヶ島修二","大曲竜次","越知月光","毛利寿三郎"],
    price: 660, salesType: "both", category: "random",
    maxQuantity: 70, maxBoxes: 5, boxSize: 14,
    allowMixed: false, priority: 2
  },
  {
    id: "ch-03", companyId: "chugai",
    name: "ポラショットコレクション JF2027代表スーツver.",
    characters: ["不二周助","跡部景吾","幸村精市","真田弦一郎","仁王雅治","丸井ブン太","切原赤也","木手永四郎","白石蔵ノ介","遠山金太郎","種ヶ島修二","大曲竜次","越知月光","毛利寿三郎"],
    price: 550, salesType: "both", category: "random",
    maxQuantity: 70, maxBoxes: 5, boxSize: 14,
    allowMixed: false, priority: 2
  },
  {
    id: "ch-04", companyId: "chugai",
    name: "ラゲッジタグ",
    characters: GROUPS,
    price: 1320, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "ch-05", companyId: "chugai",
    name: "携帯用歯ブラシ",
    characters: GROUPS,
    price: 880, salesType: "both", category: "open",
    maxQuantity: 5, priority: 3
  },

  // ショウワノート
  {
    id: "sn-01", companyId: "showanote",
    name: "テニみくじ",
    characters: ["越前リョーマ","手塚国光","不二周助","跡部景吾","幸村精市","柳 蓮二","白石蔵ノ介","種ヶ島修二"],
    price: 500, salesType: "venue", category: "random",
    maxQuantity: 60, priority: 1
  },
  {
    id: "sn-02", companyId: "showanote",
    name: "アクリルパネル",
    characters: ["越前リョーマ","手塚国光","不二周助","跡部景吾","幸村精市","柳 蓮二","白石蔵ノ介","種ヶ島修二"],
    price: 5500, salesType: "online", category: "open",
    maxQuantity: null, priority: 2
  },

  // ジャンプキャラクターズストア
  {
    id: "js-01", companyId: "jumpstore",
    name: "ゼロ距離クリアファイルコレクション 第1弾",
    characters: [],
    price: 660, salesType: "online", category: "random",
    maxQuantity: 10, priority: 2
  },

  // アニメイト・ムービック
  {
    id: "mo-01", companyId: "movic",
    name: "アクリルスタンド 決勝メンバー決定戦",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","白石蔵ノ介","種ヶ島修二","君島育斗","遠野篤京"],
    price: 1650, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "mo-02", companyId: "movic",
    name: "キャラバッジコレクション 決勝メンバー決定戦",
    characters: ["越前リョーマ","不二周助","跡部景吾","忍足侑士","白石蔵ノ介","種ヶ島修二","君島育斗","遠野篤京"],
    price: 550, salesType: "both", category: "random",
    maxQuantity: 40, maxBoxes: 5, boxSize: 8,
    allowMixed: false, priority: 2
  },
  {
    id: "mo-03", companyId: "movic",
    name: "ブロマイドセット 決勝メンバー決定戦 A",
    characters: ["越前リョーマ","不二周助","白石蔵ノ介","種ヶ島修二"],
    price: 880, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  },
  {
    id: "mo-04", companyId: "movic",
    name: "ブロマイドセット 決勝メンバー決定戦 B",
    characters: ["跡部景吾","忍足侑士","君島育斗","遠野篤京"],
    price: 880, salesType: "both", category: "open",
    maxQuantity: 5, priority: 2
  }
];

// 特典条件
const GIFT_RULES = [
  { id: "g-ca-v", companyId: "charaani", salesType: "venue",
    type: "per_amount", amount: 2000, description: "2,000円ごとにランダム1枚" },
  { id: "g-ca-o", companyId: "charaani", salesType: "online",
    type: "per_amount", amount: 2000, description: "2,000円ごとにランダム1枚" },

  { id: "g-me-v", companyId: "medicos", salesType: "venue",
    type: "once", count: 1, description: "1会計1点以上で全1種1枚" },
  { id: "g-me-o", companyId: "medicos", salesType: "online",
    type: "per_amount", amount: 2000, description: "2,000円ごとにランダム1枚" },

  { id: "g-tc-v", companyId: "thechar", salesType: "venue",
    type: "per_amount", amount: 2000, description: "2,000円ごとにランダム1枚" },
  { id: "g-tc-o", companyId: "thechar", salesType: "online",
    type: "threshold", amount: 2000, count: 1, description: "2,000円以上で1枚" },

  { id: "g-ch-v", companyId: "chugai", salesType: "venue",
    type: "per_amount", amount: 2000, description: "2,000円ごとにランダム1枚" },
  { id: "g-ch-o", companyId: "chugai", salesType: "online",
    type: "per_amount", amount: 2000, description: "2,000円ごとにランダム1枚" }
];

// 送料は公式注文条件との照合が必要なため未確認扱い。
// 0円と入力するまでは合計金額に含めない。
const SHIPPING = [
  { shopId: "kadokawa", name: "キャラアニ通販", fee: null, status: "unconfirmed" },
  { shopId: "medicos", name: "メディコス通販", fee: null, status: "unconfirmed" },
  { shopId: "thechar", name: "THEキャラ通販", fee: null, status: "unconfirmed" },
  { shopId: "jumpstore", name: "ジャンプキャラクターズストア", fee: null, status: "unconfirmed" },
  { shopId: "chugai", name: "Chugaionline", fee: null, status: "unconfirmed" }
];

/* =====================================================
 JF2027 テニプリ買い物リスト
 基本設定・企業・キャラクター・商品データ
 ===================================================== */

"use strict";

// =====================================================
// 01 基本設定
// =====================================================

const APP_CONFIG = {
  name: "JF2027 テニプリ買い物リスト",
  version: "2.0.0",
  storageKey: "jf2027-shopping-v2",
  oldStorageKey: "jf2027-shopping-v1",
  currency: "円",
  defaultOwner: "自分",
  modes: ["venue", "online"]
};

// =====================================================
// 02 企業データ
// =====================================================

const COMPANIES = [
  { id: "charaani", name: "キャラアニ" },
  { id: "medicos", name: "メディコス" },
  { id: "thechara", name: "THEキャラ" },
  { id: "ensky", name: "エンスカイ" },
  { id: "chugai", name: "中外鉱業" },
  { id: "showanote", name: "ショウワノート" },
  { id: "jcs", name: "ジャンプキャラクターズストア" },
  { id: "movic", name: "アニメイト（ムービック）" }
];

// =====================================================
// 03 キャラクター・学校データ
// =====================================================

const CHARACTERS = [
  "越前リョーマ",
  "手塚国光",
  "不二周助",
  "不二裕太",
  "乾 貞治",
  "跡部景吾",
  "忍足侑士",
  "忍足謙也",
  "幸村精市",
  "真田弦一郎",
  "柳 蓮二",
  "仁王雅治",
  "丸井ブン太",
  "切原赤也",
  "観月はじめ",
  "木手永四郎",
  "白石蔵ノ介",
  "遠山金太郎",
  "種ヶ島修二",
  "大曲竜次",
  "越知月光",
  "毛利寿三郎",
  "君島育斗",
  "遠野篤京",
  "入江奏多"
];

const SCHOOLS = [
  "青学",
  "氷帝",
  "立海",
  "比嘉",
  "四天宝寺",
  "U-17"
];

// =====================================================
// 04 商品データ
//
// price：税込価格
// category：open / random
// salesType：venue / online / both
//
// maxQuantity：単品購入上限
// maxBoxes：BOX購入上限
// boxSize：公式確認できた場合のみ設定
//
// boxSizeが未設定の商品は
// BOX購入数を自動計算しない。
// =====================================================

const PRODUCTS = [

  // -------------------------------------------------
  // キャラアニ
  // -------------------------------------------------

  {
    id: "ca01",
    companyId: "charaani",
    name: "アクリルスタンド おにぎりVer.",
    price: 1650,
    category: "open",
    salesType: "both",
    characters: [
      "越前リョーマ","手塚国光","不二周助","乾 貞治",
      "跡部景吾","幸村精市","仁王雅治","丸井ブン太",
      "白石蔵ノ介","入江奏多"
    ],
    maxQuantity: 5,
    maxBoxes: 0,
    priority: 1
  },

  {
    id: "ca02",
    companyId: "charaani",
    name: "ふぉとカードコレクション おにぎりVer.",
    price: 550,
    category: "random",
    salesType: "both",
    characters: [
      "越前リョーマ","手塚国光","不二周助","乾 貞治",
      "跡部景吾","幸村精市","仁王雅治","丸井ブン太",
      "白石蔵ノ介","入江奏多"
    ],
    maxQuantity: 50,
    maxBoxes: 5,
    boxSize: null,
    priority: 1
  },

  {
    id: "ca03",
    companyId: "charaani",
    name: "きらきら缶バッジコレクション おにぎりVer.",
    price: 550,
    category: "random",
    salesType: "both",
    characters: [
      "越前リョーマ","手塚国光","不二周助","乾 貞治",
      "跡部景吾","幸村精市","仁王雅雅","丸井ブン太",
      "白石蔵ノ介","入江奏多"
    ],
    maxQuantity: 50,
    maxBoxes: 5,
    boxSize: null,
    priority: 1
  },

  {
    id: "ca04",
    companyId: "charaani",
    name: "BIGアクリルスタンド おにぎりVer.",
    price: 4400,
    category: "open",
    salesType: "online",
    characters: [
      "越前リョーマ","手塚国光","不二周助","乾 貞治",
      "跡部景吾","幸村精市","仁王雅治","丸井ブン太",
      "白石蔵ノ介","入江奏多"
    ],
    maxQuantity: 5,
    maxBoxes: 0,
    priority: 2
  },

  {
    id: "ca05",
    companyId: "charaani",
    name: "きらきらアクリルブロック おにぎりVer.",
    price: 1650,
    category: "open",
    salesType: "online",
    characters: [
      "越前リョーマ","手塚国光","不二周助","乾 貞治",
      "跡部景吾","幸村精市","仁王雅治","丸井ブン太",
      "白石蔵ノ介","入江奏多"
    ],
    maxQuantity: 5,
    maxBoxes: 0,
    priority: 2
  },

  {
    id: "ca06",
    companyId: "charaani",
    name: "A4クリアファイル2枚セット おにぎりVer.",
    price: 1100,
    category: "open",
    salesType: "online",
    characters: [
      "越前リョーマ","幸村精市",
      "手塚国光","跡部景吾",
      "不二周助","乾 貞治",
      "仁王雅雅","丸井ブン太",
      "白石蔵ノ介","入江奏多"
    ],
    maxQuantity: 5,
    maxBoxes: 0,
    priority: 2
  },

  // -------------------------------------------------
  // メディコス
  // -------------------------------------------------

  {
    id: "me01",
    companyId: "medicos",
    name: "BIGアクリルスタンド",
    price: 2035,
    category: "open",
    salesType: "both",
    characters: [
      "不二周助","観月はじめ","跡部景吾",
      "幸村精市","切原赤也","白石蔵ノ介"
    ],
    maxQuantity: 5,
    priority: 1
  },

  {
    id: "me02",
    companyId: "medicos",
    name: "ミニフォトカードコレクション",
    price: 330,
    category: "random",
    salesType: "both",
    characters: [
      "不二周助","観月はじめ","跡部景吾",
      "幸村精市","切原赤也","白石蔵ノ介"
    ],
    maxQuantity: 30,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  {
    id: "me03",
    companyId: "medicos",
    name: "ブロマイドセット",
    price: 1485,
    category: "open",
    salesType: "both",
    characters: [],
    maxQuantity: 5,
    priority: 2
  },

  {
    id: "me04",
    companyId: "medicos",
    name: "クリアカードコレクション",
    price: 495,
    category: "random",
    salesType: "both",
    characters: [
      "不二周助","観月はじめ","跡部景吾",
      "幸村精市","切原赤也","白石蔵ノ介"
    ],
    maxQuantity: 30,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  {
    id: "me05",
    companyId: "medicos",
    name: "缶バッジコレクション",
    price: 550,
    category: "random",
    salesType: "both",
    characters: [
      "不二周助","観月はじめ","跡部景吾",
      "幸村精市","切原赤也","白石蔵ノ介"
    ],
    maxQuantity: 30,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  {
    id: "me06",
    companyId: "medicos",
    name: "アクリルブロックコレクション",
    price: 990,
    category: "random",
    salesType: "both",
    characters: [
      "不二周助","観月はじめ","跡部景吾",
      "幸村精市","切原赤也","白石蔵ノ介"
    ],
    maxQuantity: 30,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  // -------------------------------------------------
  // THEキャラ
  // -------------------------------------------------

  {
    id: "tc01",
    companyId: "thechara",
    name: "インスタントフォト風カード winter ver.",
    price: 440,
    category: "random",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","幸村精市","柳 蓮二",
      "白石蔵ノ介","遠山金太郎"
    ],
    maxQuantity: 50,
    maxBoxes: 5,
    boxSize: null,
    priority: 1
  },

  {
    id: "tc02",
    companyId: "thechara",
    name: "カンバッジ winter ver.",
    price: 605,
    category: "random",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","幸村精市","柳 蓮二",
      "白石蔵ノ介","遠山金太郎"
    ],
    maxQuantity: 50,
    maxBoxes: 5,
    boxSize: null,
    priority: 1
  },

  {
    id: "tc03",
    companyId: "thechara",
    name: "オーロラアクリルチャーム winter ver.",
    price: 990,
    category: "open",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","幸村精市","柳 蓮二",
      "白石蔵ノ介","遠山金太郎"
    ],
    maxQuantity: 5,
    priority: 2
  },

  {
    id: "tc04",
    companyId: "thechara",
    name: "アクリルフィギュア winter ver.",
    price: 2090,
    category: "open",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","幸村精市","柳 蓮二",
      "白石蔵ノ介","遠山金太郎"
    ],
    maxQuantity: 5,
    priority: 2
  },

  {
    id: "tc05",
    companyId: "thechara",
    name: "硬質カードケース winter ver.",
    price: 990,
    category: "open",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","幸村精市","柳 蓮二",
      "白石蔵ノ介","遠山金太郎"
    ],
    maxQuantity: 5,
    priority: 3
  },

  // -------------------------------------------------
  // エンスカイ
  // -------------------------------------------------

  {
    id: "en01",
    companyId: "ensky",
    name: "JF2027限定 生ブロマイド",
    price: 1430,
    category: "open",
    salesType: "venue",
    characters: [],
    maxQuantity: 5,
    priority: 1
  },

  {
    id: "en02",
    companyId: "ensky",
    name: "JF2027先行 アクリルスタンド",
    price: 1650,
    category: "open",
    salesType: "venue",
    characters: [
      "不二周助","不二裕太","跡部景吾",
      "仁王雅治","忍足謙也","遠野篤京"
    ],
    maxQuantity: 5,
    priority: 1
  },

  // -------------------------------------------------
  // 中外鉱業
  // -------------------------------------------------

  {
    id: "ch01",
    companyId: "chugai",
    name: "アクリルフィギュアスタンド JF2027代表スーツver.",
    price: 2200,
    category: "open",
    salesType: "both",
    characters: [
      "不二周助","跡部景吾","幸村精市","真田弦一郎",
      "仁王雅治","丸井ブン太","切原赤也","木手永四郎",
      "白石蔵ノ介","遠山金太郎","種ヶ島修二",
      "大曲竜次","越知月光","毛利寿三郎"
    ],
    maxQuantity: 5,
    priority: 1
  },

  {
    id: "ch02",
    companyId: "chugai",
    name: "トレーディングメタル缶バッジ JF2027代表スーツver.",
    price: 660,
    category: "random",
    salesType: "both",
    characters: [
      "不二周助","跡部景吾","幸村精市","真田弦一郎",
      "仁王雅治","丸井ブン太","切原赤也","木手永四郎",
      "白石蔵ノ介","遠山金太郎","種ヶ島修二",
      "大曲竜次","越知月光","毛利寿三郎"
    ],
    maxQuantity: 70,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  {
    id: "ch03",
    companyId: "chugai",
    name: "ポラショットコレクション JF2027代表スーツver.",
    price: 550,
    category: "random",
    salesType: "both",
    characters: [
      "不二周助","跡部景吾","幸村精市","真田弦一郎",
      "仁王雅治","丸井ブン太","切原赤也","木手永四郎",
      "白石蔵ノ介","遠山金太郎","種ヶ島修二",
      "大曲竜次","越知月光","毛利寿三郎"
    ],
    maxQuantity: 70,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  {
    id: "ch04",
    companyId: "chugai",
    name: "ラゲッジタグ",
    price: 1320,
    category: "open",
    salesType: "both",
    characters: SCHOOLS,
    maxQuantity: 5,
    priority: 3
  },

  {
    id: "ch05",
    companyId: "chugai",
    name: "携帯用歯ブラシ",
    price: 880,
    category: "open",
    salesType: "both",
    characters: SCHOOLS,
    maxQuantity: 5,
    priority: 3
  },

  // -------------------------------------------------
  // ショウワノート
  // -------------------------------------------------

  {
    id: "sn01",
    companyId: "showanote",
    name: "テニみくじ",
    price: 500,
    category: "random",
    salesType: "venue",
    characters: [
      "越前リョーマ","手塚国光","不二周助","跡部景吾",
      "幸村精市","柳 蓮二","白石蔵ノ介","種ヶ島修二"
    ],
    maxQuantity: 60,
    maxBoxes: 0,
    priority: 1
  },

  {
    id: "sn02",
    companyId: "showanote",
    name: "アクリルパネル",
    price: 5500,
    category: "open",
    salesType: "online",
    characters: [
      "越前リョーマ","手塚国光","不二周助","跡部景吾",
      "幸村精市","柳 蓮二","白石蔵ノ介","種ヶ島修二"
    ],
    maxQuantity: 5,
    priority: 2
  },

  // -------------------------------------------------
  // ジャンプキャラクターズストア
  // -------------------------------------------------

  {
    id: "jc01",
    companyId: "jcs",
    name: "ゼロ距離クリアファイルコレクション 第1弾",
    price: 660,
    category: "random",
    salesType: "online",
    characters: [],
    maxQuantity: 10,
    maxBoxes: 0,
    priority: 2
  },

  // -------------------------------------------------
  // アニメイト・ムービック
  // -------------------------------------------------

  {
    id: "mo01",
    companyId: "movic",
    name: "アクリルスタンド 決勝メンバー決定戦",
    price: 1650,
    category: "open",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","白石蔵ノ介","種ヶ島修二",
      "君島育斗","遠野篤京"
    ],
    maxQuantity: 5,
    priority: 1
  },

  {
    id: "mo02",
    companyId: "movic",
    name: "キャラバッジコレクション 決勝メンバー決定戦",
    price: 550,
    category: "random",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助","跡部景吾",
      "忍足侑士","白石蔵ノ介","種ヶ島修二",
      "君島育斗","遠野篤京"
    ],
    maxQuantity: 40,
    maxBoxes: 5,
    boxSize: null,
    priority: 2
  },

  {
    id: "mo03",
    companyId: "movic",
    name: "ブロマイドセット 決勝メンバー決定戦 A",
    price: 880,
    category: "open",
    salesType: "both",
    characters: [
      "越前リョーマ","不二周助",
      "白石蔵ノ介","種ヶ島修二"
    ],
    maxQuantity: 5,
    priority: 2
  },

  {
    id: "mo04",
    companyId: "movic",
    name: "ブロマイドセット 決勝メンバー決定戦 B",
    price: 880,
    category: "open",
    salesType: "both",
    characters: [
      "跡部景吾","忍足侑士",
      "君島育斗","遠野篤京"
    ],
    maxQuantity: 5,
    priority: 2
  }

];

// =====================================================
// 21 特典ルール
//
// type:
// per_amount = 金額ごとに特典
// threshold = 一定金額以上で1枚
// once = 1会計につき1枚
// none = 特典なし
//
// confirmed:
// true = 入力情報に基づく設定
// false = 未確認・要確認
// =====================================================

const GIFT_RULES = [
  {
    id: "gift-ca-venue",
    companyId: "charaani",
    mode: "venue",
    type: "per_amount",
    amount: 2000,
    confirmed: true,
    name: "特典イラストシート",
    description: "2,000円購入ごとにランダム1枚"
  },
  {
    id: "gift-ca-online",
    companyId: "charaani",
    mode: "online",
    type: "per_amount",
    amount: 2000,
    confirmed: true,
    name: "特典イラストシート",
    description: "2,000円購入ごとにランダム1枚"
  },
  {
    id: "gift-me-venue",
    companyId: "medicos",
    mode: "venue",
    type: "once",
    amount: 0,
    confirmed: true,
    name: "会場限定特典イラストカード",
    description: "1会計につき1枚"
  },
  {
    id: "gift-me-online",
    companyId: "medicos",
    mode: "online",
    type: "per_amount",
    amount: 2000,
    confirmed: true,
    name: "特典ミニカード",
    description: "2,000円購入ごとにランダム1枚"
  },
  {
    id: "gift-tc-venue",
    companyId: "thechara",
    mode: "venue",
    type: "per_amount",
    amount: 2000,
    confirmed: true,
    name: "会場購入ブロマイド",
    description: "2,000円購入ごとにランダム1枚"
  },
  {
    id: "gift-tc-online",
    companyId: "thechara",
    mode: "online",
    type: "threshold",
    amount: 2000,
    confirmed: true,
    name: "ましかくブロマイド",
    description: "2,000円以上で1枚"
  },
  {
    id: "gift-en-venue",
    companyId: "ensky",
    mode: "venue",
    type: "none",
    amount: 0,
    confirmed: false,
    name: "",
    description: "特典条件未登録"
  },
  {
    id: "gift-ch-venue",
    companyId: "chugai",
    mode: "venue",
    type: "per_amount",
    amount: 2000,
    confirmed: true,
    name: "ウェルカムボード風カード",
    description: "2,000円購入ごとにランダム1枚"
  },
  {
    id: "gift-ch-online",
    companyId: "chugai",
    mode: "online",
    type: "per_amount",
    amount: 2000,
    confirmed: true,
    name: "チケット風カード",
    description: "2,000円購入ごとにランダム1枚"
  },
  {
    id: "gift-sn-venue",
    companyId: "showanote",
    mode: "venue",
    type: "none",
    amount: 0,
    confirmed: false,
    name: "",
    description: "特典条件未登録"
  },
  {
    id: "gift-jc-online",
    companyId: "jcs",
    mode: "online",
    type: "none",
    amount: 0,
    confirmed: false,
    name: "",
    description: "特典条件未登録"
  },
  {
    id: "gift-mo-venue",
    companyId: "movic",
    mode: "venue",
    type: "none",
    amount: 0,
    confirmed: false,
    name: "",
    description: "特典条件未登録"
  },
  {
    id: "gift-mo-online",
    companyId: "movic",
    mode: "online",
    type: "none",
    amount: 0,
    confirmed: false,
    name: "",
    description: "特典条件未登録"
  }
];

// =====================================================
// 22 通販サイト情報
//
// 送料は公式確認できていないため
// 初期値をnullにする。
// =====================================================

const SHIPPING = [
  {
    shopId: "charaani",
    companyId: "charaani",
    name: "キャラアニ.com",
    shipping: null,
    note: "送料未確認"
  },
  {
    shopId: "medicos",
    companyId: "medicos",
    name: "メディコス通販",
    shipping: null,
    note: "送料未確認"
  },
  {
    shopId: "thechara",
    companyId: "thechara",
    name: "THEキャラ通販",
    shipping: null,
    note: "送料未確認"
  },
  {
    shopId: "ensky",
    companyId: "ensky",
    name: "エンスカイ通販",
    shipping: null,
    note: "送料未確認"
  },
  {
    shopId: "chugai",
    companyId: "chugai",
    name: "Chugaionline",
    shipping: null,
    note: "送料未確認"
  },
  {
    shopId: "jcs",
    companyId: "jcs",
    name: "ジャンプキャラクターズストア",
    shipping: null,
    note: "送料未確認"
  },
  {
    shopId: "movic",
    companyId: "movic",
    name: "アニメイト通販",
    shipping: null,
    note: "送料未確認"
  }
];

// =====================================================
// 23 初期データ
// =====================================================

const DEFAULT_STATE = {
  version: APP_CONFIG.version,

  // 現在表示中の購入区分
  mode: "venue",

  // 購入明細
  purchases: [],

  // 友達の名前
  friends: [],

  // 通販送料の個別設定
  shippingOverrides: {},

  // お気に入り商品
  favoriteIds: [],

  // 表示設定
  filters: {
    companyId: "",
    character: "",
    priority: "all",
    search: ""
  },

  // 最終更新日時
  updatedAt: null
};

// =====================================================
// 24 商品データの確認関数
// =====================================================

function validateProductData() {
  const errors = [];

  const ids = new Set();

  PRODUCTS.forEach(product => {

    if (ids.has(product.id)) {
      errors.push(
        `商品ID重複：${product.id}`
      );
    }

    ids.add(product.id);

    if (!getCompany(product.companyId)) {
      errors.push(
        `企業ID不明：${product.name}`
      );
    }

    if (
      !Number.isFinite(product.price) ||
      product.price < 0
    ) {
      errors.push(
        `価格不正：${product.name}`
      );
    }

    if (
      !["open", "random"].includes(product.category)
    ) {
      errors.push(
        `商品区分不正：${product.name}`
      );
    }

    if (
      !["venue", "online", "both"].includes(product.salesType)
    ) {
      errors.push(
        `販売区分不正：${product.name}`
      );
    }

    if (
      product.maxQuantity != null &&
      product.maxQuantity < 0
    ) {
      errors.push(
        `購入制限不正：${product.name}`
      );
    }

    if (
      product.boxSize != null &&
      (!Number.isInteger(product.boxSize) ||
       product.boxSize <= 0)
    ) {
      errors.push(
        `BOX入り数不正：${product.name}`
      );
    }

  });

  if (errors.length) {
    console.error(
      "商品データに問題があります。",
      errors
    );
  }

  return errors;
}

// =====================================================
// 25 特典ルール取得
// =====================================================

function getGiftRule(companyId, mode) {
  return GIFT_RULES.find(rule =>
    rule.companyId === companyId &&
    rule.mode === mode
  ) || {
    companyId,
    mode,
    type: "none",
    amount: 0,
    confirmed: false,
    name: "",
    description: "特典条件未確認"
  };
}

// =====================================================
// 26 送料設定取得
// =====================================================

function getShippingInfo(companyId) {
  return SHIPPING.find(
    item => item.companyId === companyId
  ) || null;
}

function getShippingAmount(companyId) {
  const override =
    state.shippingOverrides[companyId];

  if (
    override !== undefined &&
    override !== null &&
    Number.isFinite(Number(override))
  ) {
    return Math.max(0, Number(override));
  }

  const info = getShippingInfo(companyId);

  return info && Number.isFinite(info.shipping)
    ? info.shipping
    : 0;
}

// =====================================================
// 27 送料未設定チェック
// =====================================================

function isShippingSet(companyId) {
  const override =
    state.shippingOverrides[companyId];

  return (
    override !== undefined &&
    override !== null &&
    Number.isFinite(Number(override))
  );
}

// =====================================================
// 28 通販送料合計
// =====================================================

function getTotalShipping() {
  if (state.mode !== "online") {
    return 0;
  }

  const companyIds = [
    ...new Set(
      getModeLines("online").map(line => {
        const product = getProduct(line.productId);
        return product ? product.companyId : null;
      }).filter(Boolean)
    )
  ];

  return companyIds.reduce(
    (sum, companyId) =>
      sum + getShippingAmount(companyId),
    0
  );
}

// =====================================================
// 29 企業別購入明細取得
// =====================================================

function getCompanyLines(companyId, mode = state.mode) {
  return state.purchases.filter(line => {
    const product = getProduct(line.productId);

    return (
      product &&
      product.companyId === companyId &&
      line.mode === mode
    );
  });
}

// =====================================================
// 30 企業別商品金額
// =====================================================

function getCompanyTotal(companyId, mode = state.mode) {
  return totalOf(
    getCompanyLines(companyId, mode)
  );
}

// =====================================================
// 31 特典計算
// =====================================================

function calculateGift(companyId, mode = state.mode) {
  const rule = getGiftRule(companyId, mode);

  const total = getCompanyTotal(companyId, mode);

  if (!rule.confirmed) {
    return {
      count: null,
      remaining: null,
      rule,
      total,
      status: "未確認"
    };
  }

  let count = 0;

  if (rule.type === "per_amount") {
    count = rule.amount > 0
      ? Math.floor(total / rule.amount)
      : 0;
  }

  if (rule.type === "threshold") {
    count = total >= rule.amount ? 1 : 0;
  }

  if (rule.type === "once") {
    count = total > 0 ? 1 : 0;
  }

  return {
    count,
    remaining:
      rule.amount > 0
        ? Math.max(0, rule.amount - total % rule.amount)
        : null,
    rule,
    total,
    status: "計算済み"
  };
}

// =====================================================
// 32 企業別送料込み合計
// =====================================================

function getCompanyGrandTotal(companyId, mode = state.mode) {
  const subtotal = getCompanyTotal(companyId, mode);

  if (mode !== "online") {
    return subtotal;
  }

  return subtotal + getShippingAmount(companyId);
}

// =====================================================
// 33 送料未確認企業一覧
// =====================================================

function getShippingWarnings() {
  if (state.mode !== "online") {
    return [];
  }

  const companyIds = [
    ...new Set(
      getModeLines("online").map(line => {
        const product = getProduct(line.productId);
        return product ? product.companyId : null;
      }).filter(Boolean)
    )
  ];

  return companyIds.filter(
    companyId => !isShippingSet(companyId)
  );
}


// =====================================================
// 34 現在のアプリ状態
// =====================================================

let state = structuredClone(DEFAULT_STATE);

// =====================================================
// 35 保存処理
// =====================================================

function saveState() {
  try {
    state.updatedAt = new Date().toISOString();

    localStorage.setItem(
      APP_CONFIG.storageKey,
      JSON.stringify(state)
    );

    return true;

  } catch (error) {
    console.error("保存に失敗しました。", error);
    alert("データを保存できませんでした。");
    return false;
  }
}

// =====================================================
// 36 保存データ読み込み
// =====================================================

function loadSavedState() {
  try {
    const saved = localStorage.getItem(
      APP_CONFIG.storageKey
    );

    if (!saved) {
      return null;
    }

    const parsed = JSON.parse(saved);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      throw new Error("保存データの形式が不正です。");
    }

    return parsed;

  } catch (error) {
    console.error("保存データ読み込みエラー", error);

    return null;
  }
}

// =====================================================
// 37 状態の初期化・復元
// =====================================================

function normalizeState(data) {
  const base = structuredClone(DEFAULT_STATE);

  if (!data || typeof data !== "object") {
    return base;
  }

  return {
    ...base,
    ...data,

    purchases: Array.isArray(data.purchases)
      ? data.purchases
      : [],

    friends: Array.isArray(data.friends)
      ? data.friends
      : [],

    favoriteIds: Array.isArray(data.favoriteIds)
      ? data.favoriteIds
      : [],

    shippingOverrides:
      data.shippingOverrides &&
      typeof data.shippingOverrides === "object"
        ? data.shippingOverrides
        : {},

    filters: {
      ...base.filters,
      ...(data.filters || {})
    }
  };
}

// =====================================================
// 38 旧バージョンのデータ取得
// =====================================================

function loadOldState() {
  try {
    const oldData = localStorage.getItem(
      APP_CONFIG.oldStorageKey
    );

    if (!oldData) {
      return null;
    }

    return JSON.parse(oldData);

  } catch (error) {
    console.error(
      "旧データの読み込みに失敗しました。",
      error
    );

    return null;
  }
}

// =====================================================
// 39 購入明細の形式統一
//
// modeがない旧データは、既存情報から判定。
// 判定できない場合は現地・通販の両方に
// 複製せず、現地に仮分類して確認対象にする。
// =====================================================

function normalizePurchaseLine(line) {
  if (!line || typeof line !== "object") {
    return null;
  }

  const productId = String(
    line.productId ||
    line.product_id ||
    ""
  );

  const product = getProduct(productId);

  if (!product) {
    return null;
  }

  let mode = line.mode;

  if (
    mode !== "venue" &&
    mode !== "online"
  ) {
    const oldMode =
      line.purchaseType ||
      line.type ||
      line.salesType;

    if (
      oldMode === "online" ||
      oldMode === "通販"
    ) {
      mode = "online";
    } else {
      mode = "venue";
    }
  }

  const quantity = Math.max(
    0,
    Math.floor(
      Number(line.quantity ?? line.count ?? 0)
    )
  );

  if (quantity === 0) {
    return null;
  }

  return {
    id: String(
      line.id ||
      `purchase-${productId}-${mode}-${Date.now()}`
    ),

    productId,

    mode,

    quantity,

    owner: String(
      line.owner ||
      line.friend ||
      APP_CONFIG.defaultOwner
    ),

    priority: Number.isFinite(Number(line.priority))
      ? Number(line.priority)
      : product.priority || 2,

    memo: String(line.memo || ""),

    // 旧データで確認できない購入区分は
    // ユーザー確認が必要な状態として残す。
    needsReview:
      line.mode !== "venue" &&
      line.mode !== "online" &&
      !line.purchaseType &&
      !line.type &&
      !line.salesType
  };
}

// =====================================================
// 40 既存購入明細の一度限りの補正
// =====================================================

function migrateExistingData() {
  const migrationKey =
    "jf2027-migration-v2-completed";

  if (
    localStorage.getItem(migrationKey) === "true"
  ) {
    return false;
  }

  const oldState = loadOldState();

  if (!oldState) {
    localStorage.setItem(
      migrationKey,
      "true"
    );

    return false;
  }

  const oldPurchases = Array.isArray(
    oldState.purchases
  )
    ? oldState.purchases
    : [];

  const migrated = oldPurchases
    .map(normalizePurchaseLine)
    .filter(Boolean);

  // 新しい購入明細へ統合
  const existingIds = new Set(
    state.purchases.map(item => item.id)
  );

  migrated.forEach(item => {
    if (!existingIds.has(item.id)) {
      state.purchases.push(item);
    }
  });

  // 友達情報の引き継ぎ
  if (Array.isArray(oldState.friends)) {
    const names = new Set(
      state.friends.map(friend => friend.name)
    );

    oldState.friends.forEach(friend => {
      const name = typeof friend === "string"
        ? friend
        : friend.name;

      if (
        name &&
        !names.has(name)
      ) {
        state.friends.push({
          id: `friend-${Date.now()}-${state.friends.length}`,
          name: String(name)
        });
      }
    });
  }

  // 保存
  saveState();

  // 補正完了フラグ
  localStorage.setItem(
    migrationKey,
    "true"
  );

  console.log(
    `旧データを${migrated.length}件補正しました。`
  );

  return true;
}

// =====================================================
// 41 アプリ起動時のデータ復元
// =====================================================

function initializeState() {
  const saved = loadSavedState();

  if (saved) {
    state = normalizeState(saved);
  } else {
    state = structuredClone(DEFAULT_STATE);
  }

  const migrated = migrateExistingData();

  if (migrated) {
    console.log("旧データの補正が完了しました。");
  }

  return state;
}

// =====================================================
// 42 JSONバックアップ出力
// =====================================================

function exportBackup() {
  try {
    const backup = {
      app: APP_CONFIG.name,
      version: APP_CONFIG.version,
      exportedAt: new Date().toISOString(),
      data: state
    };

    const blob = new Blob(
      [
        JSON.stringify(backup, null, 2)
      ],
      {
        type: "application/json"
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      `JF2027_backup_${new Date()
        .toISOString()
        .slice(0, 10)}.json`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

  } catch (error) {
    console.error(error);

    alert("バックアップの作成に失敗しました。");
  }
}

// =====================================================
// 43 JSONバックアップ復元
// =====================================================

function importBackup(file) {
  return new Promise((resolve, reject) => {

    if (!file) {
      reject(new Error("ファイルが選択されていません。"));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const parsed = JSON.parse(
          reader.result
        );

        const data = parsed.data || parsed;

        if (
          !data ||
          typeof data !== "object" ||
          !Array.isArray(data.purchases)
        ) {
          throw new Error(
            "バックアップ形式が正しくありません。"
          );
        }

        state = normalizeState(data);

        saveState();

        resolve(true);

      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(
        new Error("ファイルを読み込めませんでした。")
      );
    };

    reader.readAsText(file);
  });
}

// =====================================================
// 44 全データ初期化
// =====================================================

function resetAllData() {

  const confirmed = window.confirm(
    "購入明細・友達情報・設定をすべて削除します。\n" +
    "事前にバックアップを取ることをおすすめします。\n\n" +
    "本当に初期化しますか？"
  );

  if (!confirmed) {
    return false;
  }

  state = structuredClone(DEFAULT_STATE);

  saveState();

  return true;
}

// =====================================================
// 45 データ保存状態の確認
// =====================================================

function getStorageStatus() {

  const saved = loadSavedState();

  return {
    saved: Boolean(saved),

    updatedAt: saved
      ? saved.updatedAt
      : null,

    purchaseCount: saved &&
      Array.isArray(saved.purchases)
        ? saved.purchases.length
        : 0,

    friendCount: saved &&
      Array.isArray(saved.friends)
        ? saved.friends.length
        : 0
  };
}




// =====================================================
// 46 基本取得関数
// =====================================================

function getProduct(productId) {
  return PRODUCTS.find(
    product => product.id === productId
  ) || null;
}

function getCompany(companyId) {
  return COMPANIES.find(
    company => company.id === companyId
  ) || null;
}

function getCharacterProducts(character) {
  return PRODUCTS.filter(product =>
    product.characters.includes(character)
  );
}

// =====================================================
// 47 金額合計
// =====================================================

function totalOf(lines) {
  return lines.reduce((sum, line) => {
    const product = getProduct(line.productId);

    if (!product) return sum;

    return sum +
      product.price * Number(line.quantity || 0);
  }, 0);
}

// =====================================================
// 48 販売区分チェック
// =====================================================

function canSellInMode(product, mode) {
  if (!product) return false;

  if (product.salesType === "both") {
    return true;
  }

  return product.salesType === mode;
}

// =====================================================
// 49 現地・通販の購入明細取得
// =====================================================

function getModeLines(mode) {
  if (!["venue", "online"].includes(mode)) {
    return [];
  }

  return state.purchases.filter(
    line => line.mode === mode
  );
}

function getVenueLines() {
  return getModeLines("venue");
}

function getOnlineLines() {
  return getModeLines("online");
}

// =====================================================
// 50 商品ごとの購入済み数量
// =====================================================

function getPurchasedQuantity(
  productId,
  mode = state.mode
) {
  return getModeLines(mode)
    .filter(line => line.productId === productId)
    .reduce(
      (sum, line) => sum + Number(line.quantity || 0),
      0
    );
}

// =====================================================
// 51 購入制限取得
// =====================================================

function getProductLimit(product) {
  if (!product) return 0;

  return Number.isFinite(product.maxQuantity)
    ? product.maxQuantity
    : Infinity;
}

// =====================================================
// 52 購入可能数量
// =====================================================

function getRemainingQuantity(
  productId,
  mode = state.mode
) {
  const product = getProduct(productId);

  if (!product || !canSellInMode(product, mode)) {
    return 0;
  }

  const limit = getProductLimit(product);

  if (limit === Infinity) {
    return Infinity;
  }

  const purchased = getPurchasedQuantity(
    productId,
    mode
  );

  return Math.max(0, limit - purchased);
}

// =====================================================
// 53 購入制限チェック
// =====================================================

function validateQuantity(
  productId,
  quantity,
  mode = state.mode
) {
  const product = getProduct(productId);

  if (!product) {
    return {
      valid: false,
      message: "商品が見つかりません。"
    };
  }

  if (!canSellInMode(product, mode)) {
    return {
      valid: false,
      message: "この商品は選択した購入区分では販売されません。"
    };
  }

  if (
    !Number.isInteger(quantity) ||
    quantity < 1
  ) {
    return {
      valid: false,
      message: "数量は1以上の整数で入力してください。"
    };
  }

  const remaining = getRemainingQuantity(
    productId,
    mode
  );

  if (quantity > remaining) {
    return {
      valid: false,
      message:
        `購入上限を超えています。残り購入可能数：${remaining}`
    };
  }

  return {
    valid: true,
    message: ""
  };
}

// =====================================================
// 54 購入明細ID生成
// =====================================================

function createPurchaseId() {
  return (
    "purchase-" +
    Date.now() +
    "-" +
    Math.random().toString(36).slice(2, 9)
  );
}

// =====================================================
// 55 購入明細追加
// =====================================================

function addPurchase(
  productId,
  quantity = 1,
  owner = APP_CONFIG.defaultOwner,
  mode = state.mode,
  priority = null
) {
  const check = validateQuantity(
    productId,
    quantity,
    mode
  );

  if (!check.valid) {
    alert(check.message);
    return false;
  }

  const product = getProduct(productId);

  const existing = state.purchases.find(line =>
    line.productId === productId &&
    line.mode === mode &&
    line.owner === owner
  );

  // 同じ商品・購入者・購入区分なら統合
  if (existing) {
    const totalQuantity =
      existing.quantity + quantity;

    const totalCheck = validateQuantity(
      productId,
      quantity,
      mode
    );

    if (!totalCheck.valid) {
      return false;
    }

    existing.quantity = totalQuantity;

  } else {
    state.purchases.push({
      id: createPurchaseId(),
      productId,
      mode,
      quantity,
      owner,
      priority: priority ?? product.priority ?? 2,
      memo: "",
      needsReview: false
    });
  }

  saveState();

  return true;
}

// =====================================================
// 56 購入明細の数量変更
// =====================================================

function updatePurchaseQuantity(
  purchaseId,
  newQuantity
) {
  const line = state.purchases.find(
    item => item.id === purchaseId
  );

  if (!line) return false;

  if (
    !Number.isInteger(newQuantity) ||
    newQuantity < 0
  ) {
    alert("数量を正しく入力してください。");
    return false;
  }

  const product = getProduct(line.productId);

  if (!product) return false;

  const otherQuantity = getModeLines(line.mode)
    .filter(item =>
      item.productId === line.productId &&
      item.id !== purchaseId
    )
    .reduce(
      (sum, item) => sum + item.quantity,
      0
    );

  const limit = getProductLimit(product);

  if (
    otherQuantity + newQuantity > limit
  ) {
    alert(
      `購入上限は${limit}個です。`
    );
    return false;
  }

  if (newQuantity === 0) {
    return removePurchase(purchaseId);
  }

  line.quantity = newQuantity;

  saveState();

  return true;
}

// =====================================================
// 57 購入明細削除
// =====================================================

function removePurchase(purchaseId) {
  const index = state.purchases.findIndex(
    line => line.id === purchaseId
  );

  if (index < 0) return false;

  state.purchases.splice(index, 1);

  saveState();

  return true;
}

// =====================================================
// 58 現地・通販の一括切り替え
// =====================================================

function switchMode(mode) {
  if (!["venue", "online"].includes(mode)) {
    return false;
  }

  state.mode = mode;

  saveState();

  return true;
}

// =====================================================
// 59 購入区分ごとの合計金額
// =====================================================

function getModeTotal(mode) {
  return totalOf(getModeLines(mode));
}

function getVenueTotal() {
  return getModeTotal("venue");
}

function getOnlineTotal() {
  return getModeTotal("online");
}

// =====================================================
// 60 全体合計
// =====================================================

function getAllProductTotal() {
  return (
    getVenueTotal() +
    getOnlineTotal()
  );
}

// =====================================================
// 61 企業別商品一覧
// =====================================================

function getProductsByCompany(
  companyId,
  mode = state.mode
) {
  return PRODUCTS.filter(product =>
    product.companyId === companyId &&
    canSellInMode(product, mode)
  );
}

// =====================================================
// 62 商品検索
// =====================================================

function searchProducts(keyword) {
  const word = String(keyword || "")
    .trim()
    .toLowerCase();

  if (!word) return PRODUCTS;

  return PRODUCTS.filter(product => {

    const company = getCompany(
      product.companyId
    );

    const text = [
      product.name,
      company?.name,
      ...product.characters
    ].join(" ").toLowerCase();

    return text.includes(word);
  });
}

// =====================================================
// 63 商品の優先順位変更
// =====================================================

function updatePriority(
  purchaseId,
  priority
) {
  const line = state.purchases.find(
    item => item.id === purchaseId
  );

  if (!line) return false;

  if (![1, 2, 3, 4, 5].includes(Number(priority))) {
    return false;
  }

  line.priority = Number(priority);

  saveState();

  return true;
}

// =====================================================
// 64 優先順位で並び替え
// =====================================================

function sortPurchasesByPriority(
  mode = state.mode
) {
  return [...getModeLines(mode)].sort(
    (a, b) => a.priority - b.priority
  );
}

// =====================================================
// 65 商品のお気に入り登録
// =====================================================

function toggleFavorite(productId) {
  if (!getProduct(productId)) {
    return false;
  }

  const index = state.favoriteIds.indexOf(
    productId
  );

  if (index >= 0) {
    state.favoriteIds.splice(index, 1);
  } else {
    state.favoriteIds.push(productId);
  }

  saveState();

  return true;
}

// =====================================================
// 66 お気に入り判定
// =====================================================

function isFavorite(productId) {
  return state.favoriteIds.includes(productId);
}

// =====================================================
// 67 商品データの整合性確認
// =====================================================

function checkPurchaseIntegrity() {
  const errors = [];

  state.purchases.forEach(line => {

    const product = getProduct(line.productId);

    if (!product) {
      errors.push(
        `商品が存在しません：${line.productId}`
      );
      return;
    }

    if (
      !["venue", "online"].includes(line.mode)
    ) {
      errors.push(
        `購入区分が不正です：${product.name}`
      );
    }

    if (
      !Number.isInteger(line.quantity) ||
      line.quantity < 1
    ) {
      errors.push(
        `数量が不正です：${product.name}`
      );
    }

  });

  return errors;
}

// =====================================================
// 68 企業別購入集計
// =====================================================

function getCompanySummary(
  companyId,
  mode = state.mode
) {
  const company = getCompany(companyId);

  if (!company) return null;

  const lines = getCompanyLines(
    companyId,
    mode
  );

  const subtotal = totalOf(lines);

  const shipping = mode === "online"
    ? getShippingAmount(companyId)
    : 0;

  const gift = calculateGift(
    companyId,
    mode
  );

  return {
    companyId,
    companyName: company.name,
    mode,
    lines,
    itemCount: lines.reduce(
      (sum, line) => sum + line.quantity,
      0
    ),
    subtotal,
    shipping,
    total: subtotal + shipping,
    giftCount: gift.count,
    giftRemaining: gift.remaining,
    giftRule: gift.rule,
    giftStatus: gift.status
  };
}

// =====================================================
// 69 全企業の集計
// =====================================================

function getAllCompanySummaries(
  mode = state.mode
) {
  return COMPANIES.map(company =>
    getCompanySummary(company.id, mode)
  );
}

// =====================================================
// 70 購入商品がある企業だけ取得
// =====================================================

function getActiveCompanySummaries(
  mode = state.mode
) {
  return getAllCompanySummaries(mode)
    .filter(summary =>
      summary && summary.lines.length > 0
    );
}

// =====================================================
// 71 企業別合計金額
// =====================================================

function getCompanySubtotal(
  companyId,
  mode = state.mode
) {
  return getCompanyTotal(companyId, mode);
}

// =====================================================
// 72 全企業の商品金額合計
// =====================================================

function getAllCompaniesSubtotal(
  mode = state.mode
) {
  return COMPANIES.reduce(
    (sum, company) =>
      sum + getCompanyTotal(company.id, mode),
    0
  );
}

// =====================================================
// 73 全企業の送料合計
// =====================================================

function getAllCompaniesShipping() {
  return COMPANIES.reduce(
    (sum, company) => {
      if (
        getCompanyLines(
          company.id,
          "online"
        ).length === 0
      ) {
        return sum;
      }

      return sum +
        getShippingAmount(company.id);
    },
    0
  );
}

// =====================================================
// 74 企業別特典の追加必要金額
// =====================================================

function getGiftShortage(
  companyId,
  mode = state.mode
) {
  const gift = calculateGift(
    companyId,
    mode
  );

  if (
    gift.count === null ||
    gift.rule.type !== "per_amount"
  ) {
    return null;
  }

  if (gift.total <= 0) {
    return gift.rule.amount;
  }

  return gift.remaining;
}

// =====================================================
// 75 次の特典獲得金額
// =====================================================

function getNextGiftTarget(
  companyId,
  mode = state.mode
) {
  const rule = getGiftRule(
    companyId,
    mode
  );

  if (
    !rule.confirmed ||
    rule.type !== "per_amount" ||
    rule.amount <= 0
  ) {
    return null;
  }

  const total = getCompanyTotal(
    companyId,
    mode
  );

  return (
    Math.floor(total / rule.amount) + 1
  ) * rule.amount;
}

// =====================================================
// 76 特典が増えるまでの金額
// =====================================================

function getAmountUntilNextGift(
  companyId,
  mode = state.mode
) {
  const target = getNextGiftTarget(
    companyId,
    mode
  );

  if (target === null) {
    return null;
  }

  return Math.max(
    0,
    target - getCompanyTotal(companyId, mode)
  );
}

// =====================================================
// 77 追加購入候補の商品取得
//
// 追加購入候補は、現在の購入区分で
// 販売されている商品だけを対象にする。
// =====================================================

function getGiftCandidateProducts(
  companyId,
  mode = state.mode
) {
  return PRODUCTS.filter(product =>
    product.companyId === companyId &&
    canSellInMode(product, mode) &&
    getRemainingQuantity(product.id, mode) > 0
  );
}

// =====================================================
// 78 特典までの追加購入提案
//
// 例：現在1,500円
// 特典条件2,000円
// あと500円
//
// 500円以上の商品を候補にする。
// 最も安く条件を満たす商品を優先。
// =====================================================

function suggestGiftProducts(
  companyId,
  mode = state.mode
) {
  const shortage = getAmountUntilNextGift(
    companyId,
    mode
  );

  if (
    shortage === null ||
    shortage <= 0
  ) {
    return [];
  }

  const candidates = getGiftCandidateProducts(
    companyId,
    mode
  );

  return candidates
    .filter(product =>
      product.price >= shortage
    )
    .map(product => ({
      product,
      price: product.price,
      excess: product.price - shortage,
      requiredAmount: shortage
    }))
    .sort((a, b) =>
      a.price - b.price ||
      a.excess - b.excess
    );
}

// =====================================================
// 79 複数購入で特典に届く組み合わせ提案
//
// 1商品では条件に届かない場合に使用。
// 追加購入は最大3商品までの組み合わせ。
// =====================================================

function suggestGiftCombinations(
  companyId,
  mode = state.mode,
  maxItems = 3
) {
  const shortage = getAmountUntilNextGift(
    companyId,
    mode
  );

  if (
    shortage === null ||
    shortage <= 0
  ) {
    return [];
  }

  const products = getGiftCandidateProducts(
    companyId,
    mode
  );

  const candidates = [];

  function search(
    startIndex,
    selected,
    total
  ) {
    if (total >= shortage) {
      candidates.push({
        products: [...selected],
        total,
        excess: total - shortage
      });

      return;
    }

    if (selected.length >= maxItems) {
      return;
    }

    for (
      let i = startIndex;
      i < products.length;
      i++
    ) {
      const product = products[i];

      selected.push(product);

      search(
        i,
        selected,
        total + product.price
      );

      selected.pop();
    }
  }

  search(0, [], 0);

  // 安い組み合わせを優先
  return candidates
    .sort((a, b) =>
      a.total - b.total ||
      a.excess - b.excess ||
      a.products.length - b.products.length
    )
    .slice(0, 10);
}

// =====================================================
// 80 最もお得な追加購入提案
// =====================================================

function getBestGiftSuggestion(
  companyId,
  mode = state.mode
) {
  const shortage = getAmountUntilNextGift(
    companyId,
    mode
  );

  if (
    shortage === null ||
    shortage <= 0
  ) {
    return {
      available: false,
      message: "追加特典の条件がありません。"
    };
  }

  const single = suggestGiftProducts(
    companyId,
    mode
  );

  if (single.length > 0) {
    const best = single[0];

    return {
      available: true,
      type: "single",
      shortage,
      products: [best.product],
      total: best.price,
      excess: best.excess
    };
  }

  const combinations = suggestGiftCombinations(
    companyId,
    mode
  );

  if (combinations.length > 0) {
    const best = combinations[0];

    return {
      available: true,
      type: "combination",
      shortage,
      products: best.products,
      total: best.total,
      excess: best.excess
    };
  }

  return {
    available: false,
    shortage,
    message: "購入上限内で条件を満たす商品がありません。"
  };
}

// =====================================================
// 81 特典追加購入の実行
// =====================================================

function addGiftSuggestion(
  companyId,
  mode = state.mode
) {
  const suggestion = getBestGiftSuggestion(
    companyId,
    mode
  );

  if (!suggestion.available) {
    alert(suggestion.message);
    return false;
  }

  const names = suggestion.products
    .map(product => product.name)
    .join("\n");

  const confirmed = window.confirm(
    "以下の商品を追加しますか？\n\n" +
    names +
    "\n\n追加金額：" +
    suggestion.total.toLocaleString("ja-JP") +
    "円"
  );

  if (!confirmed) return false;

  // まとめて登録する前に上限を確認
  const required = new Map();

  suggestion.products.forEach(product => {
    required.set(
      product.id,
      (required.get(product.id) || 0) + 1
    );
  });

  for (const [productId, quantity] of required) {
    if (
      getRemainingQuantity(productId, mode) <
      quantity
    ) {
      alert("購入上限を超えるため追加できません。");
      return false;
    }
  }

  suggestion.products.forEach(product => {
    const result = addPurchase(
      product.id,
      1,
      APP_CONFIG.defaultOwner,
      mode
    );

    if (!result) {
      return false;
    }
  });

  saveState();

  return true;
}

// =====================================================
// 82 企業別特典表示用データ
// =====================================================

function getGiftDisplayData(
  companyId,
  mode = state.mode
) {
  const gift = calculateGift(
    companyId,
    mode
  );

  if (!gift.rule.confirmed) {
    return {
      confirmed: false,
      text: "特典条件未確認"
    };
  }

  if (gift.rule.type === "none") {
    return {
      confirmed: true,
      count: 0,
      text: "特典なし"
    };
  }

  if (gift.rule.type === "once") {
    return {
      confirmed: true,
      count: gift.count,
      text: gift.count
        ? "特典1枚"
        : "購入すると特典1枚"
    };
  }

  if (gift.rule.type === "threshold") {
    return {
      confirmed: true,
      count: gift.count,
      text: gift.count
        ? "特典1枚"
        : `${gift.rule.amount.toLocaleString("ja-JP")}円以上で特典1枚`
    };
  }

  return {
    confirmed: true,
    count: gift.count,
    remaining: gift.remaining,
    text:
      `特典${gift.count}枚・次の特典まであと${gift.remaining.toLocaleString("ja-JP")}円`
  };
}

// =====================================================
// 83 企業別集計の表示順
// =====================================================

function sortCompanySummaries(
  mode = state.mode,
  sortBy = "total"
) {
  const summaries = getActiveCompanySummaries(
    mode
  );

  if (sortBy === "total") {
    return summaries.sort(
      (a, b) => b.total - a.total
    );
  }

  if (sortBy === "gift") {
    return summaries.sort(
      (a, b) =>
        (b.giftCount ?? -1) -
        (a.giftCount ?? -1)
    );
  }

  return summaries;
}

// =====================================================
// 84 全体集計
// =====================================================

function getGrandSummary() {
  const venueSubtotal = getVenueTotal();

  const onlineSubtotal = getOnlineTotal();

  const onlineShipping =
    getAllCompaniesShipping();

  return {
    venueSubtotal,
    onlineSubtotal,
    onlineShipping,

    venueTotal: venueSubtotal,

    onlineTotal:
      onlineSubtotal + onlineShipping,

    productTotal:
      venueSubtotal + onlineSubtotal,

    grandTotal:
      venueSubtotal +
      onlineSubtotal +
      onlineShipping
  };
}

// =====================================================
// 85 友達ID生成
// =====================================================

function createFriendId() {
  return (
    "friend-" +
    Date.now() +
    "-" +
    Math.random().toString(36).slice(2, 7)
  );
}

// =====================================================
// 86 友達登録
// =====================================================

function addFriend(name) {
  name = String(name || "").trim();

  if (!name) {
    alert("友達の名前を入力してください。");
    return false;
  }

  if (name === APP_CONFIG.defaultOwner) {
    alert("自分の名前として登録されています。");
    return false;
  }

  const exists = state.friends.some(
    friend => friend.name === name
  );

  if (exists) {
    alert("同じ名前が既に登録されています。");
    return false;
  }

  state.friends.push({
    id: createFriendId(),
    name
  });

  saveState();

  return true;
}

// =====================================================
// 87 友達一覧取得
// =====================================================

function getFriends() {
  return [...state.friends];
}

// =====================================================
// 88 友達情報取得
// =====================================================

function getFriend(friendId) {
  return state.friends.find(
    friend => friend.id === friendId
  ) || null;
}

// =====================================================
// 89 友達名の変更
// =====================================================

function updateFriendName(friendId, newName) {
  newName = String(newName || "").trim();

  if (!newName) {
    alert("名前を入力してください。");
    return false;
  }

  const friend = getFriend(friendId);

  if (!friend) return false;

  const duplicate = state.friends.some(
    item =>
      item.id !== friendId &&
      item.name === newName
  );

  if (duplicate) {
    alert("同じ名前が既に登録されています。");
    return false;
  }

  const oldName = friend.name;

  friend.name = newName;

  // 購入明細の名義も変更
  state.purchases.forEach(line => {
    if (line.owner === oldName) {
      line.owner = newName;
    }
  });

  saveState();

  return true;
}

// =====================================================
// 90 友達削除
// =====================================================

function removeFriend(friendId) {
  const friend = getFriend(friendId);

  if (!friend) return false;

  const hasPurchases = state.purchases.some(
    line => line.owner === friend.name
  );

  if (hasPurchases) {
    alert(
      "この友達には購入明細があります。\n" +
      "先に購入明細の名義を変更してください。"
    );

    return false;
  }

  state.friends = state.friends.filter(
    item => item.id !== friendId
  );

  saveState();

  return true;
}

// =====================================================
// 91 購入者一覧
// =====================================================

function getOwners() {
  return [
    APP_CONFIG.defaultOwner,
    ...state.friends.map(friend => friend.name)
  ];
}

// =====================================================
// 92 購入明細の購入者変更
// =====================================================

function updatePurchaseOwner(
  purchaseId,
  owner
) {
  owner = String(owner || "").trim();

  if (!getOwners().includes(owner)) {
    alert("登録されていない購入者です。");
    return false;
  }

  const line = state.purchases.find(
    item => item.id === purchaseId
  );

  if (!line) return false;

  line.owner = owner;

  saveState();

  return true;
}

// =====================================================
// 93 友達別購入明細
// =====================================================

function getFriendPurchases(
  friendName,
  mode = state.mode
) {
  return getModeLines(mode).filter(
    line => line.owner === friendName
  );
}

// =====================================================
// 94 友達別合計金額
// =====================================================

function getFriendTotal(
  friendName,
  mode = state.mode
) {
  return totalOf(
    getFriendPurchases(friendName, mode)
  );
}

// =====================================================
// 95 友達別購入商品数
// =====================================================

function getFriendItemCount(
  friendName,
  mode = state.mode
) {
  return getFriendPurchases(
    friendName,
    mode
  ).reduce(
    (sum, line) => sum + line.quantity,
    0
  );
}

// =====================================================
// 96 友達別企業集計
// =====================================================

function getFriendCompanySummary(
  friendName,
  mode = state.mode
) {
  return COMPANIES.map(company => {
    const lines = getFriendPurchases(
      friendName,
      mode
    ).filter(line => {
      const product = getProduct(line.productId);

      return product &&
        product.companyId === company.id;
    });

    return {
      companyId: company.id,
      companyName: company.name,
      lines,
      total: totalOf(lines)
    };
  }).filter(item => item.lines.length > 0);
}

// =====================================================
// 97 全員の購入者別集計
// =====================================================

function getAllOwnerSummaries(
  mode = state.mode
) {
  return getOwners().map(owner => {
    const lines = getModeLines(mode).filter(
      line => line.owner === owner
    );

    return {
      owner,
      itemCount: lines.reduce(
        (sum, line) => sum + line.quantity,
        0
      ),
      total: totalOf(lines),
      lines
    };
  }).filter(item => item.lines.length > 0);
}

// =====================================================
// 98 友達別購入リストの並び替え
// =====================================================

function sortFriendPurchases(
  friendName,
  mode = state.mode
) {
  return getFriendPurchases(
    friendName,
    mode
  ).sort((a, b) =>
    a.priority - b.priority
  );
}

// =====================================================
// 99 商品絞り込み
// =====================================================

function filterProducts(options = {}) {
  const {
    companyId = "",
    character = "",
    priority = "all",
    search = "",
    favoritesOnly = false,
    mode = state.mode
  } = options;

  let result = PRODUCTS.filter(product => {
    return canSellInMode(product, mode);
  });

  // 企業
  if (companyId) {
    result = result.filter(
      product => product.companyId === companyId
    );
  }

  // キャラクター
  if (character) {
    result = result.filter(product =>
      product.characters.includes(character)
    );
  }

  // 優先順位
  if (priority !== "all") {
    result = result.filter(
      product => product.priority === Number(priority)
    );
  }

  // キーワード
  if (search.trim()) {
    const word = search.trim().toLowerCase();

    result = result.filter(product => {
      const company = getCompany(
        product.companyId
      );

      const text = [
        product.name,
        company?.name,
        ...product.characters
      ].join(" ").toLowerCase();

      return text.includes(word);
    });
  }

  // お気に入り
  if (favoritesOnly) {
    result = result.filter(product =>
      isFavorite(product.id)
    );
  }

  return result;
}

// =====================================================
// 100 企業一覧取得
// =====================================================

function getAvailableCompanies(
  mode = state.mode
) {
  const companyIds = new Set(
    PRODUCTS
      .filter(product =>
        canSellInMode(product, mode)
      )
      .map(product => product.companyId)
  );

  return COMPANIES.filter(company =>
    companyIds.has(company.id)
  );
}

// =====================================================
// 101 キャラクター一覧取得
// =====================================================

function getAvailableCharacters(
  mode = state.mode
) {
  const characters = new Set();

  PRODUCTS
    .filter(product =>
      canSellInMode(product, mode)
    )
    .forEach(product => {
      product.characters.forEach(character =>
        characters.add(character)
      );
    });

  return [...characters].sort(
    (a, b) => a.localeCompare(b, "ja")
  );
}

// =====================================================
// 102 フィルター保存
// =====================================================

function updateFilters(options = {}) {
  state.filters = {
    ...state.filters,
    ...options
  };

  saveState();

  return state.filters;
}

// =====================================================
// 103 フィルター初期化
// =====================================================

function resetFilters() {
  state.filters = {
    companyId: "",
    character: "",
    priority: "all",
    search: ""
  };

  saveState();
}

// =====================================================
// 104 優先順位別購入明細
// =====================================================

function getPrioritySummary(
  mode = state.mode
) {
  const lines = getModeLines(mode);

  return [1, 2, 3, 4, 5].map(priority => {
    const filtered = lines.filter(
      line => line.priority === priority
    );

    return {
      priority,
      count: filtered.reduce(
        (sum, line) => sum + line.quantity,
        0
      ),
      total: totalOf(filtered),
      lines: filtered
    };
  });
}

// =====================================================
// 105 購入者別一覧を企業順に表示するデータ
// =====================================================

function getOwnerCompanyDetails(
  owner,
  mode = state.mode
) {
  return COMPANIES.map(company => {
    const lines = getModeLines(mode).filter(line => {
      const product = getProduct(line.productId);

      return (
        line.owner === owner &&
        product &&
        product.companyId === company.id
      );
    });

    return {
      companyId: company.id,
      companyName: company.name,
      lines,
      total: totalOf(lines)
    };
  }).filter(company =>
    company.lines.length > 0
  );
}

// =====================================================
// 106 購入者別一覧の全体合計
// =====================================================

function getAllOwnerTotal(
  mode = state.mode
) {
  return getAllOwnerSummaries(mode).reduce(
    (sum, owner) => sum + owner.total,
    0
  );
}

// =====================================================
// 107 友達別の購入明細確認
// =====================================================

function validateFriendPurchases(
  mode = state.mode
) {
  const warnings = [];

  state.purchases
    .filter(line => line.mode === mode)
    .forEach(line => {
      if (!getOwners().includes(line.owner)) {
        warnings.push({
          purchaseId: line.id,
          message:
            `購入者が未登録です：${line.owner}`
        });
      }
    });

  return warnings;
}


/* =====================================================
 JF2027 テニプリ買い物リスト
 第8回 / 全8回
 画像出力・共有・バックアップ
 ===================================================== */

// =====================================================
// 127 画像出力用ライブラリ
// =====================================================

function loadImageLibrary() {
  return new Promise((resolve, reject) => {
    if (window.html2canvas) {
      resolve();
      return;
    }

    const script = document.createElement("script");

    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";

    script.onload = resolve;
    script.onerror = () => reject(
      new Error("画像出力ライブラリを読み込めませんでした。")
    );

    document.head.appendChild(script);
  });
}

// =====================================================
// 128 画像保存
// =====================================================

async function exportElementAsImage(element, filename) {
  if (!element) {
    alert("画像にする内容がありません。");
    return false;
  }

  try {
    await loadImageLibrary();

    const canvas = await html2canvas(element, {
      backgroundColor: "#ffffff",
      scale: 2,
      useCORS: true
    });

    const link = document.createElement("a");

    link.download = filename;
    link.href = canvas.toDataURL("image/png");

    link.click();

    return true;

  } catch (error) {
    console.error(error);

    alert("画像の保存に失敗しました。");
    return false;
  }
}

// =====================================================
// 129 現地リスト画像出力
// =====================================================

async function exportVenueImage() {
  const oldMode = state.mode;

  switchMode("venue");
  renderAll();

  await new Promise(resolve =>
    requestAnimationFrame(resolve)
  );

  const result = await exportElementAsImage(
    $("#purchase-list"),
    "JF2027_現地買い物リスト.png"
  );

  switchMode(oldMode);
  renderAll();

  return result;
}

// =====================================================
// 130 通販リスト画像出力
// =====================================================

async function exportOnlineImage() {
  const oldMode = state.mode;

  switchMode("online");
  renderAll();

  await new Promise(resolve =>
    requestAnimationFrame(resolve)
  );

  const result = await exportElementAsImage(
    $("#purchase-list"),
    "JF2027_通販買い物リスト.png"
  );

  switchMode(oldMode);
  renderAll();

  return result;
}

// =====================================================
// 131 友達別画像出力
// =====================================================

async function exportFriendImage(friendName) {
  const container = $("#friend-summary");

  if (!container) return false;

  const oldMode = state.mode;

  const result = await exportElementAsImage(
    container,
    `JF2027_${friendName}_購入リスト.png`
  );

  state.mode = oldMode;

  return result;
}

// =====================================================
// 132 購入リスト共有テキスト作成
// =====================================================

function createShareText(mode = state.mode) {
  const lines = getModeLines(mode);

  const title = mode === "venue"
    ? "JF2027 現地購入リスト"
    : "JF2027 通販購入リスト";

  let text = `${title}\n\n`;

  COMPANIES.forEach(company => {
    const companyLines = lines.filter(line => {
      const product = getProduct(line.productId);

      return product &&
        product.companyId === company.id;
    });

    if (!companyLines.length) return;

    text += `【${company.name}】\n`;

    companyLines.forEach(line => {
      const product = getProduct(line.productId);

      text +=
        `・${product.name} × ${line.quantity}` +
        `（${line.owner}）\n`;
    });

    text += `小計：${yen(totalOf(companyLines))}\n\n`;
  });

  text += `合計：${yen(
    mode === "venue"
      ? getVenueTotal()
      : getOnlineTotal()
  )}`;

  return text;
}

// =====================================================
// 133 共有機能
// =====================================================

async function sharePurchaseList(mode = state.mode) {
  const text = createShareText(mode);

  if (navigator.share) {
    try {
      await navigator.share({
        title: "JF2027 テニプリ買い物リスト",
        text
      });

      return true;

    } catch (error) {
      if (error.name === "AbortError") {
        return false;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(text);

    alert("買い物リストをコピーしました。");

    return true;

  } catch (error) {
    alert("共有に失敗しました。");

    return false;
  }
}

// =====================================================
// 134 JSONバックアップ
// =====================================================

function exportBackup() {
  saveState();

  const backup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    state
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "JF2027_backup.json";
  link.click();

  URL.revokeObjectURL(url);
}

// =====================================================
// 135 JSON復元
// =====================================================

function importBackup(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("ファイルがありません。"));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result);

        if (
          !backup.state ||
          !Array.isArray(backup.state.purchases)
        ) {
          throw new Error("バックアップ形式が違います。");
        }

        const confirmed = window.confirm(
          "現在のデータをバックアップの内容で置き換えますか？"
        );

        if (!confirmed) {
          resolve(false);
          return;
        }

        state = backup.state;

        saveState();
        renderAll();

        resolve(true);

      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("ファイルを読み込めませんでした。"));
    };

    reader.readAsText(file);
  });
}

// =====================================================
// 136 印刷
// =====================================================

function printPurchaseList() {
  window.print();
}

// =====================================================
// 137 友達追加フォーム
// =====================================================

function handleAddFriend() {
  const input = $("#friend-name");

  if (!input) return;

  const success = addFriend(input.value);

  if (success) {
    input.value = "";
    renderAll();
  }
}

// =====================================================
// 138 友達一覧表示
// =====================================================

function renderFriendManagement() {
  const container = $("#friend-management");

  if (!container) return;

  container.innerHTML = getFriends().map(friend => `
    <div class="friend-management-row">
      <span>${escapeHTML(friend.name)}</span>

      <button data-friend-delete="${escapeHTML(friend.id)}">
        削除
      </button>
    </div>
  `).join("");
}

// =====================================================
// 139 最終イベント登録
// =====================================================

function bindFinalEvents() {

  document.addEventListener("click", async event => {
    const target = event.target.closest("button");

    if (!target) return;

    if (target.id === "export-venue") {
      await exportVenueImage();
      return;
    }

    if (target.id === "export-online") {
      await exportOnlineImage();
      return;
    }

    if (target.id === "share-venue") {
      await sharePurchaseList("venue");
      return;
    }

    if (target.id === "share-online") {
      await sharePurchaseList("online");
      return;
    }

    if (target.id === "backup-export") {
      exportBackup();
      return;
    }

    if (target.id === "print-list") {
      printPurchaseList();
      return;
    }

    if (target.id === "friend-add") {
      handleAddFriend();
      renderFriendManagement();
      return;
    }

    if (target.dataset.friendDelete) {
      removeFriend(target.dataset.friendDelete);
      renderAll();
      renderFriendManagement();
    }
  });

  const importInput = $("#backup-import");

  if (importInput) {
    importInput.addEventListener("change", async event => {
      const file = event.target.files[0];

      if (!file) return;

      try {
        await importBackup(file);
        alert("バックアップを復元しました。");
      } catch (error) {
        alert(error.message);
      }

      importInput.value = "";
    });
  }
}

// =====================================================
// 140 最終画面更新
// =====================================================

function renderFinalAll() {
  renderAll();
  renderFriendManagement();
}

// =====================================================
// 141 アプリ最終起動
// =====================================================

function startFinalApp() {
  initializeState();

  validateProductData();

  bindEvents();
  bindFinalEvents();

  renderFinalAll();
}

// =====================================================
// 第8回終了
// =====================================================

// 108 HTMLエスケープ
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]
  );
}

// 109 金額表示
function yen(value) {
  return Number(value || 0).toLocaleString("ja-JP") + "円";
}

// 110 DOM取得
function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return [...document.querySelectorAll(selector)];
}

// 111 商品カード生成
function renderProductCard(product) {
  const company = getCompany(product.companyId);
  const remaining = getRemainingQuantity(product.id, state.mode);
  const purchased = getPurchasedQuantity(product.id, state.mode);
  const favorite = isFavorite(product.id);

  return `
    <article class="product-card">
      <div class="product-card__top">
        <span>${escapeHTML(company?.name || "")}</span>
        <button
          class="favorite-button ${favorite ? "active" : ""}"
          data-favorite="${escapeHTML(product.id)}"
        >${favorite ? "★" : "☆"}</button>
      </div>

      <h3>${escapeHTML(product.name)}</h3>

      <p>${product.characters.map(escapeHTML).join("・")}</p>

      <p class="product-card__price">${yen(product.price)}</p>

      <p>
        ${
          remaining === Infinity
            ? "購入制限なし"
            : `残り購入可能数：${remaining}`
        }
      </p>

      <p>購入済み：${purchased}個</p>

      <button
        data-add="${escapeHTML(product.id)}"
        ${remaining <= 0 ? "disabled" : ""}
      >
        ${remaining <= 0 ? "上限到達" : "＋追加"}
      </button>
    </article>
  `;
}

// 112 商品一覧
function renderProducts() {
  const container = $("#product-list");
  if (!container) return;

  const products = filterProducts({
    ...state.filters,
    mode: state.mode
  });

  container.innerHTML = products.length
    ? products.map(renderProductCard).join("")
    : '<p class="empty-message">該当する商品がありません。</p>';
}

// 113 購入区分タブ
function renderModeTabs() {
  const venue = $("#mode-venue");
  const online = $("#mode-online");

  if (!venue || !online) return;

  venue.classList.toggle("active", state.mode === "venue");
  online.classList.toggle("active", state.mode === "online");
}

// 114 企業選択肢
function renderCompanyOptions() {
  const select = $("#filter-company");
  if (!select) return;

  const current = state.filters.companyId || "";

  select.innerHTML = `
    <option value="">すべての企業</option>
    ${getAvailableCompanies().map(company => `
      <option
        value="${escapeHTML(company.id)}"
        ${current === company.id ? "selected" : ""}
      >
        ${escapeHTML(company.name)}
      </option>
    `).join("")}
  `;
}

// 115 キャラクター選択肢
function renderCharacterOptions() {
  const select = $("#filter-character");
  if (!select) return;

  const current = state.filters.character || "";

  select.innerHTML = `
    <option value="">すべてのキャラクター</option>
    ${getAvailableCharacters().map(character => `
      <option
        value="${escapeHTML(character)}"
        ${current === character ? "selected" : ""}
      >
        ${escapeHTML(character)}
      </option>
    `).join("")}
  `;
}

// 116 購入者選択肢
function renderOwnerOptions() {
  const select = $("#purchase-owner");
  if (!select) return;

  const current = select.value || APP_CONFIG.defaultOwner;

  select.innerHTML = getOwners().map(owner => `
    <option
      value="${escapeHTML(owner)}"
      ${owner === current ? "selected" : ""}
    >
      ${escapeHTML(owner)}
    </option>
  `).join("");
}

// 117 購入明細カード
function renderPurchaseLine(line) {
  const product = getProduct(line.productId);
  if (!product) return "";

  const company = getCompany(product.companyId);

  return `
    <article class="purchase-card">
      <div>
        <span>${escapeHTML(company?.name || "")}</span>
        <h3>${escapeHTML(product.name)}</h3>
        <p>購入者：${escapeHTML(line.owner)}</p>
        <p>優先度：${"★".repeat(line.priority)}</p>
        <p>${yen(product.price * line.quantity)}</p>
      </div>

      <div class="purchase-card__controls">
        <button data-quantity-minus="${escapeHTML(line.id)}">－</button>
        <span>${line.quantity}</span>
        <button data-quantity-plus="${escapeHTML(line.id)}">＋</button>
        <button data-remove="${escapeHTML(line.id)}">削除</button>
      </div>

      <div>
        <label>
          購入者
          <select data-owner="${escapeHTML(line.id)}">
            ${getOwners().map(owner => `
              <option
                value="${escapeHTML(owner)}"
                ${owner === line.owner ? "selected" : ""}
              >${escapeHTML(owner)}</option>
            `).join("")}
          </select>
        </label>

        <label>
          優先順位
          <select data-priority="${escapeHTML(line.id)}">
            ${[1, 2, 3, 4, 5].map(num => `
              <option
                value="${num}"
                ${line.priority === num ? "selected" : ""}
              >${num}</option>
            `).join("")}
          </select>
        </label>
      </div>
    </article>
  `;
}

// 118 購入明細表示
function renderPurchases() {
  const container = $("#purchase-list");
  if (!container) return;

  const lines = sortPurchasesByPriority();

  container.innerHTML = lines.length
    ? lines.map(renderPurchaseLine).join("")
    : '<p class="empty-message">まだ購入商品がありません。</p>';
}

// 119 企業別集計
function renderCompanySummary() {
  const container = $("#company-summary");
  if (!container) return;

  const summaries = getActiveCompanySummaries();

  container.innerHTML = summaries.map(summary => {
    const gift = calculateGift(summary.companyId, state.mode);
    const suggestion = getBestGiftSuggestion(summary.companyId, state.mode);

    return `
      <article class="summary-card">
        <h3>${escapeHTML(summary.companyName)}</h3>

        <p>商品合計：<strong>${yen(summary.subtotal)}</strong></p>

        ${
          state.mode === "online"
            ? `<p>送料：${isShippingSet(summary.companyId)
                ? yen(summary.shipping)
                : "未設定"}</p>`
            : ""
        }

        <p>
          特典：
          ${gift.count === null ? "未確認" : `${gift.count}枚`}
        </p>

        ${
          gift.remaining !== null
            ? `<p>次の特典まであと${yen(gift.remaining)}</p>`
            : ""
        }

        ${
          suggestion.available
            ? `
              <div class="gift-suggestion">
                <p>おすすめ追加購入</p>
                <p>${suggestion.products.map(p => escapeHTML(p.name)).join(" ＋ ")}</p>
                <p>追加金額：${yen(suggestion.total)}</p>
                <button data-gift-add="${escapeHTML(summary.companyId)}">
                  おすすめ商品を追加
                </button>
              </div>
            `
            : ""
        }
      </article>
    `;
  }).join("");
}

// 120 全体金額
function renderGrandTotal() {
  const container = $("#grand-total");
  if (!container) return;

  const summary = getGrandSummary();

  container.innerHTML = `
    <div class="total-card">
      <p>現地商品合計</p>
      <strong>${yen(summary.venueSubtotal)}</strong>

      <p>通販商品合計</p>
      <strong>${yen(summary.onlineSubtotal)}</strong>

      <p>通販送料</p>
      <strong>${yen(summary.onlineShipping)}</strong>

      <hr>

      <p>総合計</p>
      <strong class="grand-total-price">${yen(summary.grandTotal)}</strong>
    </div>
  `;
}

// 121 友達別集計
function renderFriendSummary() {
  const container = $("#friend-summary");
  if (!container) return;

  const summaries = getAllOwnerSummaries();

  container.innerHTML = summaries.map(owner => `
    <article class="friend-card">
      <h3>${escapeHTML(owner.owner)}</h3>
      <p>商品数：${owner.itemCount}個</p>
      <strong>${yen(owner.total)}</strong>

      <div>
        ${getOwnerCompanyDetails(owner.owner).map(company => `
          <p>
            ${escapeHTML(company.companyName)}：
            ${yen(company.total)}
          </p>
        `).join("")}
      </div>
    </article>
  `).join("");
}

// 122 送料設定
function renderShippingSettings() {
  const container = $("#shipping-settings");
  if (!container) return;

  const companies = getActiveCompanySummaries("online");

  container.innerHTML = companies.map(company => `
    <div class="shipping-row">
      <label>
        ${escapeHTML(company.companyName)}

        <input
          type="number"
          min="0"
          step="1"
          value="${
            isShippingSet(company.companyId)
              ? getShippingAmount(company.companyId)
              : ""
          }"
          placeholder="送料未設定"
          data-shipping="${escapeHTML(company.companyId)}"
        >
      </label>
    </div>
  `).join("");
}

// 123 全画面更新
function renderAll() {
  renderModeTabs();
  renderCompanyOptions();
  renderCharacterOptions();
  renderOwnerOptions();
  renderProducts();
  renderPurchases();
  renderCompanySummary();
  renderGrandTotal();
  renderFriendSummary();
  renderShippingSettings();
}

// 124 商品追加
function handleAddProduct(productId) {
  const owner = $("#purchase-owner")?.value ||
    APP_CONFIG.defaultOwner;

  const success = addPurchase(
    productId,
    1,
    owner,
    state.mode
  );

  if (success) renderAll();
}

// 125 イベント登録
function bindEvents() {
  document.addEventListener("click", event => {
    const target = event.target.closest("button");
    if (!target) return;

    if (target.dataset.mode) {
      switchMode(target.dataset.mode);
      renderAll();
      return;
    }

    if (target.dataset.add) {
      handleAddProduct(target.dataset.add);
      return;
    }

    if (target.dataset.favorite) {
      toggleFavorite(target.dataset.favorite);
      renderAll();
      return;
    }

    if (target.dataset.remove) {
      removePurchase(target.dataset.remove);
      renderAll();
      return;
    }

    if (target.dataset.quantityPlus) {
      const line = state.purchases.find(
        item => item.id === target.dataset.quantityPlus
      );

      if (line) {
        updatePurchaseQuantity(line.id, line.quantity + 1);
      }

      renderAll();
      return;
    }

    if (target.dataset.quantityMinus) {
      const line = state.purchases.find(
        item => item.id === target.dataset.quantityMinus
      );

      if (line) {
        updatePurchaseQuantity(line.id, line.quantity - 1);
      }

      renderAll();
      return;
    }

    if (target.dataset.giftAdd) {
      addGiftSuggestion(target.dataset.giftAdd, state.mode);
      renderAll();
    }
  });

  document.addEventListener("change", event => {
    const target = event.target;

    if (target.id === "filter-company") {
      updateFilters({ companyId: target.value });
      renderProducts();
      return;
    }

    if (target.id === "filter-character") {
      updateFilters({ character: target.value });
      renderProducts();
      return;
    }

    if (target.id === "filter-priority") {
      updateFilters({ priority: target.value });
      renderProducts();
      return;
    }

    if (target.id === "filter-search") {
      updateFilters({ search: target.value });
      renderProducts();
      return;
    }

    if (target.id === "filter-favorites") {
      state.filters.favoritesOnly = target.checked;
      saveState();
      renderProducts();
      return;
    }

    if (target.dataset.owner) {
      updatePurchaseOwner(target.dataset.owner, target.value);
      renderAll();
      return;
    }

    if (target.dataset.priority) {
      updatePriority(target.dataset.priority, Number(target.value));
      renderAll();
      return;
    }

    if (target.dataset.shipping) {
      const companyId = target.dataset.shipping;
      const value = target.value.trim();

      if (value === "") {
        delete state.shippingOverrides[companyId];
      } else {
        const amount = Number(value);

        if (!Number.isFinite(amount) || amount < 0) {
          alert("送料を正しく入力してください。");
          renderShippingSettings();
          return;
        }

        state.shippingOverrides[companyId] = amount;
      }

      saveState();
      renderAll();
    }
  });
}

// 126 アプリ起動
function startApp() {
  initializeState();
  validateProductData();
  bindEvents();
  renderAll();
}

document.addEventListener("DOMContentLoaded", () => {
  startFinalApp();
});

