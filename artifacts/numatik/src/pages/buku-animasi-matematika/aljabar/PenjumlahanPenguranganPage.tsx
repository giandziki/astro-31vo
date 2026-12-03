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
    title: "PENJUMLAHAN DAN PENGURANGAN BENTUK ALJABAR",
    subtitle: "Kelas 7 · Aljabar · Materi Matematika",
    back: "Kembali ke Aljabar",

    introTitle: "Aturan Dasar: Hanya Suku Sejenis yang Bisa Digabung",
    introPara: "Menjumlahkan atau mengurangkan bentuk aljabar itu seperti menghitung buah. Kamu bisa menjumlahkan apel dengan apel, tapi tidak bisa langsung menjumlahkan apel dengan jeruk!",
    introBox: "Prinsip utama:",
    introBoxDesc: "Operasi penjumlahan dan pengurangan hanya bisa dilakukan pada",
    introBoxStrong: "suku-suku yang sejenis",
    introBoxEnd: "— yaitu suku dengan variabel dan pangkat yang sama.",

    konsepTitle: "Ringkasan Intisari: Cara Menyederhanakan",
    konsepPara: "Untuk menyederhanakan bentuk aljabar melalui penjumlahan/pengurangan, ikuti dua langkah berikut:",
    langkah: "Langkah-Langkah:",
    l1: "Kelompokkan suku-suku yang sejenis.",
    l2: "Gunakan sifat distributif untuk menggabungkan koefisiennya.",
    sifatTitle: "Sifat Distributif yang Dipakai:",
    contohCepat: "Contoh Cepat:",
    ingat: "Ingat!",
    ingatDesc: "Koefisien 1 tidak perlu ditulis. Jadi",
    ingatDesc2: "cukup ditulis",

    contohTitle: "Contoh Soal dan Pembahasan",
    easy: "MUDAH",
    medium: "SEDANG",
    hard: "SULIT",
    example: "Contoh",
    solution: "PEMBAHASAN:",
    step: "Langkah",
    result: "Hasil:",

    ex1Q: "Sederhanakan:",
    ex1S1: "Kelompokkan suku sejenis:",
    ex1S2: "Hitung masing-masing kelompok:",

    ex2Q: "Tentukan hasil dari",
    ex2S1: "Buka kurung (tanda + tidak mengubah tanda suku):",
    ex2S2: "Kelompokkan suku sejenis:",
    ex2S3: "Sederhanakan:",

    ex3Q: "Hitung dan sederhanakan ungkapan berikut:",
    ex3S1a: "Diketahui ",
    ex3S1b: "dan",
    ex3S1c: ", maka",
    ex3S2: "Jabarkan dengan sifat distributif:",
    ex3S3: "Kelompokkan dan sederhanakan:",
    ex3Final: "Hasil akhir:",
};

type T = typeof id;

const en: T = {
    title: "ADDITION AND SUBTRACTION OF ALGEBRAIC EXPRESSIONS",
    subtitle: "Grade 7 · Algebra · Math Animation Book",
    back: "Back to Algebra",

    introTitle: "The Main Rule: Only Like Terms Can Be Combined",
    introPara: "Adding or subtracting algebraic expressions is like counting fruit. You can add apples to apples, but you can't directly add apples to oranges!",
    introBox: "Main principle:",
    introBoxDesc: "Addition and subtraction can only be performed on",
    introBoxStrong: "like terms",
    introBoxEnd: "— terms with the same variable and the same exponent.",

    konsepTitle: "Key Summary: How to Simplify",
    konsepPara: "To simplify algebraic expressions through addition/subtraction, follow these two steps:",
    langkah: "Steps:",
    l1: "Group the like terms together.",
    l2: "Use the distributive property to combine the coefficients.",
    sifatTitle: "Distributive Property Used:",
    contohCepat: "Quick Example:",
    ingat: "Remember!",
    ingatDesc: "A coefficient of 1 doesn't need to be written. So",
    ingatDesc2: "is simply written as",

    contohTitle: "Examples and Solutions",
    easy: "EASY",
    medium: "MEDIUM",
    hard: "HARD",
    example: "Example",
    solution: "SOLUTION:",
    step: "Step",
    result: "Result:",

    ex1Q: "Simplify:",
    ex1S1: "Group like terms:",
    ex1S2: "Calculate each group:",

    ex2Q: "Find the result of",
    ex2S1: "Expand the brackets (a + sign does not change the sign of terms):",
    ex2S2: "Group like terms:",
    ex2S3: "Simplify:",

    ex3Q: "Evaluate and simplify the following expression:",
    ex3S1a: "Let ",
    ex3S1b: "and",
    ex3S1c: ", so",
    ex3S2: "Expand using the distributive property:",
    ex3S3: "Group and simplify:",
    ex3Final: "Final result:",
};

const ja: T = {
    title: "代数式の加法と減法",
    subtitle: "中学1年 · 代数 · 数学アニメーションブック",
    back: "代数に戻る",

    introTitle: "基本ルール：同類項だけをまとめることができる",
    introPara: "代数式の加法・減法は、果物を数えるようなものです。リンゴはリンゴと足せますが、リンゴとオレンジを直接足すことはできません！",
    introBox: "基本原則：",
    introBoxDesc: "加法と減法は",
    introBoxStrong: "同類項",
    introBoxEnd: "— つまり同じ変数と指数を持つ項にのみ適用できます。",

    konsepTitle: "要点まとめ：簡略化の方法",
    konsepPara: "代数式を加法・減法で簡略化するには、次の2つのステップに従ってください：",
    langkah: "手順：",
    l1: "同類項をグループ分けする。",
    l2: "分配法則を使って係数をまとめる。",
    sifatTitle: "使用する分配法則：",
    contohCepat: "クイック例：",
    ingat: "注意！",
    ingatDesc: "係数が1の場合は書く必要はありません。つまり",
    ingatDesc2: "は単に",

    contohTitle: "例題と解説",
    easy: "基本",
    medium: "標準",
    hard: "発展",
    example: "例題",
    solution: "解説：",
    step: "ステップ",
    result: "結果：",

    ex1Q: "簡略化しなさい：",
    ex1S1: "同類項をグループ分けする：",
    ex1S2: "各グループを計算する：",

    ex2Q: "次の結果を求めなさい",
    ex2S1: "括弧を展開する（+記号は各項の符号を変えない）：",
    ex2S2: "同類項をグループ分けする：",
    ex2S3: "簡略化する：",

    ex3Q: "次の式を計算して簡略化しなさい：",
    ex3S1a: "ここで",
    ex3S1b: "、",
    ex3S1c: "なので、差は",
    ex3S2: "分配法則を使って展開する：",
    ex3S3: "グループ分けして簡略化する：",
    ex3Final: "最終結果：",
};

const msMY: T = {
  title: "PENAMBAHAN DAN PENOLAKAN UNGKAPAN ALGEBRA",
  subtitle: "Tingkatan 1 · Algebra · Buku Animasi Matematik",
  back: "Kembali ke Algebra",
  introTitle: "Peraturan Utama: Hanya Sebutan Serupa Boleh Digabungkan",
  introPara: "Penambahan atau penolakan ungkapan algebra seperti mengira buah-buahan. Anda boleh menambah epal dengan epal, tetapi tidak boleh terus menambah epal dengan oren!",
  introBox: "Prinsip utama:",
  introBoxDesc: "Operasi penambahan dan penolakan hanya boleh dilakukan pada",
  introBoxStrong: "sebutan-sebutan serupa",
  introBoxEnd: "— iaitu sebutan yang mempunyai pemboleh ubah dan kuasa yang sama.",
  konsepTitle: "Ringkasan Utama: Cara Memudahkan",
  konsepPara: "Untuk memudahkan ungkapan algebra melalui penambahan atau penolakan, ikuti dua langkah berikut:",
  langkah: "Langkah-langkah:",
  l1: "Kumpulkan sebutan-sebutan serupa.",
  l2: "Gunakan hukum taburan untuk menggabungkan pekalinya.",
  sifatTitle: "Hukum Taburan yang Digunakan:",
  contohCepat: "Contoh Ringkas:",
  ingat: "Ingat!",
  ingatDesc: "Pekali 1 tidak perlu ditulis. Jadi",
  ingatDesc2: "boleh ditulis sebagai",
  contohTitle: "Contoh Soalan dan Penyelesaian",
  easy: "MUDAH",
  medium: "SEDERHANA",
  hard: "SUKAR",
  example: "Contoh",
  solution: "PENYELESAIAN:",
  step: "Langkah",
  result: "Hasil:",
  ex1Q: "Mudahkan:",
  ex1S1: "Kumpulkan sebutan serupa:",
  ex1S2: "Hitung setiap kumpulan:",
  ex2Q: "Tentukan hasil bagi",
  ex2S1: "Kembangkan kurungan (tanda + tidak mengubah tanda sebutan):",
  ex2S2: "Kumpulkan sebutan serupa:",
  ex2S3: "Permudahkan:",
  ex3Q: "Hitung dan mudahkan ungkapan berikut:",
  ex3S1a: "Diberi ",
  ex3S1b: "dan",
  ex3S1c: ", maka",
  ex3S2: "Kembangkan menggunakan hukum taburan:",
  ex3S3: "Kumpulkan sebutan dan mudahkan:",
  ex3Final: "Hasil akhir:",
};

const zhCN: T = {
  title: "代数式的加法与减法",
  subtitle: "七年级 · 代数 · 数学动画教材",
  back: "返回代数",
  introTitle: "基本规则：只有同类项才能合并",
  introPara: "代数式的加减就像数水果。苹果可以和苹果相加，但不能直接把苹果和橙子相加！",
  introBox: "基本原则：",
  introBoxDesc: "加法和减法只能对",
  introBoxStrong: "同类项",
  introBoxEnd: "进行，也就是变量和指数都相同的项。",
  konsepTitle: "重点总结：化简方法",
  konsepPara: "通过加法或减法化简代数式时，请按以下两步进行：",
  langkah: "步骤：",
  l1: "合并同类项。",
  l2: "利用分配律合并系数。",
  sifatTitle: "所用的分配律：",
  contohCepat: "快速示例：",
  ingat: "请记住！",
  ingatDesc: "系数为1时可以省略。因此",
  ingatDesc2: "可以简写为",
  contohTitle: "例题与解答",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  example: "例题",
  solution: "解答：",
  step: "步骤",
  result: "结果：",
  ex1Q: "化简：",
  ex1S1: "合并同类项：",
  ex1S2: "分别计算各组：",
  ex2Q: "求",
  ex2S1: "去括号（加号不会改变各项的符号）：",
  ex2S2: "合并同类项：",
  ex2S3: "化简：",
  ex3Q: "计算并化简下列式子：",
  ex3S1a: "已知",
  ex3S1b: "且",
  ex3S1c: "，因此差为",
  ex3S2: "利用分配律展开：",
  ex3S3: "合并同类项并化简：",
  ex3Final: "最终结果：",
};

const ru: T = {
  title: "СЛОЖЕНИЕ И ВЫЧИТАНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
  subtitle: "7 класс · Алгебра · Учебник по математике с анимацией",
  back: "Назад к алгебре",
  introTitle: "Основное правило: объединять можно только подобные члены",
  introPara: "Сложение и вычитание алгебраических выражений похоже на подсчёт фруктов. Яблоки можно складывать с яблоками, но нельзя напрямую складывать яблоки с апельсинами!",
  introBox: "Главный принцип:",
  introBoxDesc: "Сложение и вычитание можно выполнять только с",
  introBoxStrong: "подобными членами",
  introBoxEnd: "— членами с одинаковыми переменными и показателями степени.",
  konsepTitle: "Краткий обзор: как упростить выражение",
  konsepPara: "Чтобы упростить алгебраическое выражение сложением или вычитанием, выполните два шага:",
  langkah: "Шаги:",
  l1: "Сгруппируйте подобные члены.",
  l2: "Примените распределительное свойство, чтобы объединить коэффициенты.",
  sifatTitle: "Используемое распределительное свойство:",
  contohCepat: "Краткий пример:",
  ingat: "Помните!",
  ingatDesc: "Коэффициент 1 можно не записывать. Поэтому",
  ingatDesc2: "можно записать просто как",
  contohTitle: "Примеры и решения",
  easy: "ЛЁГКИЙ",
  medium: "СРЕДНИЙ",
  hard: "СЛОЖНЫЙ",
  example: "Пример",
  solution: "РЕШЕНИЕ:",
  step: "Шаг",
  result: "Ответ:",
  ex1Q: "Упростите:",
  ex1S1: "Сгруппируйте подобные члены:",
  ex1S2: "Вычислите каждую группу:",
  ex2Q: "Найдите значение выражения",
  ex2S1: "Раскройте скобки (знак + не меняет знаки членов):",
  ex2S2: "Сгруппируйте подобные члены:",
  ex2S3: "Упростите:",
  ex3Q: "Вычислите и упростите выражение:",
  ex3S1a: "Пусть ",
  ex3S1b: "и",
  ex3S1c: ", тогда разность равна",
  ex3S2: "Раскройте скобки, используя распределительное свойство:",
  ex3S3: "Сгруппируйте подобные члены и упростите:",
  ex3Final: "Итоговый результат:",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const PenjumlahanPenguranganPage = () => {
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
                <p className="font-body text-sm text-white/80 leading-relaxed">{t.introPara}</p>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200">
                    <strong>{t.introBox}</strong> {t.introBoxDesc} <strong>{t.introBoxStrong}</strong> {t.introBoxEnd}
                  </p>
                </div>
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

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-2">
                  <p className="font-body text-sm font-semibold text-green-300">{t.langkah}</p>
                  <p className="font-body text-sm text-white/80"><strong>1.</strong> {t.l1}</p>
                  <p className="font-body text-sm text-white/80"><strong>2.</strong> {t.l2}</p>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-2">{t.sifatTitle}</p>
                  <div className="bg-slate-900/50 rounded p-3 space-y-2">
                    <BlockMath math="ab + ac = a(b + c)" />
                    <BlockMath math="ab - ac = a(b - c)" />
                  </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-blue-300 mb-2">{t.contohCepat}</p>
                  <div className="bg-slate-900/50 rounded p-3">
                    <BlockMath math="9p + 8q - 2q + 5p = (9+5)p + (8-2)q = 14p + 6q" />
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{t.ingat}</strong> {t.ingatDesc} <InlineMath math="1 \cdot x" /> {t.ingatDesc2} <InlineMath math="x" />.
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

                {/* Mudah */}
                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>
                    <span className="font-body font-semibold text-white">{t.example} 1</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.ex1Q} <InlineMath math="7a^3 - 8a^2 - 16a^3 + 11a^2 + 9" /></p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.solution}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.step} 1:</strong> {t.ex1S1}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="(7a^3 - 16a^3) + (-8a^2 + 11a^2) + 9" />
                      </div>
                      <p><strong>{t.step} 2:</strong> {t.ex1S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="= -9a^3 + 3a^2 + 9" />
                      </div>
                      <p className="text-primary font-semibold">{t.result} <InlineMath math="-9a^3 + 3a^2 + 9" /></p>
                    </div>
                  </div>
                </div>

                {/* Sedang */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.medium}</span>
                    <span className="font-body font-semibold text-white">{t.example} 2</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">{t.ex2Q} <InlineMath math="(12x^2 - 9x + 6) + (-7x^2 + 8x - 14)" />!</p>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.solution}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{t.step} 1:</strong> {t.ex2S1}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="12x^2 - 9x + 6 - 7x^2 + 8x - 14" />
                      </div>
                      <p><strong>{t.step} 2:</strong> {t.ex2S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="(12x^2 - 7x^2) + (-9x + 8x) + (6 - 14)" />
                      </div>
                      <p><strong>{t.step} 3:</strong> {t.ex2S3}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="= 5x^2 - x - 8" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sulit */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.hard}</span>
                    <span className="font-body font-semibold text-white">{t.example} 3</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {t.ex3Q} <InlineMath math="-5(x - 2) - [-4(2x + 3)]" />
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.solution}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{t.step} 1:</strong> {t.ex3S1a}<InlineMath math="A = -4(2x + 3)" /> {t.ex3S1b} <InlineMath math="B = -5(x - 2)" />{t.ex3S1c} <InlineMath math="B - A" />:</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="-5(x-2) - [-4(2x+3)]" />
                      </div>
                      <p><strong>{t.step} 2:</strong> {t.ex3S2}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="= -5x + 10 - (-8x - 12)" />
                        <BlockMath math="= -5x + 10 + 8x + 12" />
                      </div>
                      <p><strong>{t.step} 3:</strong> {t.ex3S3}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="= (-5x + 8x) + (10 + 12) = 3x + 22" />
                      </div>
                      <p className="text-primary font-semibold">{t.ex3Final} <InlineMath math="3x + 22" /></p>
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

export default PenjumlahanPenguranganPage;
