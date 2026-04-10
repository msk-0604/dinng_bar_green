export type MenuRow = {
  name: string;
  price: string;
};

export type MenuCategory = {
  title: string;
  rows: MenuRow[];
};

export const foodCategories: MenuCategory[] = [
  {
    title: "名物！土鍋ごはん",
    rows: [
      { name: "死ぬ前に食べたいのは親子丼です。", price: "2,398円" },
      { name: "黒毛和牛とごぼうの土鍋ご飯", price: "2,398円" },
      { name: "たこめし土鍋ご飯", price: "2,398円" },
    ],
  },
  {
    title: "炭焼き鶏",
    rows: [
      { name: "鶏の炭焼きおまかせ3種", price: "1,078円" },
      { name: "旨塩手羽（1本）", price: "54円" },
      { name: "鶏皮串（1本）", price: "198円" },
      { name: "ヤゲン軟骨 梅ダレ", price: "528円" },
      { name: "レバー ニラダレ", price: "528円" },
      { name: "こころ にんにく醤油", price: "528円" },
      { name: "せせり ポン酢", price: "528円" },
    ],
  },
  {
    title: "炭焼きお野菜",
    rows: [
      { name: "野菜の炭焼きおまかせ3種", price: "1,078円" },
      { name: "長茄子の丸焼き 生姜醤油", price: "638円" },
      { name: "エリンギバターとポン酢", price: "638円" },
      { name: "山芋と刻みわさびの醤油漬け", price: "638円" },
      { name: "紅はるか はちみつ塩バター", price: "638円" },
      { name: "しいたけ ねぎ塩だれ", price: "748円" },
      { name: "レンコンステーキ", price: "748円" },
      { name: "ズッキーニ アンチョビマヨ", price: "価格は店舗でご確認ください" },
    ],
  },
  {
    title: "炭焼き牛",
    rows: [
      { name: "自家製タレハラミの炭焼き", price: "1,628円" },
      { name: "炭焼きハラミサンド～アンチョビマヨソース～", price: "1,298円" },
    ],
  },
  {
    title: "炭焼きつまみ",
    rows: [
      { name: "厚切りベーコン", price: "528円" },
      { name: "炙りえいひれ", price: "528円" },
      { name: "赤ウインナー", price: "528円" },
    ],
  },
  {
    title: "一品・あて",
    rows: [
      { name: "枝豆のだし漬け", price: "308円" },
      { name: "みょうがとなすのさっぱり和え", price: "528円" },
      { name: "梅水晶", price: "528円" },
      { name: "本日の生キムチ", price: "528円" },
      { name: "たこの生キムチ", price: "638円" },
      { name: "カリカリベーコンポテトサラダ", price: "748円" },
      { name: "黒豆はちみつクリームチーズ", price: "638円" },
      { name: "炙りクリームチーズの味噌漬け", price: "638円" },
      { name: "生ハム (スペイン産) バケット付", price: "858円" },
    ],
  },
  {
    title: "お刺身",
    rows: [
      { name: "たこの刺身", price: "748円" },
      { name: "A5黒毛和牛サーロインの肉寿司 (2貫)", price: "858円" },
    ],
  },
  {
    title: "揚げ物",
    rows: [
      { name: "名物 からあげキュン", price: "858円" },
      { name: "里芋のから揚げ", price: "638円" },
      { name: "green特製からあげ4個", price: "769円" },
      { name: "鳥取県・境港アジフライ1尾", price: "659円" },
      { name: "ポテトフライ", price: "638円" },
      { name: "いももちチーズ", price: "528円" },
    ],
  },
  {
    title: "〆物",
    rows: [
      { name: "あおさの赤だし", price: "418円" },
      { name: "ハラミのボロネーゼパスタ", price: "1,188円" },
      { name: "ガーリックバター明太うどん", price: "1,188円" },
    ],
  },
  {
    title: "甘味",
    rows: [
      { name: "バニラアイス オリーブソルト", price: "418円" },
      { name: "バニラアイス ナッツチョコ", price: "418円" },
    ],
  },
];

export const drinkCategories: MenuCategory[] = [
  {
    title: "ビール",
    rows: [
      { name: "生中", price: "299円" },
      { name: "生メガ", price: "499円" },
    ],
  },
];

export const courses: MenuRow[] = [
  { name: "コスパ抜群！コース9品+飲み放題 (120分)9品", price: "4,000円" },
  { name: "１番人気！コース11品+飲み放題 (120分)11品", price: "5,000円" },
  { name: "超贅沢！特別コース13品+飲み放題 全種 (120分)13品", price: "7,500円" },
  { name: "飲み放題 (90分)", price: "1,500円" },
  { name: "飲み放題 (120分)", price: "2,000円" },
  { name: "飲み放題 (180分)", price: "3,000円" },
];
