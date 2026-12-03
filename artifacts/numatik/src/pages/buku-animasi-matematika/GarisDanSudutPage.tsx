import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import MateriTopicPage from "@/components/MateriTopicPage";

const id = {
  title: "GARIS DAN SUDUT",
  kelas: "Kelas 7",
  backLabel: "Kembali ke Kelas 7",
  subtopics: [
    { label: "HUBUNGAN 2 GARIS", path: "/buku-animasi-matematika/garis-dan-sudut/hubungan-dua-garis", icon: "↔️" },
    { label: "SUDUT PELURUS, SUDUT PENYIKU & SUDUT BERTOLAK BELAKANG", path: "/buku-animasi-matematika/garis-dan-sudut/sudut-pelurus-penyiku-bertolak", icon: "📐" },
    { label: "SIFAT SUDUT DUA GARIS SEJAJAR JIKA DIPOTONG GARIS LAIN", path: "/buku-animasi-matematika/garis-dan-sudut/sifat-sudut-sejajar", icon: "📏" },
    { label: "JUMLAH SUDUT PADA SEGI BANYAK", path: "/buku-animasi-matematika/garis-dan-sudut/jumlah-sudut-segi-banyak", icon: "🔺" },
  ],
};

type T = typeof id;

const en: T = {
  title: "LINES AND ANGLES",
  kelas: "Grade 7",
  backLabel: "Back to Grade 7",
  subtopics: [
    { label: "RELATIONSHIP BETWEEN TWO LINES", path: "/buku-animasi-matematika/garis-dan-sudut/hubungan-dua-garis", icon: "↔️" },
    { label: "SUPPLEMENTARY, COMPLEMENTARY AND VERTICAL ANGLES", path: "/buku-animasi-matematika/garis-dan-sudut/sudut-pelurus-penyiku-bertolak", icon: "📐" },
    { label: "ANGLE PROPERTIES OF PARALLEL LINES CUT BY A TRANSVERSAL", path: "/buku-animasi-matematika/garis-dan-sudut/sifat-sudut-sejajar", icon: "📏" },
    { label: "SUM OF THE INTERIOR ANGLES OF A POLYGON", path: "/buku-animasi-matematika/garis-dan-sudut/jumlah-sudut-segi-banyak", icon: "🔺" },
  ],
};

const msMY: T = {
  title: "GARIS DAN SUDUT",
  kelas: "Tingkatan 1",
  backLabel: "Kembali ke Tingkatan 1",
  subtopics: [
    { label: "HUBUNGAN ANTARA DUA GARIS", path: "/buku-animasi-matematika/garis-dan-sudut/hubungan-dua-garis", icon: "↔️" },
    { label: "SUDUT LURUS, SUDUT PELENGKAP DAN SUDUT BERTENTANGAN", path: "/buku-animasi-matematika/garis-dan-sudut/sudut-pelurus-penyiku-bertolak", icon: "📐" },
    { label: "SIFAT SUDUT APABILA GARIS SEJAJAR DIPOTONG OLEH GARIS RENTAS", path: "/buku-animasi-matematika/garis-dan-sudut/sifat-sudut-sejajar", icon: "📏" },
    { label: "JUMLAH SUDUT DALAMAN POLIGON", path: "/buku-animasi-matematika/garis-dan-sudut/jumlah-sudut-segi-banyak", icon: "🔺" },
  ],
};

const ja: T = {
  title: "直線と角",
  kelas: "中学1年",
  backLabel: "中学1年に戻る",
  subtopics: [
    { label: "2直線の関係", path: "/buku-animasi-matematika/garis-dan-sudut/hubungan-dua-garis", icon: "↔️" },
    { label: "補角・余角・対頂角", path: "/buku-animasi-matematika/garis-dan-sudut/sudut-pelurus-penyiku-bertolak", icon: "📐" },
    { label: "平行線と角（錯角・同位角）", path: "/buku-animasi-matematika/garis-dan-sudut/sifat-sudut-sejajar", icon: "📏" },
    { label: "多角形の内角の和", path: "/buku-animasi-matematika/garis-dan-sudut/jumlah-sudut-segi-banyak", icon: "🔺" },
  ],
};

const zhCN: T = {
  title: "直线与角",
  kelas: "七年级",
  backLabel: "返回七年级",
  subtopics: [
    { label: "两条直线的位置关系", path: "/buku-animasi-matematika/garis-dan-sudut/hubungan-dua-garis", icon: "↔️" },
    { label: "补角、余角与对顶角", path: "/buku-animasi-matematika/garis-dan-sudut/sudut-pelurus-penyiku-bertolak", icon: "📐" },
    { label: "平行线被截线所截形成的角的性质", path: "/buku-animasi-matematika/garis-dan-sudut/sifat-sudut-sejajar", icon: "📏" },
    { label: "多边形内角和", path: "/buku-animasi-matematika/garis-dan-sudut/jumlah-sudut-segi-banyak", icon: "🔺" },
  ],
};

const ru: T = {
  title: "ПРЯМЫЕ И УГЛЫ",
  kelas: "7 класс",
  backLabel: "Назад к темам 7 класса",
  subtopics: [
    { label: "ВЗАИМНОЕ РАСПОЛОЖЕНИЕ ДВУХ ПРЯМЫХ", path: "/buku-animasi-matematika/garis-dan-sudut/hubungan-dua-garis", icon: "↔️" },
    { label: "СМЕЖНЫЕ, ДОПОЛНИТЕЛЬНЫЕ И ВЕРТИКАЛЬНЫЕ УГЛЫ", path: "/buku-animasi-matematika/garis-dan-sudut/sudut-pelurus-penyiku-bertolak", icon: "📐" },
    { label: "СВОЙСТВА УГЛОВ ПРИ ПЕРЕСЕЧЕНИИ ПАРАЛЛЕЛЬНЫХ ПРЯМЫХ СЕКУЩЕЙ", path: "/buku-animasi-matematika/garis-dan-sudut/sifat-sudut-sejajar", icon: "📏" },
    { label: "СУММА ВНУТРЕННИХ УГЛОВ МНОГОУГОЛЬНИКА", path: "/buku-animasi-matematika/garis-dan-sudut/jumlah-sudut-segi-banyak", icon: "🔺" },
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

const GarisDanSudutPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);

  return (
    <MateriTopicPage
      title={t.title}
      emoji="📐"
      kelas={t.kelas}
      subtopics={t.subtopics}
      backPath="/buku-animasi-matematika/kelas-7"
      backLabel={t.backLabel}
    />
  );
};

export default GarisDanSudutPage;
