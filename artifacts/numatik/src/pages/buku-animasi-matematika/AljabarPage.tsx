import { pickLang } from "@/lib/pickLang";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import MateriTopicPage from "@/components/MateriTopicPage";

const id = {
  title: "ALJABAR",
  kelas: "Kelas 7",
  backLabel: "Kembali ke Kelas 7",
  subtopics: [
    "PENGERTIAN DAN UNSUR-UNSUR BENTUK ALJABAR",
    "PENJUMLAHAN DAN PENGURANGAN BENTUK ALJABAR",
    "PERKALIAN BENTUK ALJABAR",
    "PEMBAGIAN BENTUK ALJABAR",
    "PEMANGKATAN BENTUK ALJABAR",
    "SUBSTITUSI BILANGAN PADA BENTUK ALJABAR",
    "FAKTORISASI BENTUK ALJABAR",
    "MENYEDERHANAKAN PECAHAN ALJABAR",
  ],
};

type T = typeof id;

const en: T = {
  title: "ALGEBRA",
  kelas: "Grade 7",
  backLabel: "Back to Grade 7",
  subtopics: [
    "UNDERSTANDING ALGEBRAIC EXPRESSIONS AND THEIR ELEMENTS",
    "ADDITION AND SUBTRACTION OF ALGEBRAIC EXPRESSIONS",
    "MULTIPLICATION OF ALGEBRAIC EXPRESSIONS",
    "DIVISION OF ALGEBRAIC EXPRESSIONS",
    "POWERS OF ALGEBRAIC EXPRESSIONS",
    "SUBSTITUTION IN ALGEBRAIC EXPRESSIONS",
    "FACTORIZATION OF ALGEBRAIC EXPRESSIONS",
    "SIMPLIFYING ALGEBRAIC FRACTIONS",
  ],
};

const msMY: T = {
  title: "ALGEBRA",
  kelas: "Tingkatan 1",
  backLabel: "Kembali ke Tingkatan 1",
  subtopics: [
    "MAKSUD DAN UNSUR-UNSUR UNGKAPAN ALGEBRA",
    "PENAMBAHAN DAN PENOLAKAN UNGKAPAN ALGEBRA",
    "PENDARABAN UNGKAPAN ALGEBRA",
    "PEMBAHAGIAN UNGKAPAN ALGEBRA",
    "PEMANGKATAN UNGKAPAN ALGEBRA",
    "PENGGANTIAN NOMBOR DALAM UNGKAPAN ALGEBRA",
    "PEMFAKTORAN UNGKAPAN ALGEBRA",
    "MEMUDAHKAN PECAHAN ALGEBRA",
  ],
};

const ja: T = {
  title: "代数",
  kelas: "中学1年",
  backLabel: "中学1年に戻る",
  subtopics: [
    "代数式とその要素の理解",
    "代数式の加法と減法",
    "代数式の乗法",
    "代数式の除法",
    "代数式のべき乗",
    "代数式への代入",
    "代数式の因数分解",
    "代数分数の簡略化",
  ],
};

const zhCN: T = {
  title: "代数",
  kelas: "七年级",
  backLabel: "返回七年级",
  subtopics: [
    "代数式的意义与组成要素",
    "代数式的加法与减法",
    "代数式的乘法",
    "代数式的除法",
    "代数式的乘方",
    "将数值代入代数式",
    "代数式的因式分解",
    "化简代数分式",
  ],
};

const ru: T = {
  title: "АЛГЕБРА",
  kelas: "7 класс",
  backLabel: "Назад к темам 7 класса",
  subtopics: [
    "ПОНЯТИЕ И ЭЛЕМЕНТЫ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    "СЛОЖЕНИЕ И ВЫЧИТАНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    "УМНОЖЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    "ДЕЛЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    "ВОЗВЕДЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ В СТЕПЕНЬ",
    "ПОДСТАНОВКА ЧИСЕЛ В АЛГЕБРАИЧЕСКИЕ ВЫРАЖЕНИЯ",
    "РАЗЛОЖЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ НА МНОЖИТЕЛИ",
    "СОКРАЩЕНИЕ АЛГЕБРАИЧЕСКИХ ДРОБЕЙ",
  ],
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const AljabarPage = () => {
  const { language } = useLanguage();
  const c = pickLang(translations, language);

  const subtopics = [
    { label: c.subtopics[0], path: "/buku-animasi-matematika/aljabar/pengertian-unsur", icon: "📝" },
    { label: c.subtopics[1], path: "/buku-animasi-matematika/aljabar/penjumlahan-pengurangan", icon: "➕" },
    { label: c.subtopics[2], path: "/buku-animasi-matematika/aljabar/perkalian", icon: "✖️" },
    { label: c.subtopics[3], path: "/buku-animasi-matematika/aljabar/pembagian", icon: "➗" },
    { label: c.subtopics[4], path: "/buku-animasi-matematika/aljabar/pemangkatan", icon: "⬆️" },
    { label: c.subtopics[5], path: "/buku-animasi-matematika/aljabar/substitusi", icon: "🔄" },
    { label: c.subtopics[6], path: "/buku-animasi-matematika/aljabar/faktorisasi", icon: "🔬" },
    { label: c.subtopics[7], path: "/buku-animasi-matematika/aljabar/operasi-pecahan", icon: "🔣" },
  ];

  return (
    <MateriTopicPage
      title={c.title}
      emoji="🔣"
      kelas={c.kelas}
      subtopics={subtopics}
      backPath="/buku-animasi-matematika/kelas-7"
      backLabel={c.backLabel}
    />
  );
};

export default AljabarPage;
