
import { materiData } from './materiData';
import { rumahAdatModules } from './rumahAdatContent';
import { pakaianAdatModules } from './pakaianAdatContent';
import { kulinerModules } from './kulinerContent';
import { tariMusikModules } from './tariMusikContent';
import { ceritaRakyatModules } from './ceritaRakyatContent';

// Aktifkan setelah senjataContent.js tersedia
// import { senjataModules } from './senjataContent';

const detailedModules = {
  ...rumahAdatModules,
  ...pakaianAdatModules,
  ...kulinerModules,
  ...tariMusikModules,
  ...ceritaRakyatModules,
  // ...senjataModules,
};

export function getModuleDetail(temaId, modulId) {
  const category =
    materiData[temaId] || materiData['rumah-adat'];

  const moduleSummary =
    category.modules.find((m) => m.id === modulId) ||
    category.modules[0];

  if (detailedModules[moduleSummary.id]) {
    return {
      category,
      module: moduleSummary,
      ...detailedModules[moduleSummary.id],
    };
  }

  return {
    category,
    module: moduleSummary,

    subtitle: `${category.badgeLabel} • ${moduleSummary.location}`,

    readTime: '5 menit',

    chapters: [
      {
        heading: `Mengenal ${moduleSummary.title}`,

        content: `${moduleSummary.summary}

Warisan budaya ini tumbuh dan berkembang di wilayah ${moduleSummary.location}, menjadi bagian penting dari identitas masyarakat Sumatera Selatan.`,

        highlight: `${moduleSummary.title} mencerminkan nilai gotong royong, estetika lokal, serta kearifan Wong Kito dalam menjaga tradisi leluhur.`,
      },
    ],

    glossary: [
      {
        term: moduleSummary.tagBottom,

        meaning: `Ciri utama yang melekat pada ${moduleSummary.title} di kawasan ${moduleSummary.location}.`,
      },
    ],

    funFact: `${moduleSummary.title} merupakan salah satu warisan budaya kebanggaan dari ${moduleSummary.location} di Sumatera Selatan.`,

    miniQuiz: {
      question: `Dari daerah mana warisan budaya ${moduleSummary.title} berasal?`,

      options: [
        moduleSummary.location,
        'Pesisir Utara Jawa',
        'Dataran Tinggi Toraja',
      ],

      answerIndex: 0,

      explanation: `Tepat! ${moduleSummary.title} merupakan warisan budaya khas dari ${moduleSummary.location}, Sumatera Selatan.`,
    },
  };
}
