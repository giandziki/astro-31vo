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

interface Question {
  number: number;
  type: "math" | "essay";
  math?: string;
  content?: string;
}

// Questions 1–8 are pure math expressions — identical across all languages.
export const MATH_QUESTIONS: Question[] = [
  { number: 1,  type: "math", math: "25 + 48 : (-8) = ..." },
  { number: 2,  type: "math", math: "64 - 26 \\times (-4) = ..." },
  { number: 3,  type: "math", math: "12 + 120 : 10 \\times (-5) = ..." },
  { number: 4,  type: "math", math: "21 - 24 \\times (-6) : 12 = ..." },
  { number: 5,  type: "math", math: "(-3)^2 + \\sqrt{144} \\times (-2) : 4 - (-5) = ..." },
  { number: 6,  type: "math", math: "126 : 9 \\times (-13) - 6 \\times 17 = ..." },
  { number: 7,  type: "math", math: "\\sqrt{225} - [(-2)^3 \\times 3] : 4 + (-6) = ..." },
  { number: 8,  type: "math", math: "(-4)^2 : 2 + \\sqrt{81} \\times (-3 + 5) - (-5) \\times 2 = ..." },
];

export const ESSAY_QUESTIONS_BY_LANG: Record<Language, Question[]> = {
  id: [
    { number: 10, type: "essay", content: `Dalam kompetensi Bahasa Inggris yang terdiri dari 50 soal, peserta akan mendapatkan skor 4 untuk setiap jawaban benar, skor -2 untuk setiap jawaban salah, dan skor -1 untuk soal yang tidak dijawab. Jika Budi menjawab 44 soal dan yang benar 36 soal, maka skor yang diperoleh Budi adalah ...` },
    { number: 9,  type: "essay", content: `Dalam suatu pertandingan setiap kemenangan mendapat nilai 3, seri bernilai 1 dan kalah bernilai -2. Jika tim SMPN 28 BDG bermain sebanyak 20 kali dengan meraih 10 kemenangan dan 4 seri, maka nilai yang diperoleh SMPN 28 BDG adalah ...` },
    { number: 11, type: "essay", content: `Perhatikan suhu udara di beberapa negara berikut!\nWina -7°C\nSoul -1°C\nBaghdad 39°C\nSurabaya 33°C\nSelisih suhu udara yang benar di bawah ini adalah.....\n- Selisih suhu udara Wina dan Soul -6°C\n- Selisih suhu udara Baghdad dan Wina 30°C\n- Selisih suhu udara Surabaya dan Soul adalah 34°C\n- Selisih udara Surabaya dan Wina adalah 39°C` },
    { number: 12, type: "essay", content: `Pa Bangun menjual gorengan dengan harga Rp. 5000 per 4 gorengan. Bagus membeli 32 gorengan. Jika Ia membayar dengan uang lima puluh ribu, uang kembali yang diterima Bagus adalah sebesar........` },
    { number: 13, type: "essay", content: `Suhu di kota Moskow 11°C. Pada saat turun salju, suhunya turun 4°C setiap 15 menit. Suhu di kota tersebut setelah turun salju 1 jam adalah ..` },
    { number: 14, type: "essay", content: `Operasi "*" berarti kalikan bilangan pertama dengan dua kali bilangan ke dua, kemudian tambahkan hasilnya dengan bilangan ke dua. Hasil dari 5 * 3 adalah .......` },
    { number: 15, type: "essay", content: `Operasi " # " artinya kalikan bilangan pertama dengan bilangan kedua, kemudian kurangkan hasilnya dengan dua kali bilangan kedua. Hasil dari 5 # - 4 adalah......` },
  ],
  en: [
    { number: 10, type: "essay", content: `In an English language competition consisting of 50 questions, participants receive a score of 4 for each correct answer, −2 for each wrong answer, and −1 for each unanswered question. If Budi answers 44 questions and 36 of them are correct, Budi's score is ...` },
    { number: 9,  type: "essay", content: `In a competition, each win earns 3 points, a draw earns 1 point, and a loss earns −2 points. If SMPN 28 BDG team plays 20 games, winning 10 and drawing 4, the total score obtained by SMPN 28 BDG is ...` },
    { number: 11, type: "essay", content: `Notice the air temperature in several countries below!\nVienna −7°C\nSeoul −1°C\nBaghdad 39°C\nSurabaya 33°C\nWhich of the following temperature differences is correct?\n− Vienna and Seoul: −6°C\n− Baghdad and Vienna: 30°C\n− Surabaya and Seoul: 34°C\n− Surabaya and Vienna: 39°C` },
    { number: 12, type: "essay", content: `Mr. Bangun sells fried snacks at Rp. 5,000 per 4 pieces. Bagus buys 32 pieces. If he pays with a fifty-thousand rupiah bill, the change Bagus receives is ...` },
    { number: 13, type: "essay", content: `The temperature in Moscow is 11°C. When it snows, the temperature drops 4°C every 15 minutes. The temperature in that city after 1 hour of snowfall is ...` },
    { number: 14, type: "essay", content: `Operation "*" means multiply the first number by twice the second number, then add the result to the second number. The result of 5 * 3 is ...` },
    { number: 15, type: "essay", content: `Operation "#" means multiply the first number by the second number, then subtract twice the second number from the result. The result of 5 # −4 is ...` },
  ],
  ja: [
    { number: 10, type: "essay", content: `50問からなる英語コンテストで、正解1問につき4点、不正解1問につき −2点、未回答1問につき −1点が与えられます。ブディが44問に答え、そのうち36問が正解だった場合、ブディの得点は…` },
    { number: 9,  type: "essay", content: `ある試合で、勝利は3点、引き分けは1点、敗北は −2点です。SMPN 28 BDG チームが20試合行い、10勝4分けだった場合、SMPN 28 BDG の合計スコアは…` },
    { number: 11, type: "essay", content: `次のいくつかの国の気温に注目しなさい！\nウィーン −7℃\nソウル −1℃\nバグダード 39℃\nスラバヤ 33℃\n以下の気温差で正しいものはどれですか？\n− ウィーンとソウル：−6℃\n− バグダードとウィーン：30℃\n− スラバヤとソウル：34℃\n− スラバヤとウィーン：39℃` },
    { number: 12, type: "essay", content: `バングン氏は揚げスナックを4個で Rp. 5,000で売っています。バグスは32個購入しました。5万ルピア札で支払った場合、バグスが受け取るお釣りは…` },
    { number: 13, type: "essay", content: `モスクワの気温は11℃です。雪が降ると、15分ごとに温度が4℃下がります。1時間の降雪後の気温は…` },
    { number: 14, type: "essay", content: `演算「*」は最初の数に第二の数の2倍を掛け、その結果に第二の数を加えることを意味します。5 * 3 の結果は…` },
    { number: 15, type: "essay", content: `演算「#」は最初の数に第二の数を掛け、その結果から第二の数の2倍を引くことを意味します。5 # −4 の結果は…` },
  ],
  "ms-MY": [
    { number: 10, type: "essay", content: "Dalam pertandingan Bahasa Inggeris yang terdiri daripada 50 soalan, peserta mendapat skor 4 bagi setiap jawapan betul, skor -2 bagi setiap jawapan salah, dan skor -1 bagi setiap soalan tidak dijawab. Jika Budi menjawab 44 soalan dan 36 daripadanya betul, skor Budi ialah …" },
    { number: 9, type: "essay", content: "Dalam pertandingan, setiap kemenangan mendapat 3 mata, seri mendapat 1 mata, dan kalah mendapat -2 mata. Jika pasukan SMPN 28 BDG bermain 20 kali, menang 10 kali dan seri 4 kali, jumlah mata pasukan itu ialah …" },
    { number: 11, type: "essay", content: "Perhatikan suhu udara di beberapa negara berikut!\nVienna -7°C\nSoul -1°C\nBaghdad 39°C\nSurabaya 33°C\nPerbezaan suhu yang betul di bawah ini ialah…\n- Beza suhu Vienna dan Soul ialah -6°C\n- Beza suhu Baghdad dan Vienna ialah 30°C\n- Beza suhu Surabaya dan Soul ialah 34°C\n- Beza suhu Surabaya dan Vienna ialah 39°C" },
    { number: 12, type: "essay", content: "Encik Bangun menjual goreng-goreng pada harga Rp. 5.000 bagi 4 keping. Bagus membeli 32 keping. Jika Bagus membayar dengan wang lima puluh ribu rupiah, wang baki yang diterima ialah …" },
    { number: 13, type: "essay", content: "Suhu di Moscow ialah 11°C. Apabila turun salji, suhu menurun 4°C setiap 15 minit. Suhu di bandar itu selepas salji turun selama 1 jam ialah …" },
    { number: 14, type: "essay", content: "Operasi \"*\" bermaksud darabkan nombor pertama dengan dua kali nombor kedua, kemudian tambah hasilnya dengan nombor kedua. Hasil 5 * 3 ialah …" },
    { number: 15, type: "essay", content: "Operasi \"#\" bermaksud darabkan nombor pertama dengan nombor kedua, kemudian tolak dua kali nombor kedua daripada hasil itu. Hasil 5 # -4 ialah …" },
  ],
  "zh-CN": [
    { number: 10, type: "essay", content: "在一场由50道题组成的英语竞赛中，答对一题得4分，答错一题得-2分，未作答一题得-1分。如果布迪回答了44题，其中36题答对，他的得分是……" },
    { number: 9, type: "essay", content: "比赛中，胜一场得3分，平一场得1分，负一场得-2分。如果SMPN 28 BDG队进行了20场比赛，赢10场、平4场，该队的总分是……" },
    { number: 11, type: "essay", content: "请观察以下几个国家的气温！\n维也纳 -7°C\n首尔 -1°C\n巴格达 39°C\n泗水 33°C\n下列温差中正确的是……\n- 维也纳与首尔的温差为-6°C\n- 巴格达与维也纳的温差为30°C\n- 泗水与首尔的温差为34°C\n- 泗水与维也纳的温差为39°C" },
    { number: 12, type: "essay", content: "班贡先生以4个Rp. 5,000的价格出售油炸点心。巴古斯买了32个。如果他用一张5万卢比付款，收到的找零是……" },
    { number: 13, type: "essay", content: "莫斯科的气温是11°C。下雪时，温度每15分钟下降4°C。下雪1小时后，该城市的气温是……" },
    { number: 14, type: "essay", content: "运算“*”表示用第一个数乘以第二个数的两倍，再把结果加上第二个数。5 * 3 的结果是……" },
    { number: 15, type: "essay", content: "运算“#”表示用第一个数乘以第二个数，再从结果中减去第二个数的两倍。5 # -4 的结果是……" },
  ],
  ru: [
    { number: 10, type: "essay", content: "В соревновании по английскому языку из 50 вопросов участник получает 4 балла за правильный ответ, -2 балла за неправильный ответ и -1 балл за пропущенный вопрос. Если Буди ответил на 44 вопроса, из которых 36 правильные, его счёт равен …" },
    { number: 9, type: "essay", content: "В соревновании за победу дают 3 очка, за ничью — 1 очко, за поражение — -2 очка. Если команда SMPN 28 BDG провела 20 игр, из которых 10 выиграла и 4 сыграла вничью, итоговый счёт команды равен …" },
    { number: 11, type: "essay", content: "Посмотрите на температуру воздуха в следующих странах!\nВена -7°C\nСеул -1°C\nБагдад 39°C\nСурабая 33°C\nКакие из следующих разностей температур верны?\n- Разность Вены и Сеула: -6°C\n- Разность Багдада и Вены: 30°C\n- Разность Сурабаи и Сеула: 34°C\n- Разность Сурабаи и Вены: 39°C" },
    { number: 12, type: "essay", content: "Мистер Бангун продаёт жареные закуски по Rp. 5.000 за 4 штуки. Багус купил 32 штуки. Если он заплатил купюрой в пятьдесят тысяч рупий, полученная сдача составит …" },
    { number: 13, type: "essay", content: "Температура в Москве составляет 11°C. Во время снегопада температура понижается на 4°C каждые 15 минут. Какая температура будет в городе через 1 час снегопада? …" },
    { number: 14, type: "essay", content: "Операция «*» означает умножить первое число на удвоенное второе число, а затем прибавить к результату второе число. Результат 5 * 3 равен …" },
    { number: 15, type: "essay", content: "Операция «#» означает умножить первое число на второе, а затем вычесть из результата удвоенное второе число. Результат 5 # -4 равен …" },
  ],
};

const OperasiCampuranPage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage) ?? "id";
  const questions: Question[] = [...MATH_QUESTIONS, ...pickLang(ESSAY_QUESTIONS_BY_LANG, language)].sort((a, b) => a.number - b.number);

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-accent mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t('practice.bilanganBulat.pageTitles.operasiCampuran')}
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
                  {q.type === "math" ? (
                    <div className="text-white">
                      <InlineMath math={q.math!} />
                    </div>
                  ) : (
                    <p className="font-body text-sm text-white whitespace-pre-line">{q.content}</p>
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

export default OperasiCampuranPage;
