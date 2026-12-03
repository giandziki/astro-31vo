import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import MateriTopicPage from "@/components/MateriTopicPage";

const id = {
  title: "PERBANDINGAN",
  kelas: "Kelas 7",
  backLabel: "Kembali ke Kelas 7",
  subtopics: [
    { label: "PERBANDINGAN UMUM, SATUAN PEMBANDING & RASIO", path: "/buku-animasi-matematika/perbandingan/umum", icon: "⚖️" },
    { label: "PERBANDINGAN BERTINGKAT", path: "/buku-animasi-matematika/perbandingan/bertingkat", icon: "📶" },
    { label: "PERBANDINGAN SENILAI & BERBALIK NILAI", path: "/buku-animasi-matematika/perbandingan/senilai", icon: "🔄" },
    { label: "SKALA", path: "/buku-animasi-matematika/perbandingan/skala", icon: "🗺️" },
    { label: "PERBANDINGAN CAMPURAN (PENGAYAAN)", path: "/buku-animasi-matematika/perbandingan/campuran", icon: "🔀" },
  ],
};

type T = typeof id;

const en: T = {
  title: "RATIO",
  kelas: "Grade 7",
  backLabel: "Back to Grade 7",
  subtopics: [
    { label: "RATIO: DEFINITION, UNITS AND COMPARISON", path: "/buku-animasi-matematika/perbandingan/umum", icon: "⚖️" },
    { label: "COMPOUND RATIO", path: "/buku-animasi-matematika/perbandingan/bertingkat", icon: "📶" },
    { label: "DIRECT AND INVERSE PROPORTION", path: "/buku-animasi-matematika/perbandingan/senilai", icon: "🔄" },
    { label: "SCALE", path: "/buku-animasi-matematika/perbandingan/skala", icon: "🗺️" },
    { label: "COMBINED PROPORTION (ENRICHMENT)", path: "/buku-animasi-matematika/perbandingan/campuran", icon: "🔀" },
  ],
};

const msMY: T = {
  title: "NISBAH",
  kelas: "Tingkatan 1",
  backLabel: "Kembali ke Tingkatan 1",
  subtopics: [
    { label: "NISBAH: TAKRIF, UNIT DAN PERBANDINGAN", path: "/buku-animasi-matematika/perbandingan/umum", icon: "⚖️" },
    { label: "NISBAH BERPERINGKAT", path: "/buku-animasi-matematika/perbandingan/bertingkat", icon: "📶" },
    { label: "KADARAN LANGSUNG DAN KADARAN SONGSANG", path: "/buku-animasi-matematika/perbandingan/senilai", icon: "🔄" },
    { label: "SKALA", path: "/buku-animasi-matematika/perbandingan/skala", icon: "🗺️" },
    { label: "KADARAN BERGABUNG (PENGAYAAN)", path: "/buku-animasi-matematika/perbandingan/campuran", icon: "🔀" },
  ],
};

const ja: T = {
  title: "比",
  kelas: "中学1年",
  backLabel: "中学1年に戻る",
  subtopics: [
    { label: "比：定義・単位・比較", path: "/buku-animasi-matematika/perbandingan/umum", icon: "⚖️" },
    { label: "複合比", path: "/buku-animasi-matematika/perbandingan/bertingkat", icon: "📶" },
    { label: "正比例と反比例", path: "/buku-animasi-matematika/perbandingan/senilai", icon: "🔄" },
    { label: "縮尺", path: "/buku-animasi-matematika/perbandingan/skala", icon: "🗺️" },
    { label: "複合比（発展）", path: "/buku-animasi-matematika/perbandingan/campuran", icon: "🔀" },
  ],
};

const zhCN: T = {
  title: "比",
  kelas: "七年级",
  backLabel: "返回七年级",
  subtopics: [
    { label: "比：定义、单位与比较", path: "/buku-animasi-matematika/perbandingan/umum", icon: "⚖️" },
    { label: "连比", path: "/buku-animasi-matematika/perbandingan/bertingkat", icon: "📶" },
    { label: "正比例与反比例", path: "/buku-animasi-matematika/perbandingan/senilai", icon: "🔄" },
    { label: "比例尺", path: "/buku-animasi-matematika/perbandingan/skala", icon: "🗺️" },
    { label: "复合比例（拓展）", path: "/buku-animasi-matematika/perbandingan/campuran", icon: "🔀" },
  ],
};

const ru: T = {
  title: "ОТНОШЕНИЯ",
  kelas: "7 класс",
  backLabel: "Назад к темам 7 класса",
  subtopics: [
    { label: "ОТНОШЕНИЕ: ПОНЯТИЕ, ЕДИНИЦЫ И СРАВНЕНИЕ", path: "/buku-animasi-matematika/perbandingan/umum", icon: "⚖️" },
    { label: "СОСТАВНЫЕ ОТНОШЕНИЯ", path: "/buku-animasi-matematika/perbandingan/bertingkat", icon: "📶" },
    { label: "ПРЯМАЯ И ОБРАТНАЯ ПРОПОРЦИОНАЛЬНОСТЬ", path: "/buku-animasi-matematika/perbandingan/senilai", icon: "🔄" },
    { label: "МАСШТАБ", path: "/buku-animasi-matematika/perbandingan/skala", icon: "🗺️" },
    { label: "СЛОЖНАЯ ПРОПОРЦИОНАЛЬНОСТЬ (ДОПОЛНИТЕЛЬНО)", path: "/buku-animasi-matematika/perbandingan/campuran", icon: "🔀" },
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

const PerbandinganPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);

  return (
    <MateriTopicPage
      title={t.title}
      emoji="⚖️"
      kelas={t.kelas}
      subtopics={t.subtopics}
      backPath="/buku-animasi-matematika/kelas-7"
      backLabel={t.backLabel}
    />
  );
};

export default PerbandinganPage;
