import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import MateriTopicPage from "@/components/MateriTopicPage";

const id = {
  title: "HIMPUNAN",
  kelas: "Kelas 7",
  backLabel: "Kembali ke Kelas 7",
  subtopics: [
    { label: "PENGERTIAN, KEANGGOTAAN SUATU HIMPUNAN DAN MACAM-MACAM HIMPUNAN", path: "/buku-animasi-matematika/himpunan/pengertian-keanggotaan", icon: "👥" },
    { label: "HIMPUNAN BAGIAN", path: "/buku-animasi-matematika/himpunan/jenis-himpunan", icon: "🗂️" },
    { label: "OPERASI HIMPUNAN, DIAGRAM VENN DAN PEMECAHAN MASALAH KONTEKSTUAL YANG BERKAITAN DENGAN HIMPUNAN", path: "/buku-animasi-matematika/himpunan/operasi-himpunan", icon: "🔗" },
    { label: "MENYELESAIKAN MASALAH DENGAN MENGGUNAKAN KONSEP HIMPUNAN", path: "/buku-animasi-matematika/himpunan/pemecahan-masalah", icon: "🧩" },
  ],
};

type T = typeof id;

const en: T = {
  title: "SETS",
  kelas: "Grade 7",
  backLabel: "Back to Grade 7",
  subtopics: [
    { label: "DEFINITION, MEMBERSHIP OF A SET AND TYPES OF SETS", path: "/buku-animasi-matematika/himpunan/pengertian-keanggotaan", icon: "👥" },
    { label: "SUBSETS", path: "/buku-animasi-matematika/himpunan/jenis-himpunan", icon: "🗂️" },
    { label: "SET OPERATIONS, VENN DIAGRAM AND CONTEXTUAL PROBLEM SOLVING RELATED TO SETS", path: "/buku-animasi-matematika/himpunan/operasi-himpunan", icon: "🔗" },
    { label: "SOLVING PROBLEMS USING SET CONCEPTS", path: "/buku-animasi-matematika/himpunan/pemecahan-masalah", icon: "🧩" },
  ],
};

const msMY: T = {
  title: "SET",
  kelas: "Tingkatan 1",
  backLabel: "Kembali ke Tingkatan 1",
  subtopics: [
    { label: "TAKRIF, KEAHLIAN DAN JENIS-JENIS SET", path: "/buku-animasi-matematika/himpunan/pengertian-keanggotaan", icon: "👥" },
    { label: "SUBSET", path: "/buku-animasi-matematika/himpunan/jenis-himpunan", icon: "🗂️" },
    { label: "OPERASI SET, RAJAH VENN DAN PENYELESAIAN MASALAH KONTEKSTUAL BERKAITAN SET", path: "/buku-animasi-matematika/himpunan/operasi-himpunan", icon: "🔗" },
    { label: "MENYELESAIKAN MASALAH MENGGUNAKAN KONSEP SET", path: "/buku-animasi-matematika/himpunan/pemecahan-masalah", icon: "🧩" },
  ],
};

const ja: T = {
  title: "集合",
  kelas: "中学1年",
  backLabel: "中学1年に戻る",
  subtopics: [
    { label: "集合の定義・要素・集合の種類", path: "/buku-animasi-matematika/himpunan/pengertian-keanggotaan", icon: "👥" },
    { label: "部分集合", path: "/buku-animasi-matematika/himpunan/jenis-himpunan", icon: "🗂️" },
    { label: "集合の演算・ベン図・集合を使った文脈的な問題解決", path: "/buku-animasi-matematika/himpunan/operasi-himpunan", icon: "🔗" },
    { label: "集合の概念を使った問題解決", path: "/buku-animasi-matematika/himpunan/pemecahan-masalah", icon: "🧩" },
  ],
};

const zhCN: T = {
  title: "集合",
  kelas: "七年级",
  backLabel: "返回七年级",
  subtopics: [
    { label: "集合的定义、集合元素与集合的类型", path: "/buku-animasi-matematika/himpunan/pengertian-keanggotaan", icon: "👥" },
    { label: "子集", path: "/buku-animasi-matematika/himpunan/jenis-himpunan", icon: "🗂️" },
    { label: "集合运算、维恩图与集合相关的实际问题", path: "/buku-animasi-matematika/himpunan/operasi-himpunan", icon: "🔗" },
    { label: "运用集合概念解决问题", path: "/buku-animasi-matematika/himpunan/pemecahan-masalah", icon: "🧩" },
  ],
};

const ru: T = {
  title: "МНОЖЕСТВА",
  kelas: "7 класс",
  backLabel: "Назад к темам 7 класса",
  subtopics: [
    { label: "ПОНЯТИЕ МНОЖЕСТВА, ПРИНАДЛЕЖНОСТЬ ЭЛЕМЕНТОВ И ВИДЫ МНОЖЕСТВ", path: "/buku-animasi-matematika/himpunan/pengertian-keanggotaan", icon: "👥" },
    { label: "ПОДМНОЖЕСТВА", path: "/buku-animasi-matematika/himpunan/jenis-himpunan", icon: "🗂️" },
    { label: "ОПЕРАЦИИ НАД МНОЖЕСТВАМИ, ДИАГРАММЫ ВЕННА И РЕШЕНИЕ ПРАКТИЧЕСКИХ ЗАДАЧ", path: "/buku-animasi-matematika/himpunan/operasi-himpunan", icon: "🔗" },
    { label: "РЕШЕНИЕ ЗАДАЧ С ИСПОЛЬЗОВАНИЕМ ПОНЯТИЯ МНОЖЕСТВА", path: "/buku-animasi-matematika/himpunan/pemecahan-masalah", icon: "🧩" },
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

const HimpunanPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);

  return (
    <MateriTopicPage
      title={t.title}
      emoji="🔷"
      kelas={t.kelas}
      subtopics={t.subtopics}
      backPath="/buku-animasi-matematika/kelas-7"
      backLabel={t.backLabel}
    />
  );
};

export default HimpunanPage;
