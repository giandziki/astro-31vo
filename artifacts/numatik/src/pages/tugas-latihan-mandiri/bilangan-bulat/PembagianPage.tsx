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
  math?: string;
  text?: string;
}

interface Question {
  number: number;
  content: string;
  subItems?: SubItem[];
  type: string;
}

const QUESTIONS_BY_LANG: Record<Language, Question[]> = {
  id: [
    {
      number: 1,
      content: `Tentukan hasil pembagian berikut:`,
      subItems: [
        { label: "a.", math: "-120 : 8 = ..." },
        { label: "b.", math: "144 : (-12) = ..." },
        { label: "c.", math: "-105 : (-7) = ..." },
        { label: "d.", math: "0 : (-25) = ..." },
        { label: "e.", text: "-85 : 0 = ... (Coba cek apakah ini bisa dihitung?)" },
      ],
      type: "essay",
    },
    {
      number: 2,
      content: `Hitunglah hasil operasi berikut:`,
      subItems: [
        { label: "a.", math: "[(-80) : 4] : (-5) = ..." },
        { label: "b.", math: "150 : [(-30) : 2] = ..." },
        { label: "c.", math: "[(-144) : (-12)] : 3 = ..." },
      ],
      type: "essay",
    },
    {
      number: 3,
      content: `Selesaikan perhitungan berikut:`,
      subItems: [
        { label: "a.", math: "[15 \\times (-4)] : [(-10) + 4] = ..." },
        { label: "b.", math: "[(-25) - 15] : [60 : (-12)] = ..." },
        { label: "c.", math: "[0 \\times (-99)] : [14 + (-16)] = ..." },
      ],
      type: "essay",
    },
    {
      number: 4,
      content: `Jika x = -36, y = 9, dan z = -3, hitunglah:`,
      subItems: [
        { label: "a.", math: "(x \\times y) : z = ..." },
        { label: "b.", math: "(x + y) : z = ..." },
        { label: "c.", math: "x : (y - z) = ..." },
      ],
      type: "essay",
    },
    {
      number: 5,
      content: `Sebuah sekolah akan karyawisata dengan total peserta 185 siswa dan 15 guru. Mereka menyewa beberapa minibus yang masing-masing berkapasitas 16 tempat duduk.\na. Berapa jumlah minimal minibus yang harus disewa agar semua peserta bisa duduk?\nb. Jika semua bus sudah terisi peserta, berapa total kursi yang masih kosong?`,
      type: "essay",
    },
  ],
  en: [
    {
      number: 1,
      content: `Determine the result of the following divisions:`,
      subItems: [
        { label: "a.", math: "-120 : 8 = ..." },
        { label: "b.", math: "144 : (-12) = ..." },
        { label: "c.", math: "-105 : (-7) = ..." },
        { label: "d.", math: "0 : (-25) = ..." },
        { label: "e.", text: "−85 ÷ 0 = ... (Can this be calculated?)" },
      ],
      type: "essay",
    },
    {
      number: 2,
      content: `Calculate the result of the following operations:`,
      subItems: [
        { label: "a.", math: "[(-80) : 4] : (-5) = ..." },
        { label: "b.", math: "150 : [(-30) : 2] = ..." },
        { label: "c.", math: "[(-144) : (-12)] : 3 = ..." },
      ],
      type: "essay",
    },
    {
      number: 3,
      content: `Solve the following calculations:`,
      subItems: [
        { label: "a.", math: "[15 \\times (-4)] : [(-10) + 4] = ..." },
        { label: "b.", math: "[(-25) - 15] : [60 : (-12)] = ..." },
        { label: "c.", math: "[0 \\times (-99)] : [14 + (-16)] = ..." },
      ],
      type: "essay",
    },
    {
      number: 4,
      content: `If x = −36, y = 9, and z = −3, calculate:`,
      subItems: [
        { label: "a.", math: "(x \\times y) : z = ..." },
        { label: "b.", math: "(x + y) : z = ..." },
        { label: "c.", math: "x : (y - z) = ..." },
      ],
      type: "essay",
    },
    {
      number: 5,
      content: `A school is going on a field trip with 185 students and 15 teachers. They rent several minibuses, each with a capacity of 16 seats.\na. What is the minimum number of minibuses that must be rented so that all participants can sit?\nb. If all buses are filled with participants, how many total seats remain empty?`,
      type: "essay",
    },
  ],
  ja: [
    {
      number: 1,
      content: `次の除法の結果を求めなさい：`,
      subItems: [
        { label: "a.", math: "-120 : 8 = ..." },
        { label: "b.", math: "144 : (-12) = ..." },
        { label: "c.", math: "-105 : (-7) = ..." },
        { label: "d.", math: "0 : (-25) = ..." },
        { label: "e.", text: "−85 ÷ 0 = ...（これは計算できますか？）" },
      ],
      type: "essay",
    },
    {
      number: 2,
      content: `次の計算結果を求めなさい：`,
      subItems: [
        { label: "a.", math: "[(-80) : 4] : (-5) = ..." },
        { label: "b.", math: "150 : [(-30) : 2] = ..." },
        { label: "c.", math: "[(-144) : (-12)] : 3 = ..." },
      ],
      type: "essay",
    },
    {
      number: 3,
      content: `次の計算を解きなさい：`,
      subItems: [
        { label: "a.", math: "[15 \\times (-4)] : [(-10) + 4] = ..." },
        { label: "b.", math: "[(-25) - 15] : [60 : (-12)] = ..." },
        { label: "c.", math: "[0 \\times (-99)] : [14 + (-16)] = ..." },
      ],
      type: "essay",
    },
    {
      number: 4,
      content: `x = −36、y = 9、z = −3 のとき、次を計算しなさい：`,
      subItems: [
        { label: "a.", math: "(x \\times y) : z = ..." },
        { label: "b.", math: "(x + y) : z = ..." },
        { label: "c.", math: "x : (y - z) = ..." },
      ],
      type: "essay",
    },
    {
      number: 5,
      content: `ある学校が185人の生徒と15人の先生と課外学習に行きます。1台16席のミニバスを数台借ります。\na. 全参加者が座れるために借りるべきミニバスの最小台数は？\nb. 全バスが参加者で埋まった場合、空席は合計何席ですか？`,
      type: "essay",
    },
  ],
  "ms-MY": [
    { number: 1, content: "Tentukan hasil pembahagian berikut:", subItems: [
      { label: "a.", math: "-120 : 8 = ..." }, { label: "b.", math: "144 : (-12) = ..." }, { label: "c.", math: "-105 : (-7) = ..." }, { label: "d.", math: "0 : (-25) = ..." }, { label: "e.", text: "-85 : 0 = ... (Bolehkah ini dikira?)" },
    ], type: "essay" },
    { number: 2, content: "Hitung hasil operasi berikut:", subItems: [
      { label: "a.", math: "[(-80) : 4] : (-5) = ..." }, { label: "b.", math: "150 : [(-30) : 2] = ..." }, { label: "c.", math: "[(-144) : (-12)] : 3 = ..." },
    ], type: "essay" },
    { number: 3, content: "Selesaikan pengiraan berikut:", subItems: [
      { label: "a.", math: "[15 \\times (-4)] : [(-10) + 4] = ..." }, { label: "b.", math: "[(-25) - 15] : [60 : (-12)] = ..." }, { label: "c.", math: "[0 \\times (-99)] : [14 + (-16)] = ..." },
    ], type: "essay" },
    { number: 4, content: "Jika x = -36, y = 9, dan z = -3, hitung:", subItems: [
      { label: "a.", math: "(x \\times y) : z = ..." }, { label: "b.", math: "(x + y) : z = ..." }, { label: "c.", math: "x : (y - z) = ..." },
    ], type: "essay" },
    { number: 5, content: `Sekolah akan menjalankan lawatan sambil belajar dengan 185 murid dan 15 guru. Mereka menyewa beberapa bas mini dengan kapasiti 16 tempat duduk setiap satu.\na. Berapakah bilangan minimum bas mini yang perlu disewa supaya semua peserta dapat duduk?\nb. Jika semua bas dipenuhi peserta, berapakah jumlah tempat duduk yang masih kosong?`, type: "essay" },
  ],
  "zh-CN": [
    { number: 1, content: "求下列除法的结果：", subItems: [
      { label: "a.", math: "-120 : 8 = ..." }, { label: "b.", math: "144 : (-12) = ..." }, { label: "c.", math: "-105 : (-7) = ..." }, { label: "d.", math: "0 : (-25) = ..." }, { label: "e.", text: "-85 ÷ 0 = ...（这个能计算吗？）" },
    ], type: "essay" },
    { number: 2, content: "计算下列运算：", subItems: [
      { label: "a.", math: "[(-80) : 4] : (-5) = ..." }, { label: "b.", math: "150 : [(-30) : 2] = ..." }, { label: "c.", math: "[(-144) : (-12)] : 3 = ..." },
    ], type: "essay" },
    { number: 3, content: "解下列算式：", subItems: [
      { label: "a.", math: "[15 \\times (-4)] : [(-10) + 4] = ..." }, { label: "b.", math: "[(-25) - 15] : [60 : (-12)] = ..." }, { label: "c.", math: "[0 \\times (-99)] : [14 + (-16)] = ..." },
    ], type: "essay" },
    { number: 4, content: "如果 x = -36、y = 9、z = -3，计算：", subItems: [
      { label: "a.", math: "(x \\times y) : z = ..." }, { label: "b.", math: "(x + y) : z = ..." }, { label: "c.", math: "x : (y - z) = ..." },
    ], type: "essay" },
    { number: 5, content: `一所学校将组织校外活动，共有185名学生和15名教师。他们租用容量为16个座位的小巴。\na. 至少需要租多少辆小巴才能让所有参与者有座位？\nb. 如果所有小巴都坐满参与者，共有多少个空座位？`, type: "essay" },
  ],
  ru: [
    { number: 1, content: "Найдите результаты следующих делений:", subItems: [
      { label: "a.", math: "-120 : 8 = ..." }, { label: "b.", math: "144 : (-12) = ..." }, { label: "c.", math: "-105 : (-7) = ..." }, { label: "d.", math: "0 : (-25) = ..." }, { label: "e.", text: "-85 : 0 = ... (Можно ли это вычислить?)" },
    ], type: "essay" },
    { number: 2, content: "Вычислите результат следующих операций:", subItems: [
      { label: "a.", math: "[(-80) : 4] : (-5) = ..." }, { label: "b.", math: "150 : [(-30) : 2] = ..." }, { label: "c.", math: "[(-144) : (-12)] : 3 = ..." },
    ], type: "essay" },
    { number: 3, content: "Решите следующие выражения:", subItems: [
      { label: "a.", math: "[15 \\times (-4)] : [(-10) + 4] = ..." }, { label: "b.", math: "[(-25) - 15] : [60 : (-12)] = ..." }, { label: "c.", math: "[0 \\times (-99)] : [14 + (-16)] = ..." },
    ], type: "essay" },
    { number: 4, content: "Если x = -36, y = 9 и z = -3, вычислите:", subItems: [
      { label: "a.", math: "(x \\times y) : z = ..." }, { label: "b.", math: "(x + y) : z = ..." }, { label: "c.", math: "x : (y - z) = ..." },
    ], type: "essay" },
    { number: 5, content: `Школа организует поездку для 185 учеников и 15 учителей. Арендованы микроавтобусы вместимостью 16 посадочных мест.\na. Сколько минимум микроавтобусов нужно, чтобы все участники могли сесть?\nb. Если во всех автобусах места заняты участниками, сколько всего останется свободных мест?`, type: "essay" },
  ],
};

const PembagianPage = () => {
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
          {t('practice.bilanganBulat.pageTitles.pembagian')}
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
                          {item.math ? (
                            <InlineMath math={item.math} />
                          ) : (
                            <span className="text-white text-sm">{item.text}</span>
                          )}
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

export default PembagianPage;
