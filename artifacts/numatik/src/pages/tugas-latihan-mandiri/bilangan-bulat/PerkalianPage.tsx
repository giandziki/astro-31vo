import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';
import { normalizeLanguage, pickLang } from "@/lib/pickLang";
import type { Language } from "@/contexts/LanguageContext";

interface SubItem {
  label: string;
  math: string;
}

interface Question {
  number: number;
  content: string;
  subItems?: SubItem[];
  type: string;
}

export const QUESTIONS_BY_LANG: Record<Language, Question[]> = {
  id: [
    {
      number: 1,
      content: `Hitunglah perkalian bilangan berikut!`,
      subItems: [
        { label: "a.", math: "7 \\times (-9)" },
        { label: "b.", math: "-6 \\times (-11)" },
        { label: "c.", math: "-4 \\times 0 \\times (-25)" },
      ],
      type: "essay",
    },
    {
      number: 2,
      content: `Tentukan angka pengganti huruf-huruf berikut sehingga menjadi persamaan matematika yang benar!`,
      subItems: [
        { label: "a.", math: "p \\times (-7) = -63" },
        { label: "b.", math: "q \\times (-12) = 96" },
        { label: "c.", math: "20 \\times (-4) \\times r = 160" },
        { label: "d.", math: "-6 \\times 15 \\times s = 270" },
      ],
      type: "essay",
    },
    {
      number: 3,
      content: `Hitunglah hasil dari operasi bilangan campuran berikut!`,
      subItems: [
        { label: "a.", math: "-7 \\times (-25 + 14)" },
        { label: "b.", math: "[-15 - (-40)] \\times (-12)" },
        { label: "c.", math: "[18 \\times (-6)] + [-22 \\times (-5)]" },
      ],
      type: "essay",
    },
    {
      number: 4,
      content: `Suhu di dalam sebuah lemari pendingin daging adalah -6°C. Ketika terjadi pemadaman listrik, suhu di dalam lemari pendingin tersebut naik sebesar 2°C setiap 5 menit. Tentukan suhu akhir di dalam lemari pendingin tersebut jika listrik mati selama 30 menit!`,
      type: "essay",
    },
    {
      number: 5,
      content: `Dalam sebuah tes kemampuan akademik yang terdiri dari 40 soal, peserta akan mendapat nilai 4 untuk setiap jawaban yang benar, nilai -2 untuk setiap jawaban yang salah, dan nilai -1 untuk soal yang dibiarkan kosong (tidak dijawab). Jika seorang peserta berhasil menjawab 31 soal dengan benar dan ada 3 soal yang tidak dijawab, berapakah total nilai akhir yang diperoleh peserta tersebut?`,
      type: "essay",
    },
  ],
  en: [
    {
      number: 1,
      content: `Calculate the following multiplications!`,
      subItems: [
        { label: "a.", math: "7 \\times (-9)" },
        { label: "b.", math: "-6 \\times (-11)" },
        { label: "c.", math: "-4 \\times 0 \\times (-25)" },
      ],
      type: "essay",
    },
    {
      number: 2,
      content: `Find the numbers to replace the letters below to make the mathematical equations correct!`,
      subItems: [
        { label: "a.", math: "p \\times (-7) = -63" },
        { label: "b.", math: "q \\times (-12) = 96" },
        { label: "c.", math: "20 \\times (-4) \\times r = 160" },
        { label: "d.", math: "-6 \\times 15 \\times s = 270" },
      ],
      type: "essay",
    },
    {
      number: 3,
      content: `Calculate the result of the following mixed operations!`,
      subItems: [
        { label: "a.", math: "-7 \\times (-25 + 14)" },
        { label: "b.", math: "[-15 - (-40)] \\times (-12)" },
        { label: "c.", math: "[18 \\times (-6)] + [-22 \\times (-5)]" },
      ],
      type: "essay",
    },
    {
      number: 4,
      content: `The temperature inside a meat refrigerator is −6°C. During a power outage, the temperature inside the refrigerator rises by 2°C every 5 minutes. Find the final temperature inside the refrigerator if the power is out for 30 minutes!`,
      type: "essay",
    },
    {
      number: 5,
      content: `In an academic ability test consisting of 40 problems, a participant gets 4 points for each correct answer, −2 points for each wrong answer, and −1 point for each unanswered question. If a participant answers 31 questions correctly and leaves 3 questions unanswered, what is the total final score obtained?`,
      type: "essay",
    },
  ],
  ja: [
    {
      number: 1,
      content: `次の掛け算を計算しなさい！`,
      subItems: [
        { label: "a.", math: "7 \\times (-9)" },
        { label: "b.", math: "-6 \\times (-11)" },
        { label: "c.", math: "-4 \\times 0 \\times (-25)" },
      ],
      type: "essay",
    },
    {
      number: 2,
      content: `次の数式が正しくなるよう、文字に当てはまる数を求めなさい！`,
      subItems: [
        { label: "a.", math: "p \\times (-7) = -63" },
        { label: "b.", math: "q \\times (-12) = 96" },
        { label: "c.", math: "20 \\times (-4) \\times r = 160" },
        { label: "d.", math: "-6 \\times 15 \\times s = 270" },
      ],
      type: "essay",
    },
    {
      number: 3,
      content: `次の混合演算を計算しなさい！`,
      subItems: [
        { label: "a.", math: "-7 \\times (-25 + 14)" },
        { label: "b.", math: "[-15 - (-40)] \\times (-12)" },
        { label: "c.", math: "[18 \\times (-6)] + [-22 \\times (-5)]" },
      ],
      type: "essay",
    },
    {
      number: 4,
      content: `肉の冷蔵庫の中の温度は −6℃ です。停電中、冷蔵庫内の温度は5分ごとに2℃上がります。停電が30分続いた場合の冷蔵庫内の最終温度を求めなさい！`,
      type: "essay",
    },
    {
      number: 5,
      content: `40問で構成される学力テストで、正解1問につき4点、不正解1問につき −2点、未回答1問につき −1点が与えられます。ある参加者が31問を正解し、3問を未回答にした場合、合計得点は何点ですか？`,
      type: "essay",
    },
  ],
  "ms-MY": [
    { number: 1, content: "Hitung operasi darab berikut!", subItems: [
      { label: "a.", math: "7 \\times (-9)" }, { label: "b.", math: "-6 \\times (-11)" }, { label: "c.", math: "-4 \\times 0 \\times (-25)" },
    ], type: "essay" },
    { number: 2, content: "Tentukan nombor yang menggantikan huruf berikut supaya menjadi persamaan matematik yang benar!", subItems: [
      { label: "a.", math: "p \\times (-7) = -63" }, { label: "b.", math: "q \\times (-12) = 96" }, { label: "c.", math: "20 \\times (-4) \\times r = 160" }, { label: "d.", math: "-6 \\times 15 \\times s = 270" },
    ], type: "essay" },
    { number: 3, content: "Hitung hasil operasi nombor bercampur berikut!", subItems: [
      { label: "a.", math: "-7 \\times (-25 + 14)" }, { label: "b.", math: "[-15 - (-40)] \\times (-12)" }, { label: "c.", math: "[18 \\times (-6)] + [-22 \\times (-5)]" },
    ], type: "essay" },
    { number: 4, content: "Suhu di dalam peti sejuk daging ialah -6°C. Semasa bekalan elektrik terputus, suhu di dalam peti sejuk meningkat 2°C setiap 5 minit. Tentukan suhu akhir jika bekalan elektrik terputus selama 30 minit!", type: "essay" },
    { number: 5, content: "Dalam ujian akademik yang terdiri daripada 40 soalan, peserta mendapat 4 markah bagi setiap jawapan betul, -2 bagi setiap jawapan salah, dan -1 bagi setiap soalan kosong. Jika peserta menjawab 31 soalan dengan betul dan meninggalkan 3 soalan tanpa jawapan, berapakah jumlah markahnya?", type: "essay" },
  ],
  "zh-CN": [
    { number: 1, content: "计算以下乘法！", subItems: [
      { label: "a.", math: "7 \\times (-9)" }, { label: "b.", math: "-6 \\times (-11)" }, { label: "c.", math: "-4 \\times 0 \\times (-25)" },
    ], type: "essay" },
    { number: 2, content: "找出可以替换下列字母的数，使等式成立！", subItems: [
      { label: "a.", math: "p \\times (-7) = -63" }, { label: "b.", math: "q \\times (-12) = 96" }, { label: "c.", math: "20 \\times (-4) \\times r = 160" }, { label: "d.", math: "-6 \\times 15 \\times s = 270" },
    ], type: "essay" },
    { number: 3, content: "计算以下混合运算的结果！", subItems: [
      { label: "a.", math: "-7 \\times (-25 + 14)" }, { label: "b.", math: "[-15 - (-40)] \\times (-12)" }, { label: "c.", math: "[18 \\times (-6)] + [-22 \\times (-5)]" },
    ], type: "essay" },
    { number: 4, content: "肉类冰箱内的温度是-6°C。停电时，冰箱内的温度每5分钟上升2°C。如果停电持续30分钟，求冰箱内的最终温度！", type: "essay" },
    { number: 5, content: "在一场由40道题组成的学业能力测试中，答对一题得4分，答错一题得-2分，未作答一题得-1分。如果一名考生答对31题且有3题未作答，他的最终总分是多少？", type: "essay" },
  ],
  ru: [
    { number: 1, content: "Вычислите следующие произведения!", subItems: [
      { label: "a.", math: "7 \\times (-9)" }, { label: "b.", math: "-6 \\times (-11)" }, { label: "c.", math: "-4 \\times 0 \\times (-25)" },
    ], type: "essay" },
    { number: 2, content: "Найдите числа, заменяющие буквы, чтобы получились верные равенства!", subItems: [
      { label: "a.", math: "p \\times (-7) = -63" }, { label: "b.", math: "q \\times (-12) = 96" }, { label: "c.", math: "20 \\times (-4) \\times r = 160" }, { label: "d.", math: "-6 \\times 15 \\times s = 270" },
    ], type: "essay" },
    { number: 3, content: "Вычислите результат следующих смешанных операций!", subItems: [
      { label: "a.", math: "-7 \\times (-25 + 14)" }, { label: "b.", math: "[-15 - (-40)] \\times (-12)" }, { label: "c.", math: "[18 \\times (-6)] + [-22 \\times (-5)]" },
    ], type: "essay" },
    { number: 4, content: "Температура в холодильнике для мяса составляет -6°C. Во время отключения электроэнергии температура повышается на 2°C каждые 5 минут. Найдите конечную температуру, если отключение длится 30 минут!", type: "essay" },
    { number: 5, content: "В тесте на академические способности из 40 вопросов участник получает 4 балла за правильный ответ, -2 балла за неправильный ответ и -1 балл за пропущенный вопрос. Если участник правильно ответил на 31 вопрос и оставил 3 вопроса без ответа, каков его итоговый балл?", type: "essay" },
  ],
};

const PerkalianPage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage) ?? "id";
  const questions = pickLang(QUESTIONS_BY_LANG, language);

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-accent mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t('practice.bilanganBulat.pageTitles.perkalian')}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t('practice.bilanganBulat.pageSubtitle')}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">
          {questions.map((q, i) => (
            <div
              key={q.number}
              className="bg-card/80 backdrop-blur border border-border rounded-xl px-5 py-4 animate-slide-up"
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <div className="flex items-start gap-3">
                <span className="bg-accent/20 text-accent text-xs font-bold px-2 py-1 rounded shrink-0">
                  {q.number}
                </span>
                <div className="flex-1">
                  <p className="font-body text-sm text-white whitespace-pre-line mb-2">{q.content}</p>
                  {q.subItems && (
                    <div className="flex flex-col gap-1 ml-2">
                      {q.subItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-white/70 text-sm">{item.label}</span>
                          <InlineMath math={item.math} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/tugas-latihan-mandiri/bilangan-bulat"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t('practice.bilanganBulat.backTo')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PerkalianPage;
