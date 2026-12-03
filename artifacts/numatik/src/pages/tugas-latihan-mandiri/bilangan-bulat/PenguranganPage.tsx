import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { normalizeLanguage, pickLang } from "@/lib/pickLang";
import type { Language } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";

interface Question {
  number: number;
  content: string;
  type: string;
  image?: string;
  imageCaption?: string;
  imageAlt?: string;
}

export const QUESTIONS_BY_LANG: Record<Language, Question[]> = {
  id: [
    {
      number: 1,
      content: `a. Hitunglah hasil pengurangan bilangan berikut ini!\n(i) 7 - 15 dan 15 - 7\n(ii) -12 - 6 dan 6 - (-12)\n(iii) 30 - (-9) dan -9 - 30\nb. Bila x dan y sembarang bilangan bulat, apakah x - y = y - x?\nc. Berdasarkan hasil di atas, apakah pengurangan pada bilangan bulat bersifat komutatif?`,
      type: "essay",
    },
    {
      number: 2,
      content: `Posisi sebuah drone pengintai (A), kapal selam (B), dan terumbu karang (C) berturut-turut adalah 85 m (di atas permukaan laut), -15 m, dan -45 m dari permukaan air laut. Berapa meter selisih ketinggian posisi-posisi berikut?\na. A dengan B\nb. C dengan B\nc. A dengan C`,
      type: "essay",
      image: "/images/drone-kapal-selam.png",
      imageCaption: "Sumber gambar: Bing Image Creator (https://www.bing.com/images/create)",
      imageAlt: "Ilustrasi drone, kapal selam, dan terumbu karang pada ketinggian berbeda",
    },
    {
      number: 3,
      content: `Sederhanakanlah bentuk-bentuk operasi bilangan berikut!\na. 8 - 21 + 15\nb. 14 + (-9) + (-18)\nc. -11 - 32 + 25\nd. 26 + (-14) - (-8)\ne. -22 - (-35) - (-12)\nf. -27 + 18 - (-24)\ng. -9 - 18 - 25\nh. -45 - (-14) + 22`,
      type: "essay",
    },
    {
      number: 4,
      content: `Kecepatan jelajah sebuah pesawat baling-baling pada kondisi udara tenang adalah 250 km/jam. Jika pesawat tersebut terbang melintasi area pegunungan yang memiliki kecepatan hembusan angin 30 km/jam, hitunglah kecepatan aktual pesawat tersebut jika bergerak dengan kondisi berikut:\na. terbang searah dengan dorongan angin,\nb. terbang berlawanan arah dengan dorongan angin (melawan angin).`,
      type: "essay",
    },
    {
      number: 5,
      content: `Pada proses pembuatan baja, lelehan logam cair yang bersuhu 1.250°C didinginkan secara cepat menggunakan cairan pendingin khusus hingga suhunya turun tajam dan mencapai -15°C. Berapa derajatkah perbedaan suhu antara lelehan awal dan setelah didinginkan tersebut?`,
      type: "essay",
    },
  ],
  en: [
    {
      number: 1,
      content: `a. Calculate the result of the following subtractions!\n(i) 7 − 15 and 15 − 7\n(ii) −12 − 6 and 6 − (−12)\n(iii) 30 − (−9) and −9 − 30\nb. If x and y are any integers, is x − y = y − x?\nc. Based on the results above, is subtraction of integers commutative?`,
      type: "essay",
    },
    {
      number: 2,
      content: `The positions of a surveillance drone (A), a submarine (B), and a coral reef (C) are 85 m (above sea level), −15 m, and −45 m from sea level, respectively. How many meters is the difference in altitude between the following positions?\na. A and B\nb. C and B\nc. A and C`,
      type: "essay",
      image: "/images/drone-kapal-selam.png",
      imageCaption: "Image source: Bing Image Creator (https://www.bing.com/images/create)",
      imageAlt: "Illustration of a drone, submarine, and coral reef at different elevations",
    },
    {
      number: 3,
      content: `Simplify the following number operations!\na. 8 − 21 + 15\nb. 14 + (−9) + (−18)\nc. −11 − 32 + 25\nd. 26 + (−14) − (−8)\ne. −22 − (−35) − (−12)\nf. −27 + 18 − (−24)\ng. −9 − 18 − 25\nh. −45 − (−14) + 22`,
      type: "essay",
    },
    {
      number: 4,
      content: `The cruising speed of a propeller aircraft in calm air conditions is 250 km/h. If the aircraft flies over a mountainous area with a wind speed of 30 km/h, calculate the actual speed of the aircraft under the following conditions:\na. flying in the same direction as the wind,\nb. flying against the wind (facing the wind).`,
      type: "essay",
    },
    {
      number: 5,
      content: `During steel production, molten metal at 1,250°C is rapidly cooled using a special coolant until its temperature drops sharply to −15°C. What is the temperature difference between the initial melt and after cooling?`,
      type: "essay",
    },
  ],
  ja: [
    {
      number: 1,
      content: `a. 次の引き算の結果を計算しなさい！\n(i) 7 − 15 と 15 − 7\n(ii) −12 − 6 と 6 − (−12)\n(iii) 30 − (−9) と −9 − 30\nb. x と y が任意の整数のとき、x − y = y − x は成り立つか？\nc. 以上の結果から、整数の引き算は交換法則が成り立つか？`,
      type: "essay",
    },
    {
      number: 2,
      content: `偵察ドローン（A）、潜水艦（B）、サンゴ礁（C）の位置は、それぞれ海面から 85 m（上）、−15 m、−45 m です。次の位置の高度差は何メートルですか？\na. A と B\nb. C と B\nc. A と C`,
      type: "essay",
      image: "/images/drone-kapal-selam.png",
      imageCaption: "画像出典：Bing Image Creator (https://www.bing.com/images/create)",
      imageAlt: "異なる高度にあるドローン、潜水艦、サンゴ礁のイラスト",
    },
    {
      number: 3,
      content: `次の計算を簡単にしなさい！\na. 8 − 21 + 15\nb. 14 + (−9) + (−18)\nc. −11 − 32 + 25\nd. 26 + (−14) − (−8)\ne. −22 − (−35) − (−12)\nf. −27 + 18 − (−24)\ng. −9 − 18 − 25\nh. −45 − (−14) + 22`,
      type: "essay",
    },
    {
      number: 4,
      content: `穏やかな気象条件でのプロペラ機の巡航速度は 250 km/h です。風速 30 km/h の山岳地帯を飛行する場合、次の条件での実際の速度を求めなさい：\na. 風と同じ方向に飛行する場合、\nb. 風と逆方向に飛行する場合（向かい風）。`,
      type: "essay",
    },
    {
      number: 5,
      content: `鉄鋼の製造過程で、1,250℃の溶融金属が特殊な冷却液で急速に冷却され、温度が −15℃まで急降下しました。初期の溶融状態と冷却後の温度差は何度ですか？`,
      type: "essay",
    },
  ],
  "ms-MY": [
    { number: 1, content: `a. Hitung hasil operasi tolak berikut!\n(i) 7 - 15 dan 15 - 7\n(ii) -12 - 6 dan 6 - (-12)\n(iii) 30 - (-9) dan -9 - 30\nb. Jika x dan y ialah sebarang integer, adakah x - y = y - x?\nc. Berdasarkan keputusan di atas, adakah penolakan integer bersifat komutatif?`, type: "essay" },
    { number: 2, content: `Kedudukan sebuah dron pengawasan (A), kapal selam (B), dan terumbu karang (C) masing-masing ialah 85 m (di atas paras laut), -15 m, dan -45 m dari paras laut. Berapa meter beza ketinggian kedudukan berikut?\na. A dengan B\nb. C dengan B\nc. A dengan C`, type: "essay", image: "/images/drone-kapal-selam.png", imageCaption: "Sumber imej: Bing Image Creator (https://www.bing.com/images/create)", imageAlt: "Ilustrasi dron, kapal selam, dan terumbu karang pada kedudukan berbeza" },
    { number: 3, content: `Ringkaskan operasi nombor berikut!\na. 8 - 21 + 15\nb. 14 + (-9) + (-18)\nc. -11 - 32 + 25\nd. 26 + (-14) - (-8)\ne. -22 - (-35) - (-12)\nf. -27 + 18 - (-24)\ng. -9 - 18 - 25\nh. -45 - (-14) + 22`, type: "essay" },
    { number: 4, content: `Kelajuan jelajah sebuah pesawat bersayap kipas dalam keadaan udara tenang ialah 250 km/j. Jika pesawat terbang melintasi kawasan gunung dengan kelajuan angin 30 km/j, hitung kelajuan sebenar pesawat dalam keadaan berikut:\na. terbang searah tiupan angin,\nb. terbang melawan arah angin.`, type: "essay" },
    { number: 5, content: `Semasa menghasilkan keluli, logam cair pada suhu 1.250°C disejukkan dengan cepat menggunakan cecair pendingin khas sehingga suhunya turun dengan mendadak kepada -15°C. Berapakah beza suhu antara leburan awal dan selepas penyejukan?`, type: "essay" },
  ],
  "zh-CN": [
    { number: 1, content: `a. 计算以下减法的结果！\n(i) 7 - 15 和 15 - 7\n(ii) -12 - 6 和 6 - (-12)\n(iii) 30 - (-9) 和 -9 - 30\nb. 如果 x 和 y 是任意整数，x - y = y - x 是否成立？\nc. 根据以上结果，整数减法是否满足交换律？`, type: "essay" },
    { number: 2, content: `侦察无人机（A）、潜艇（B）和珊瑚礁（C）相对于海面的高度分别为85米（海平面以上）、-15米和-45米。下列位置之间的高度差是多少米？\na. A 与 B\nb. C 与 B\nc. A 与 C`, type: "essay", image: "/images/drone-kapal-selam.png", imageCaption: "图片来源：Bing Image Creator (https://www.bing.com/images/create)", imageAlt: "无人机、潜艇和珊瑚礁处于不同高度位置的插图" },
    { number: 3, content: `化简以下整数运算！\na. 8 - 21 + 15\nb. 14 + (-9) + (-18)\nc. -11 - 32 + 25\nd. 26 + (-14) - (-8)\ne. -22 - (-35) - (-12)\nf. -27 + 18 - (-24)\ng. -9 - 18 - 25\nh. -45 - (-14) + 22`, type: "essay" },
    { number: 4, content: `螺旋桨飞机在静风条件下的巡航速度为250千米/小时。如果飞机飞越风速为30千米/小时的山区，计算飞机在以下情况下的实际速度：\na. 顺风飞行，\nb.逆风飞行。`, type: "essay" },
    { number: 5, content: `炼钢过程中，温度为1,250°C的熔融金属用特殊冷却液快速冷却，温度骤降至-15°C。原始熔融金属与冷却后的温度相差多少度？`, type: "essay" },
  ],
  ru: [
    { number: 1, content: `a. Вычислите результаты следующих вычитаний!\n(i) 7 - 15 и 15 - 7\n(ii) -12 - 6 и 6 - (-12)\n(iii) 30 - (-9) и -9 - 30\nb. Если x и y — любые целые числа, верно ли x - y = y - x?\nc. Исходя из результатов, обладает ли вычитание целых чисел переместительным свойством?`, type: "essay" },
    { number: 2, content: `Разведывательный дрон (A), подводная лодка (B) и коралловый риф (C) находятся соответственно на высоте 85 м над уровнем моря, на глубине -15 м и -45 м относительно уровня моря. Чему равна разность высот следующих точек?\na. A и B\nb. C и B\nc. A и C`, type: "essay", image: "/images/drone-kapal-selam.png", imageCaption: "Источник изображения: Bing Image Creator (https://www.bing.com/images/create)", imageAlt: "Схема дрона, подводной лодки и кораллового рифа на разных высотах" },
    { number: 3, content: `Упростите следующие числовые выражения!\na. 8 - 21 + 15\nb. 14 + (-9) + (-18)\nc. -11 - 32 + 25\nd. 26 + (-14) - (-8)\ne. -22 - (-35) - (-12)\nf. -27 + 18 - (-24)\ng. -9 - 18 - 25\nh. -45 - (-14) + 22`, type: "essay" },
    { number: 4, content: `Крейсерская скорость винтового самолёта в штиль составляет 250 км/ч. Если самолёт летит над горным районом при скорости ветра 30 км/ч, вычислите фактическую скорость самолёта:\na. при попутном ветре,\nb. при встречном ветре.`, type: "essay" },
    { number: 5, content: `При выплавке стали расплавленный металл с температурой 1.250°C быстро охлаждают специальной охлаждающей жидкостью до резкого снижения температуры до -15°C. Чему равна разность температур расплава и охлаждённого металла?`, type: "essay" },
  ],
};

const PenguranganPage = () => {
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
          {t('practice.bilanganBulat.pageTitles.pengurangan')}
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
                  {q.image && (
                    <div className="mb-3">
                      <img
                        src={q.image}
                        alt={q.imageAlt}
                        className="rounded-xl w-full max-w-xs mx-auto block object-cover"
                      />
                      {q.imageCaption && (
                        <p className="text-center text-white/40 text-xs mt-1 font-body italic">{q.imageCaption}</p>
                      )}
                    </div>
                  )}
                  <p className="font-body text-sm text-white whitespace-pre-line">{q.content}</p>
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

export default PenguranganPage;
