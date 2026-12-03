import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronUp, Lightbulb, Calculator, Target } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

const id = {
    title: "PENGERTIAN DAN UNSUR-UNSUR BENTUK ALJABAR",
    subtitle: "Kelas 7 · Aljabar · Materi Matematika",
    back: "Kembali ke Aljabar",

    introTitle: "Kenapa Matematika Pakai Huruf?",
    introPara1: "Bayangkan kamu punya 3 kantong, dan setiap kantong berisi sejumlah uang yang sama — tapi kamu belum tahu berapa isinya. Gimana cara nulisnya? Di sinilah",
    introPara1b: "masuk!",
    introPara1strong: "aljabar",
    introBox: "Misalnya, isi tiap kantong kita sebut Rp ",
    introBoxMid: ". Maka total uang dari 3 kantong adalah Rp ",
    introBoxEnd: ". Bentuk Rp ",
    introBoxEnd2: "inilah yang disebut",
    introBoxEnd3: "bentuk aljabar",
    introPara2a: "Kata \u201caljabar\u201d sendiri berasal dari karya ilmuwan muslim bernama",
    introPara2b: "(780–850 M). Beliau menulis buku berjudul",
    introPara2c: "yang menjadi fondasi ilmu aljabar modern.",

    konsepTitle: "Ringkasan Intisari: Unsur-Unsur Aljabar",
    konsepPara: "Sebuah bentuk aljabar tersusun dari beberapa unsur penting. Mari kenali satu per satu!",
    konsepBoxTitle: "Unsur-Unsur Bentuk Aljabar:",
    variabel: "Variabel (Peubah):",
    variabelDesc: "Simbol huruf yang mewakili bilangan yang belum diketahui. Contoh:",
    koefisien: "Koefisien:",
    koefisienDesc: "Bilangan yang dikalikan dengan variabel. Pada",
    koefisienDesc2: ", koefisiennya adalah",
    konstanta: "Konstanta:",
    konstantaDesc: "Bilangan tetap tanpa variabel. Pada",
    konstantaDesc2: ", konstantanya adalah",
    suku: "Suku:",
    sukuDesc: "Bagian dari bentuk aljabar yang dipisahkan oleh tanda + atau −.",
    jenisSuku: "Jenis-Jenis Suku:",
    sukuSatu: "Suku satu (monomial):",
    sukuDua: "Suku dua (binom):",
    sukuTiga: "Suku tiga (trinom):",
    sukuBanyak: "Suku banyak (polinom):",
    sukuBanyakDesc: "bentuk aljabar dengan lebih dari tiga suku.",
    sukuSejenis: "Suku Sejenis:",
    sukuSejenisDesc: "Dua suku disebut sejenis jika memiliki variabel",
    sukuSejenisDesc2: "dan pangkat",
    sukuSejenisDesc3: "yang sama. Hanya koefisiennya yang boleh berbeda.",
    sejenis: "sejenis ✓",
    tidakSejenis: "tidak sejenis ✗",
    tidakSejenisNote: "(pangkat y berbeda)",
    tips: "Tips:",
    tipsDesc: "Suku sejenis itu seperti 'keluarga' — boleh beda nama (koefisien), tapi harus punya 'silsilah' variabel yang sama persis!",

    contohTitle: "Contoh Soal dan Pembahasan",
    easy: "MUDAH",
    medium: "SEDANG",
    hard: "SULIT",
    example: "Contoh",
    solution: "PEMBAHASAN:",
    step: "Langkah",

    ex1Q: "Pada bentuk aljabar",
    ex1Q2: ", tentukan: koefisien",
    ex1Q3: ", koefisien",
    ex1Q4: ", konstanta, dan jumlah sukunya!",
    ex1S1: "Identifikasi setiap suku →",
    ex1S1b: "dan",
    ex1S2: "Temukan masing-masing unsur:",
    ex1Koef: "Koefisien",
    ex1Kons: "Konstanta",
    ex1Jml: "Jumlah suku",
    ex1JmlVal: "3 (suku tiga / trinom)",

    ex2Q: "Dari bentuk aljabar",
    ex2Q2: ", kelompokkan suku-suku yang sejenis!",
    ex2S1: "Daftarkan semua suku:",
    ex2S2: "Cari pasangan yang variabel dan pangkatnya sama:",
    ex2Dan: "dan",
    ex2Sejenis: "sejenis",
    ex2SamaX2: "(sama-sama",
    ex2TidakSejenis: "tidak sejenis",

    ex3Q: "Sebuah toko menjual pensil seharga Rp ",
    ex3Q2: " per batang dan buku seharga Rp ",
    ex3Q3: "rupiah per buah. Alex membeli 5 pensil dan 3 buku, lalu Sam membeli 2 pensil dan 7 buku. Nyatakan total belanja Alex dan Sam dalam bentuk aljabar! Identifikasi koefisien, variabel, dan konstantanya.",
    ex3S1: "Susun bentuk aljabar untuk masing-masing:",
    ex3Alex: "Belanja Alex",
    ex3Sam: "Belanja Sam",
    ex3S2: "Total belanja keduanya:",
    ex3S3: "Identifikasi unsur dari",
    ex3Variabel: "Variabel:",
    ex3KoefP: "Koefisien",
    ex3KoefQ: "Koefisien",
    ex3Kons: "Konstanta:",
    ex3KonsVal: "tidak ada",
    ex3Jenis: "Jenis:",
    ex3JenisVal: "suku dua (binom)",
};

type T = typeof id;

const en: T = {
    title: "UNDERSTANDING ALGEBRAIC EXPRESSIONS AND THEIR ELEMENTS",
    subtitle: "Grade 7 · Algebra · Math Animation Book",
    back: "Back to Algebra",

    introTitle: "Why Does Math Use Letters?",
    introPara1: "Imagine you have 3 bags, each containing the same amount of money — but you don't know how much. How would you write it? That's where",
    introPara1b: "comes in!",
    introPara1strong: "algebra",
    introBox: "For example, let's call the amount in each bag $",
    introBoxMid: ". The total money from 3 bags is $",
    introBoxEnd: ". The expression $",
    introBoxEnd2: "is called an",
    introBoxEnd3: "algebraic expression",
    introPara2a: "The word \u201calgebra\u201d comes from the work of a Muslim scholar named",
    introPara2b: "(780–850 AD). He wrote a book titled",
    introPara2c: "which became the foundation of modern algebra.",

    konsepTitle: "Key Summary: Elements of an Algebraic Expression",
    konsepPara: "An algebraic expression is made up of several important elements. Let's learn them one by one!",
    konsepBoxTitle: "Elements of an Algebraic Expression:",
    variabel: "Variable:",
    variabelDesc: "A letter symbol representing an unknown number. Example:",
    koefisien: "Coefficient:",
    koefisienDesc: "The number multiplied by a variable. In",
    koefisienDesc2: ", the coefficient is",
    konstanta: "Constant:",
    konstantaDesc: "A fixed number with no variable. In",
    konstantaDesc2: ", the constant is",
    suku: "Term:",
    sukuDesc: "A part of an algebraic expression separated by + or − signs.",
    jenisSuku: "Types of Terms:",
    sukuSatu: "Single term (monomial):",
    sukuDua: "Two-term (binomial):",
    sukuTiga: "Three-term (trinomial):",
    sukuBanyak: "Many terms (polynomial):",
    sukuBanyakDesc: "an algebraic expression with more than three terms.",
    sukuSejenis: "Like Terms:",
    sukuSejenisDesc: "Two terms are called like terms if they have the same variable",
    sukuSejenisDesc2: "and exponent",
    sukuSejenisDesc3: ". Only the coefficients may differ.",
    sejenis: "like terms ✓",
    tidakSejenis: "unlike terms ✗",
    tidakSejenisNote: "(different exponent of y)",
    tips: "Tips:",
    tipsDesc: 'Like terms are like a "family" — the names (coefficients) can differ, but they must share the exact same variable "lineage"!',

    contohTitle: "Examples and Solutions",
    easy: "EASY",
    medium: "MEDIUM",
    hard: "HARD",
    example: "Example",
    solution: "SOLUTION:",
    step: "Step",

    ex1Q: "In the algebraic expression",
    ex1Q2: ", find: the coefficient of",
    ex1Q3: ", the coefficient of",
    ex1Q4: ", the constant, and the number of terms!",
    ex1S1: "Identify each term →",
    ex1S1b: "and",
    ex1S2: "Find each element:",
    ex1Koef: "Coefficient of",
    ex1Kons: "Constant",
    ex1Jml: "Number of terms",
    ex1JmlVal: "3 (trinomial)",

    ex2Q: "From the algebraic expression",
    ex2Q2: ", group the like terms!",
    ex2S1: "List all terms:",
    ex2S2: "Find pairs with the same variable and exponent:",
    ex2Dan: "and",
    ex2Sejenis: "like terms",
    ex2SamaX2: "(both are",
    ex2TidakSejenis: "unlike terms",

    ex3Q: "A store sells pencils for $",
    ex3Q2: "per pencil and books for $",
    ex3Q3: "per book. Alex buys 5 pencils and 3 books, and Sam buys 2 pencils and 7 books. Express the total spending of Alex and Sam in algebraic form! Identify the coefficients, variables, and constants.",
    ex3S1: "Write the algebraic expression for each:",
    ex3Alex: "Alex's spending",
    ex3Sam: "Sam's spending",
    ex3S2: "Total spending for both:",
    ex3S3: "Identify the elements of",
    ex3Variabel: "Variables:",
    ex3KoefP: "Coefficient of",
    ex3KoefQ: "Coefficient of",
    ex3Kons: "Constant:",
    ex3KonsVal: "none",
    ex3Jenis: "Type:",
    ex3JenisVal: "two-term (binomial)",
};

const ja: T = {
    title: "代数式とその要素の理解",
    subtitle: "中学1年 · 代数 · 数学アニメーションブック",
    back: "代数に戻る",

    introTitle: "なぜ数学は文字を使うの？",
    introPara1: "3つの袋があって、それぞれに同じ金額が入っているとします — でも、いくら入っているかわかりません。どう書けばいいでしょう？そこで登場するのが",
    introPara1b: "です！",
    introPara1strong: "代数",
    introBox: "例えば、各袋の金額を$",
    introBoxMid: "とします。3つの袋の合計金額は$",
    introBoxEnd: "です。この$",
    introBoxEnd2: "という式が",
    introBoxEnd3: "代数式",
    introPara2a: "「代数」という言葉は、イスラム学者",
    introPara2b: "（780〜850年）の著作に由来します。彼は",
    introPara2c: "という本を書き、それが現代代数学の基礎となりました。",

    konsepTitle: "要点まとめ：代数式の要素",
    konsepPara: "代数式はいくつかの重要な要素で構成されています。一つずつ確認しましょう！",
    konsepBoxTitle: "代数式の要素：",
    variabel: "変数：",
    variabelDesc: "未知の数を表す文字記号。例：",
    koefisien: "係数：",
    koefisienDesc: "変数にかけられる数。",
    koefisienDesc2: "の係数は",
    konstanta: "定数：",
    konstantaDesc: "変数を含まない固定の数。",
    konstantaDesc2: "の定数は",
    suku: "項：",
    sukuDesc: "+ または − で区切られた代数式の各部分。",
    jenisSuku: "項の種類：",
    sukuSatu: "1項式（単項式）：",
    sukuDua: "2項式（二項式）：",
    sukuTiga: "3項式（三項式）：",
    sukuBanyak: "多項式（ポリノミアル）：",
    sukuBanyakDesc: "3項より多い代数式。",
    sukuSejenis: "同類項：",
    sukuSejenisDesc: "同じ変数",
    sukuSejenisDesc2: "と指数",
    sukuSejenisDesc3: "を持つ2つの項を同類項といいます。係数だけが異なっても構いません。",
    sejenis: "同類項 ✓",
    tidakSejenis: "異類項 ✗",
    tidakSejenisNote: "（yの指数が異なる）",
    tips: "ヒント：",
    tipsDesc: "同類項は「家族」のようなもの — 名前（係数）が違っても、変数の「系統」が完全に同じでなければなりません！",

    contohTitle: "例題と解説",
    easy: "基本",
    medium: "標準",
    hard: "発展",
    example: "例題",
    solution: "解説：",
    step: "ステップ",

    ex1Q: "代数式",
    ex1Q2: "において、",
    ex1Q3: "の係数、",
    ex1Q4: "の係数、定数、および項の数を求めなさい！",
    ex1S1: "各項を確認する →",
    ex1S1b: "と",
    ex1S2: "各要素を見つける：",
    ex1Koef: "の係数",
    ex1Kons: "定数",
    ex1Jml: "項の数",
    ex1JmlVal: "3（三項式）",

    ex2Q: "代数式",
    ex2Q2: "から同類項をグループ分けしなさい！",
    ex2S1: "すべての項を列挙する：",
    ex2S2: "変数と指数が同じペアを探す：",
    ex2Dan: "と",
    ex2Sejenis: "同類項",
    ex2SamaX2: "（どちらも",
    ex2TidakSejenis: "異類項",

    ex3Q: "あるお店では、鉛筆を1本$",
    ex3Q2: "、本を1冊$",
    ex3Q3: "で販売しています。Alexは鉛筆5本と本3冊を、Samは鉛筆2本と本7冊を買いました。AlexとSamの合計金額を代数式で表し、係数・変数・定数を特定してください。",
    ex3S1: "それぞれの代数式を立てる：",
    ex3Alex: "Alexの購入金額",
    ex3Sam: "Samの購入金額",
    ex3S2: "2人の合計金額：",
    ex3S3: "の要素を特定する：",
    ex3Variabel: "変数：",
    ex3KoefP: "の係数",
    ex3KoefQ: "の係数",
    ex3Kons: "定数：",
    ex3KonsVal: "なし",
    ex3Jenis: "種類：",
    ex3JenisVal: "2項式（二項式）",
};

const msMY: T = {
  title: "MAKSUD DAN UNSUR-UNSUR UNGKAPAN ALGEBRA",
  subtitle: "Tingkatan 1 · Algebra · Buku Animasi Matematik",
  back: "Kembali ke Algebra",
  introTitle: "Mengapa Matematik Menggunakan Huruf?",
  introPara1: "Bayangkan anda mempunyai 3 beg dan setiap beg mengandungi jumlah wang yang sama — tetapi anda belum tahu jumlahnya. Bagaimanakah anda menulisnya? Di sinilah",
  introPara1b: "digunakan!",
  introPara1strong: "algebra",
  introBox: "Contohnya, katakan jumlah wang dalam setiap beg ialah $",
  introBoxMid: ". Jumlah wang dalam 3 beg ialah $",
  introBoxEnd: ". Ungkapan $",
  introBoxEnd2: "ini dipanggil",
  introBoxEnd3: "ungkapan algebra",
  introPara2a: "Perkataan “algebra” berasal daripada karya seorang ilmuwan Islam bernama",
  introPara2b: "(780–850 M). Beliau menulis sebuah buku bertajuk",
  introPara2c: "yang menjadi asas kepada ilmu algebra moden.",
  konsepTitle: "Ringkasan Utama: Unsur-Unsur Ungkapan Algebra",
  konsepPara: "Ungkapan algebra terdiri daripada beberapa unsur penting. Mari kenali setiap satunya!",
  konsepBoxTitle: "Unsur-Unsur Ungkapan Algebra:",
  variabel: "Pemboleh ubah:",
  variabelDesc: "Simbol huruf yang mewakili nombor yang belum diketahui. Contoh:",
  koefisien: "Pekali:",
  koefisienDesc: "Nombor yang didarab dengan pemboleh ubah. Dalam",
  koefisienDesc2: ", pekalinya ialah",
  konstanta: "Pemalar:",
  konstantaDesc: "Nombor tetap tanpa pemboleh ubah. Dalam",
  konstantaDesc2: ", pemalarnya ialah",
  suku: "Sebutan:",
  sukuDesc: "Bahagian ungkapan algebra yang dipisahkan oleh tanda + atau −.",
  jenisSuku: "Jenis-Jenis Sebutan:",
  sukuSatu: "Sebutan tunggal (monomial):",
  sukuDua: "Dua sebutan (binomial):",
  sukuTiga: "Tiga sebutan (trinomial):",
  sukuBanyak: "Banyak sebutan (polinomial):",
  sukuBanyakDesc: "ungkapan algebra yang mempunyai lebih daripada tiga sebutan.",
  sukuSejenis: "Sebutan Serupa:",
  sukuSejenisDesc: "Dua sebutan dikatakan serupa jika mempunyai pemboleh ubah",
  sukuSejenisDesc2: "dan kuasa",
  sukuSejenisDesc3: "yang sama. Hanya pekalinya boleh berbeza.",
  sejenis: "sebutan serupa ✓",
  tidakSejenis: "sebutan tidak serupa ✗",
  tidakSejenisNote: "(kuasa y berbeza)",
  tips: "Petua:",
  tipsDesc: "Sebutan serupa seperti sebuah “keluarga” — namanya (pekali) boleh berbeza, tetapi “keturunan” pemboleh ubahnya mesti sama!",
  contohTitle: "Contoh Soalan dan Penyelesaian",
  easy: "MUDAH",
  medium: "SEDERHANA",
  hard: "SUKAR",
  example: "Contoh",
  solution: "PENYELESAIAN:",
  step: "Langkah",
  ex1Q: "Bagi ungkapan algebra",
  ex1Q2: ", tentukan pekali bagi",
  ex1Q3: ", pekali bagi",
  ex1Q4: ", pemalar dan bilangan sebutannya!",
  ex1S1: "Kenal pasti setiap sebutan →",
  ex1S1b: "dan",
  ex1S2: "Tentukan setiap unsur:",
  ex1Koef: "Pekali bagi",
  ex1Kons: "Pemalar",
  ex1Jml: "Bilangan sebutan",
  ex1JmlVal: "3 (trinomial)",
  ex2Q: "Daripada ungkapan algebra",
  ex2Q2: ", kumpulkan sebutan-sebutan serupa!",
  ex2S1: "Senaraikan semua sebutan:",
  ex2S2: "Cari pasangan yang mempunyai pemboleh ubah dan kuasa yang sama:",
  ex2Dan: "dan",
  ex2Sejenis: "sebutan serupa",
  ex2SamaX2: "(kedua-duanya",
  ex2TidakSejenis: "sebutan tidak serupa",
  ex3Q: "Sebuah kedai menjual pensel dengan harga $",
  ex3Q2: "sebatang dan buku dengan harga $",
  ex3Q3: "sebuah. Alex membeli 5 batang pensel dan 3 buah buku, manakala Sam membeli 2 batang pensel dan 7 buah buku. Nyatakan jumlah perbelanjaan Alex dan Sam dalam bentuk algebra. Kenal pasti pekali, pemboleh ubah dan pemalarnya.",
  ex3S1: "Bina ungkapan algebra bagi setiap orang:",
  ex3Alex: "Perbelanjaan Alex",
  ex3Sam: "Perbelanjaan Sam",
  ex3S2: "Jumlah perbelanjaan mereka:",
  ex3S3: "Kenal pasti unsur dalam",
  ex3Variabel: "Pemboleh ubah:",
  ex3KoefP: "Pekali bagi",
  ex3KoefQ: "Pekali bagi",
  ex3Kons: "Pemalar:",
  ex3KonsVal: "tiada",
  ex3Jenis: "Jenis:",
  ex3JenisVal: "dua sebutan (binomial)",
};

const zhCN: T = {
  title: "代数式的概念与组成要素",
  subtitle: "七年级 · 代数 · 数学动画教材",
  back: "返回代数",
  introTitle: "为什么数学中要使用字母？",
  introPara1: "想象你有3个袋子，每个袋子里装着同样多的钱，但你还不知道具体金额。该怎样表示呢？这时就要用到",
  introPara1b: "了！",
  introPara1strong: "代数",
  introBox: "例如，设每个袋子里的金额为$",
  introBoxMid: "。那么3个袋子里的总金额是$",
  introBoxEnd: "。表达式$",
  introBoxEnd2: "就叫作",
  introBoxEnd3: "代数式",
  introPara2a: "“代数”一词源自一位穆斯林学者",
  introPara2b: "（公元780—850年）的著作。他写了一本名为",
  introPara2c: "的书，这本书奠定了现代代数学的基础。",
  konsepTitle: "重点总结：代数式的组成要素",
  konsepPara: "代数式由几个重要要素组成。让我们逐一认识它们！",
  konsepBoxTitle: "代数式的组成要素：",
  variabel: "变量：",
  variabelDesc: "表示未知数的字母符号。例如：",
  koefisien: "系数：",
  koefisienDesc: "与变量相乘的数。在",
  koefisienDesc2: "中，系数是",
  konstanta: "常数：",
  konstantaDesc: "不含变量的固定数。在",
  konstantaDesc2: "中，常数是",
  suku: "项：",
  sukuDesc: "代数式中由加号或减号分隔的部分。",
  jenisSuku: "项的类型：",
  sukuSatu: "单项式：",
  sukuDua: "二项式：",
  sukuTiga: "三项式：",
  sukuBanyak: "多项式：",
  sukuBanyakDesc: "含有三项以上的代数式。",
  sukuSejenis: "同类项：",
  sukuSejenisDesc: "如果两个项含有相同的变量",
  sukuSejenisDesc2: "和相同的指数",
  sukuSejenisDesc3: "，它们就称为同类项。只有系数可以不同。",
  sejenis: "同类项 ✓",
  tidakSejenis: "非同类项 ✗",
  tidakSejenisNote: "（y的指数不同）",
  tips: "提示：",
  tipsDesc: "同类项就像一个“家族”——名字（系数）可以不同，但变量的“家族特征”必须完全相同！",
  contohTitle: "例题与解答",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  example: "例题",
  solution: "解答：",
  step: "步骤",
  ex1Q: "在代数式",
  ex1Q2: "中，求",
  ex1Q3: "的系数、",
  ex1Q4: "的系数、常数项以及项数！",
  ex1S1: "识别各项 →",
  ex1S1b: "和",
  ex1S2: "找出各个要素：",
  ex1Koef: "的系数",
  ex1Kons: "常数项",
  ex1Jml: "项数",
  ex1JmlVal: "3（三项式）",
  ex2Q: "将代数式",
  ex2Q2: "中的同类项分组！",
  ex2S1: "列出所有项：",
  ex2S2: "找出变量和指数都相同的项：",
  ex2Dan: "和",
  ex2Sejenis: "是同类项",
  ex2SamaX2: "（它们都是",
  ex2TidakSejenis: "不是同类项",
  ex3Q: "一家商店以每支$",
  ex3Q2: "的价格出售铅笔，以每本$",
  ex3Q3: "的价格出售书本。Alex买了5支铅笔和3本书，Sam买了2支铅笔和7本书。用代数式表示Alex和Sam的总花费，并指出其中的系数、变量和常数项。",
  ex3S1: "分别列出每个人的代数式：",
  ex3Alex: "Alex的花费",
  ex3Sam: "Sam的花费",
  ex3S2: "两人的总花费：",
  ex3S3: "指出",
  ex3Variabel: "变量：",
  ex3KoefP: "的系数",
  ex3KoefQ: "的系数",
  ex3Kons: "常数项：",
  ex3KonsVal: "无",
  ex3Jenis: "类型：",
  ex3JenisVal: "二项式",
};

const ru: T = {
  title: "ПОНЯТИЕ И ЭЛЕМЕНТЫ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
  subtitle: "7 класс · Алгебра · Учебник по математике с анимацией",
  back: "Назад к алгебре",
  introTitle: "Зачем в математике используют буквы?",
  introPara1: "Представьте, что у вас есть 3 сумки, в каждой лежит одинаковая сумма денег, но вы не знаете её размер. Как это записать? Здесь на помощь приходит",
  introPara1b: "!",
  introPara1strong: "алгебра",
  introBox: "Например, обозначим сумму в каждой сумке буквой $",
  introBoxMid: ". Тогда общая сумма в 3 сумках равна $",
  introBoxEnd: ". Выражение $",
  introBoxEnd2: "называется",
  introBoxEnd3: "алгебраическим выражением",
  introPara2a: "Слово «алгебра» связано с трудом мусульманского учёного по имени",
  introPara2b: "(780–850 гг.). Он написал книгу под названием",
  introPara2c: "которая стала основой современной алгебры.",
  konsepTitle: "Краткий обзор: элементы алгебраического выражения",
  konsepPara: "Алгебраическое выражение состоит из нескольких важных элементов. Давайте познакомимся с ними по очереди!",
  konsepBoxTitle: "Элементы алгебраического выражения:",
  variabel: "Переменная:",
  variabelDesc: "Буквенный символ, обозначающий неизвестное число. Например:",
  koefisien: "Коэффициент:",
  koefisienDesc: "Число, на которое умножают переменную. В выражении",
  koefisienDesc2: "коэффициент равен",
  konstanta: "Постоянная:",
  konstantaDesc: "Фиксированное число без переменной. В выражении",
  konstantaDesc2: "постоянная равна",
  suku: "Член:",
  sukuDesc: "Часть алгебраического выражения, отделённая знаком + или −.",
  jenisSuku: "Виды выражений по числу членов:",
  sukuSatu: "Одночлен:",
  sukuDua: "Двухчлен (бином):",
  sukuTiga: "Трёхчлен (трёхчленное выражение):",
  sukuBanyak: "Многочлен:",
  sukuBanyakDesc: "алгебраическое выражение, содержащее более трёх членов.",
  sukuSejenis: "Подобные члены:",
  sukuSejenisDesc: "Два члена называются подобными, если у них совпадают переменные",
  sukuSejenisDesc2: "и показатели степени",
  sukuSejenisDesc3: ". Различаться могут только коэффициенты.",
  sejenis: "подобные члены ✓",
  tidakSejenis: "неподобные члены ✗",
  tidakSejenisNote: "(показатели y различаются)",
  tips: "Совет:",
  tipsDesc: "Подобные члены похожи на «семью»: названия (коэффициенты) могут различаться, но «род» переменных должен полностью совпадать!",
  contohTitle: "Примеры и решения",
  easy: "ЛЁГКИЙ",
  medium: "СРЕДНИЙ",
  hard: "СЛОЖНЫЙ",
  example: "Пример",
  solution: "РЕШЕНИЕ:",
  step: "Шаг",
  ex1Q: "В алгебраическом выражении",
  ex1Q2: "найдите коэффициент при",
  ex1Q3: ", коэффициент при",
  ex1Q4: ", постоянную и число членов!",
  ex1S1: "Определим каждый член →",
  ex1S1b: "и",
  ex1S2: "Найдём каждый элемент:",
  ex1Koef: "Коэффициент при",
  ex1Kons: "Постоянная",
  ex1Jml: "Число членов",
  ex1JmlVal: "3 (трёхчленное выражение)",
  ex2Q: "Сгруппируйте подобные члены в выражении",
  ex2Q2: "!",
  ex2S1: "Перечислим все члены:",
  ex2S2: "Найдём пары с одинаковыми переменными и показателями степени:",
  ex2Dan: "и",
  ex2Sejenis: "подобные члены",
  ex2SamaX2: "(оба содержат",
  ex2TidakSejenis: "неподобные члены",
  ex3Q: "Магазин продаёт карандаши по $",
  ex3Q2: "за штуку, а книги по $",
  ex3Q3: "за книгу. Алекс покупает 5 карандашей и 3 книги, а Сэм — 2 карандаша и 7 книг. Запишите общие расходы Алекса и Сэма в виде алгебраического выражения. Укажите коэффициенты, переменные и постоянные.",
  ex3S1: "Составим выражение для каждого:",
  ex3Alex: "Расходы Алекса",
  ex3Sam: "Расходы Сэма",
  ex3S2: "Общие расходы:",
  ex3S3: "Определим элементы выражения",
  ex3Variabel: "Переменные:",
  ex3KoefP: "Коэффициент при",
  ex3KoefQ: "Коэффициент при",
  ex3Kons: "Постоянная:",
  ex3KonsVal: "нет",
  ex3Jenis: "Вид:",
  ex3JenisVal: "двухчленное выражение (бином)",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const PengertianUnsurPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [expandedSections, setExpandedSections] = useState<string[]>(["intro", "konsep", "contoh"]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.title}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t.subtitle}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* Intro */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button onClick={() => toggleSection("intro")} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
              <div className="flex items-center gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <span className="font-body font-semibold text-white">{t.introTitle}</span>
              </div>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.introPara1} <strong className="text-primary">{t.introPara1strong}</strong> {t.introPara1b}
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200 leading-relaxed">
                    {t.introBox} <InlineMath math="x" /> {t.introBoxMid} <InlineMath math="x + x + x = 3x" /> {t.introBoxEnd} <InlineMath math="3x" /> {t.introBoxEnd2} <strong>{t.introBoxEnd3}</strong>.
                  </p>
                </div>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.introPara2a} <strong className="text-primary">Al-Khawarizmi</strong> {t.introPara2b} <em>al-jabr wal-muqabalah</em> {t.introPara2c}
                </p>
              </div>
            )}
          </div>

          {/* Konsep */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button onClick={() => toggleSection("konsep")} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-green-400" />
                <span className="font-body font-semibold text-white">{t.konsepTitle}</span>
              </div>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">{t.konsepPara}</p>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-green-300">{t.konsepBoxTitle}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p><strong className="text-green-300">{t.variabel}</strong> {t.variabelDesc} <InlineMath math="x, y, a, b" /></p>
                    <p><strong className="text-green-300">{t.koefisien}</strong> {t.koefisienDesc} <InlineMath math="5x" />{t.koefisienDesc2} <InlineMath math="5" />.</p>
                    <p><strong className="text-green-300">{t.konstanta}</strong> {t.konstantaDesc} <InlineMath math="-7x^2y + 3" />{t.konstantaDesc2} <InlineMath math="3" />.</p>
                    <p><strong className="text-green-300">{t.suku}</strong> {t.sukuDesc}</p>
                  </div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-2">{t.jenisSuku}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p><strong>{t.sukuSatu}</strong> <InlineMath math="4a,\ 6ab^2,\ -5a^2bc^3" /></p>
                    <p><strong>{t.sukuDua}</strong> <InlineMath math="2p + 15,\ 7p^2 - 10p" /></p>
                    <p><strong>{t.sukuTiga}</strong> <InlineMath math="8x - 4y + 9,\ 6x^2 + 3xy - 5y^2" /></p>
                    <p><strong>{t.sukuBanyak}</strong> {t.sukuBanyakDesc}</p>
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-blue-300 mb-2">{t.sukuSejenis}</p>
                  <p className="font-body text-sm text-white/80">
                    {t.sukuSejenisDesc} <strong>{t.sukuSejenisDesc2}</strong> {t.sukuSejenisDesc3}
                  </p>
                  <div className="bg-slate-900/50 rounded p-3 mt-2">
                    <p className="font-body text-sm text-white/70"><InlineMath math="12x^2" /> {t.ex2Dan} <InlineMath math="-4x^2" /> → <strong className="text-green-400">{t.sejenis}</strong></p>
                    <p className="font-body text-sm text-white/70 mt-1"><InlineMath math="-9xy" /> {t.ex2Dan} <InlineMath math="7xy^2" /> → <strong className="text-red-400">{t.tidakSejenis}</strong> {t.tidakSejenisNote}</p>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{t.tips}</strong> {t.tipsDesc}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Contoh Soal */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <button onClick={() => toggleSection("contoh")} className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer">
              <div className="flex items-center gap-3">
                <Calculator className="w-5 h-5 text-blue-400" />
                <span className="font-body font-semibold text-white">{t.contohTitle}</span>
              </div>
              <ChevronUp className="w-5 h-5 text-primary" />
            </button>
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* Contoh 1 - Mudah/Easy/基本 */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>
                    <span className="font-body font-semibold text-white">{t.example} 1</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.ex1Q} <InlineMath math="5x^2 - 3x + 7" />{t.ex1Q2} <InlineMath math="x^2" />{t.ex1Q3} <InlineMath math="x" />{t.ex1Q4}
                    </p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.solution}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.step} 1:</strong> {t.ex1S1} <InlineMath math="5x^2" />, <InlineMath math="-3x" />, {t.ex1S1b} <InlineMath math="7" />.</p>
                      <p><strong>{t.step} 2:</strong> {t.ex1S2}</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p>{t.ex1Koef} <InlineMath math="x^2" /> = <strong className="text-primary">5</strong></p>
                        <p>{t.ex1Koef} <InlineMath math="x" /> = <strong className="text-primary">-3</strong></p>
                        <p>{t.ex1Kons} = <strong className="text-primary">7</strong></p>
                        <p>{t.ex1Jml} = <strong className="text-primary">{t.ex1JmlVal}</strong></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contoh 2 - Sedang/Medium/標準 */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.medium}</span>
                    <span className="font-body font-semibold text-white">{t.example} 2</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.ex2Q} <InlineMath math="12x^2 - 9xy - 8y + 7xy^2 - 4x^2 + 5xy" />{t.ex2Q2}
                    </p>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.step} 1:</strong> {t.ex2S1} <InlineMath math="12x^2,\ -9xy,\ -8y,\ 7xy^2,\ -4x^2,\ 5xy" /></p>
                      <p><strong>{t.step} 2:</strong> {t.ex2S2}</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-2">
                        <p><InlineMath math="12x^2" /> {t.ex2Dan} <InlineMath math="-4x^2" /> → <strong className="text-green-400">{t.ex2Sejenis}</strong> {t.ex2SamaX2} <InlineMath math="x^2" />)</p>
                        <p><InlineMath math="-9xy" /> {t.ex2Dan} <InlineMath math="5xy" /> → <strong className="text-green-400">{t.ex2Sejenis}</strong> {t.ex2SamaX2} <InlineMath math="xy" />)</p>
                        <p><InlineMath math="-8y" /> {t.ex2Dan} <InlineMath math="7xy^2" /> → <strong className="text-red-400">{t.ex2TidakSejenis}</strong></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contoh 3 - Sulit/Hard/発展 — Alex & Sam, Rupiah→$ in EN/JA */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.hard}</span>
                    <span className="font-body font-semibold text-white">{t.example} 3</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.ex3Q}<InlineMath math="p" />{t.ex3Q2}<InlineMath math="q" />{t.ex3Q3}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.solution}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.step} 1:</strong> {t.ex3S1}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p>{t.ex3Alex} = <InlineMath math="5p + 3q" /></p>
                        <p>{t.ex3Sam} = <InlineMath math="2p + 7q" /></p>
                      </div>
                      <p><strong>{t.step} 2:</strong> {t.ex3S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="(5p + 3q) + (2p + 7q) = 7p + 10q" />
                      </div>
                      <p><strong>{t.step} 3:</strong> {t.ex3S3} <InlineMath math="7p + 10q" />:</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p>{t.ex3Variabel} <InlineMath math="p" /> {t.ex2Dan} <InlineMath math="q" /></p>
                        <p>{t.ex3KoefP} <InlineMath math="p" /> = <strong className="text-primary">7</strong></p>
                        <p>{t.ex3KoefQ} <InlineMath math="q" /> = <strong className="text-primary">10</strong></p>
                        <p>{t.ex3Kons} <strong className="text-primary">{t.ex3KonsVal}</strong></p>
                        <p>{t.ex3Jenis} <strong className="text-primary">{t.ex3JenisVal}</strong></p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/aljabar"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PengertianUnsurPage;
