import { pickLang } from "@/lib/pickLang";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import MateriTopicPage from "@/components/MateriTopicPage";

const id = {
  title: "BILANGAN BULAT",
  kelas: "Kelas 7",
  backLabel: "Kembali ke Kelas 7",
  subtopics: [
    "PENJUMLAHAN BILANGAN BULAT",
    "PENGURANGAN BILANGAN BULAT",
    "PERKALIAN BILANGAN BULAT",
    "PEMBAGIAN BILANGAN BULAT",
    "OPERASI HITUNG CAMPURAN BILANGAN BULAT",
    "KPK DAN FPB",
  ],
};

type T = typeof id;

const en: T = {
  title: "INTEGERS",
  kelas: "Grade 7",
  backLabel: "Back to Grade 7",
  subtopics: [
    "ADDITION OF INTEGERS",
    "SUBTRACTION OF INTEGERS",
    "MULTIPLICATION OF INTEGERS",
    "DIVISION OF INTEGERS",
    "MIXED OPERATIONS WITH INTEGERS",
    "LCM AND GCD",
  ],
};

const msMY: T = {
  title: "INTEGER",
  kelas: "Tingkatan 1",
  backLabel: "Kembali ke Tingkatan 1",
  subtopics: [
    "PENAMBAHAN INTEGER",
    "PENOLAKAN INTEGER",
    "PENDARABAN INTEGER",
    "PEMBAHAGIAN INTEGER",
    "OPERASI BERGABUNG INTEGER",
    "GSTK DAN FSTB",
  ],
};

const ja: T = {
  title: "整数",
  kelas: "中学1年",
  backLabel: "中学1年に戻る",
  subtopics: [
    "整数の加法",
    "整数の減法",
    "整数の乗法",
    "整数の除法",
    "整数の混合演算",
    "最小公倍数と最大公約数",
  ],
};

const zhCN: T = {
  title: "整数",
  kelas: "七年级",
  backLabel: "返回七年级",
  subtopics: [
    "整数加法",
    "整数减法",
    "整数乘法",
    "整数除法",
    "整数混合运算",
    "最小公倍数和最大公因数",
  ],
};

const ru: T = {
  title: "ЦЕЛЫЕ ЧИСЛА",
  kelas: "7 класс",
  backLabel: "Назад к темам 7 класса",
  subtopics: [
    "СЛОЖЕНИЕ ЦЕЛЫХ ЧИСЕЛ",
    "ВЫЧИТАНИЕ ЦЕЛЫХ ЧИСЕЛ",
    "УМНОЖЕНИЕ ЦЕЛЫХ ЧИСЕЛ",
    "ДЕЛЕНИЕ ЦЕЛЫХ ЧИСЕЛ",
    "СМЕШАННЫЕ ДЕЙСТВИЯ С ЦЕЛЫМИ ЧИСЛАМИ",
    "НОК И НОД",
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

const BilanganBulatPage = () => {
  const { language } = useLanguage();
  const c = pickLang(translations, language);

  const subtopics = [
    { label: c.subtopics[0], path: "/buku-animasi-matematika/bilangan-bulat/penjumlahan", icon: "➕" },
    { label: c.subtopics[1], path: "/buku-animasi-matematika/bilangan-bulat/pengurangan", icon: "➖" },
    { label: c.subtopics[2], path: "/buku-animasi-matematika/bilangan-bulat/perkalian", icon: "✖️" },
    { label: c.subtopics[3], path: "/buku-animasi-matematika/bilangan-bulat/pembagian", icon: "➗" },
    { label: c.subtopics[4], path: "/buku-animasi-matematika/bilangan-bulat/operasi-campuran", icon: "🔢" },
    { label: c.subtopics[5], path: "/buku-animasi-matematika/bilangan-bulat/kpk-fpb", icon: "🌐" },
  ];

  return (
    <MateriTopicPage
      title={c.title}
      emoji="🔢"
      kelas={c.kelas}
      subtopics={subtopics}
      backPath="/buku-animasi-matematika/kelas-7"
      backLabel={c.backLabel}
    />
  );
};

export default BilanganBulatPage;
