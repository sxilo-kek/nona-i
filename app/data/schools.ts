export type School = {
  slug: string;
  name: string;
  nameEn: string;
  nameZh: string;
  city: string;
  province: string;
  type: string;
  location: string;
  description: string;
  programs: string[];
  tuition: string;
  scholarship?: string;
  requirements: {
    age: string;
    gpa?: string;
    health?: string;
    other?: string[];
  };
  highlight: string;
  image: string;
  gallery: string[];
  features: string[];
};

export const schools: School[] = [
  {
    slug: "liming-vocational-university",
    name: "Liming Мэргэжлийн Их Сургууль",
    nameEn: "Liming Vocational University",
    nameZh: "黎明职业大学",
    city: "Чюаньжоу",
    province: "Фүжянь муж",
    type: "Мэргэжлийн их сургууль",
    location:
      "БНХАУ-ын Фүжянь мужийн Чюаньжоу хотод байрладаг. Энэ хот нь далайн эргийн, эдийн засаг хөгжсөн бүс нутаг юм.",
    description:
      "Liming Vocational University нь практикт суурилсан сургалтаараа онцлог мэргэжлийн их сургууль. Үйлдвэрлэл, компаниудтай хамтарсан хөтөлбөрөөр оюутнуудаа бэлтгэдэг.",
    programs: [
      "Хятад хэлний урьдчилсан курс",
      "Мэргэжлийн бакалавр",
      "Үйлдвэрлэлийн дадлага",
      "Компанитай хамтарсан хөтөлбөр",
    ],
    tuition: "1 жилийн сургалтын төлбөр + дотуур байрны төлбөр үнэгүй (тэтгэлэгт)",
    scholarship: "1 жилийн сургалтын төлбөр + дотуур байрны төлбөр бүрэн үнэгүй",
    requirements: {
      age: "17–35 нас",
      gpa: "Голч дүн 80 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
    },
    highlight: "Тэтгэлэгт элсэх боломжтой, далайн эргийн хот",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541339907198-e08756dedf88?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "Практикт суурилсан сургалт",
      "Үйлдвэрлэлийн компанитай хамтран ажилладаг",
      "Далайн эргийн амьдрах нөхцөл сайтай",
      "Бүрэн тэтгэлэгт элсэх боломж",
    ],
  },
  {
    slug: "beijing-language-culture-university",
    name: "Бээжингийн Хэл Соёлын Их Сургууль",
    nameEn: "Beijing Language and Culture University",
    nameZh: "北京语言大学",
    city: "Бээжин",
    province: "Бээжин хот",
    type: "Хятад хэлний тусгай сургууль",
    location:
      "БНХАУ-ын нийслэл Бээжин хотын Хайдянь дүүрэгт байрладаг. Дэлхийн оюутнууд хятад хэл сурдаг хамгийн алдартай сургууль.",
    description:
      "Хятад хэл сургах чиглэлээр дэлхийд танигдсан их сургууль. Олон улсын оюутнууд HSK шалгалтанд бэлтгэгдэж, хятад соёл, хэлний гүнзгий мэдлэг эзэмшдэг.",
    programs: ["HSK бэлтгэл", "1 жилийн хэлний курс", "Бакалавр", "Магистр"],
    tuition: "¥18,000 – ¥28,000 / жил",
    requirements: {
      age: "16+ нас",
      gpa: "Голч дүн 75 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
    },
    highlight: "Хятад хэл сургах хамгийн алдартай сургууль",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "Дэлхийн 180+ улсаас оюутан суралцдаг",
      "HSK шалгалтын албан ёсны төв",
      "Олон улсын орчин, соёл солилцоо",
      "Бээжин хотын төвд ойрхон байршил",
    ],
  },
  {
    slug: "fudan-university",
    name: "Фудань Их Сургууль",
    nameEn: "Fudan University",
    nameZh: "复旦大学",
    city: "Шанхай",
    province: "Шанхай хот",
    type: "Тэргүүлэгч их сургууль",
    location:
      "БНХАУ-ын Шанхай хотын Янпу дүүрэгт байрладаг. Шанхай нь Хятадын санхүү, худалдааны төв хот юм.",
    description:
      "Хятадын шилдэг их сургуулиудын нэг. Хятад хэл, ухаан зүй, эдийн засаг, эмнэлгийн чиглэлээр олон улсын хөтөлбөрүүдтэй.",
    programs: ["Хятад хэл + мэргэжил", "Бакалавр", "Магистр", "Доктор"],
    tuition: "¥26,000 – ¥40,000 / жил",
    scholarship: "Шилдэг оюутнуудад хэсэгчилсэн тэтгэлэг олгодог",
    requirements: {
      age: "18+ нас",
      gpa: "Голч дүн 80 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
    },
    highlight: "Шанхай хотын шилдэг их сургууль",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf88?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541339907198-e08756dedf88?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "C9 League-ийн гишүүн сургууль",
      "Олон улсын хамтын ажиллагаа өргөн",
      "Шанхай хотын амьдрах чанар өндөр",
      "Ажил олголтын боломж сайтай",
    ],
  },
  {
    slug: "tsinghua-university",
    name: "Цинхуа Их Сургууль",
    nameEn: "Tsinghua University",
    nameZh: "清华大学",
    city: "Бээжин",
    province: "Бээжин хот",
    type: "Дэлхийн түвшний их сургууль",
    location:
      "БНХАУ-ын нийслэл Бээжин хотын Хайдянь дүүрэгт, Цинхуа сургуулийн төвд байрладаг.",
    description:
      "Дэлхийн эхний 20-д багтдаг шилдэг их сургууль. Инженер, технологи, удирдлага, хятад хэлний олон улсын хөтөлбөрүүдтэй.",
    programs: ["Хятад хэлний зуны сургалт", "Бакалавр", "Магистр", "Доктор"],
    tuition: "¥30,000 – ¥50,000 / жил",
    requirements: {
      age: "18+ нас",
      gpa: "Голч дүн 85 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
      other: ["HSK 4-5 түвшний шаардлага байж болно"],
    },
    highlight: "Дэлхийн эхний 20-д багтдаг их сургууль",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "Дэлхийн хэмжээний судалгааны их сургууль",
      "C9 League-ийн тэргүүлэгч",
      "Олон улсын оюутны нийгэмлэг хүчтэй",
      "Технологийн чиглэлээр онцлог",
    ],
  },
  {
    slug: "shanghai-jiao-tong-university",
    name: "Шанхай Жяо Тун Их Сургууль",
    nameEn: "Shanghai Jiao Tong University",
    nameZh: "上海交通大学",
    city: "Шанхай",
    province: "Шанхай хот",
    type: "Инженер, бизнес чиглэл",
    location:
      "БНХАУ-ын Шанхай хотын Сюйхуй дүүрэгт байрладаг. Шанхай хотын төв хэсэгт ойрхон.",
    description:
      "Инженер, шинжлэх ухаан, эмнэлэг, бизнесийн чиглэлээр алдартай их сургууль. Хятад хэлний урьдчилсан курс, олон улсын хөтөлбөрүүдтэй.",
    programs: ["Хятад хэлний урьдчилсан курс", "Бакалавр", "Магистр"],
    tuition: "¥24,000 – ¥38,000 / жил",
    requirements: {
      age: "17+ нас",
      gpa: "Голч дүн 78 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
    },
    highlight: "Шинжлэх ухаан, технологийн чиглэлээр хүчтэй",
    image:
      "https://images.unsplash.com/photo-1571260899304-425eee4c76de?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1571260899304-425eee4c76de?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541339907198-e08756dedf88?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "Инженерийн чиглэлээр дэлхийд танигдсан",
      "Шанхай хотын ажлын байрны боломж өргөн",
      "Олон улсын хамтын ажиллагаа",
      "Сүүлийн үеийн лаборатори, төхөөрөмж",
    ],
  },
  {
    slug: "nanjing-university",
    name: "Нанжин Их Сургууль",
    nameEn: "Nanjing University",
    nameZh: "南京大学",
    city: "Нанжин",
    province: "Жянсу муж",
    type: "Түүхэн их сургууль",
    location:
      "БНХАУ-ын Жянсу мужийн Нанжин хотод байрладаг. 120+ жилийн түүхтэй, түүхэн хотын төвд оршдог.",
    description:
      "Хятадын хамгийн эртний их сургуулиудын нэг. Ухаан зүй, түүх, хятад хэл, олон улсын харилцааны чиглэлээр хүчтэй.",
    programs: ["Хятад хэлний 1 жил", "Бакалавр", "Магистр"],
    tuition: "¥20,000 – ¥32,000 / жил",
    scholarship: "Олон улсын оюутнуудад тэтгэлэгийн боломжтой",
    requirements: {
      age: "16+ нас",
      gpa: "Голч дүн 75 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
    },
    highlight: "Амьдралын зардал харьцангуй хямд хот",
    image:
      "https://images.unsplash.com/photo-1607237138185-eedd9c632b0f?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607237138185-eedd9c632b0f?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "120+ жилийн түүхтэй",
      "Амьдралын зардал Бээжин, Шанхаиас хямд",
      "Түүхэн хотын соёл, амьдрал",
      "C9 League-ийн гишүүн",
    ],
  },
  {
    slug: "sun-yat-sen-university",
    name: "Гуанжоу Их Сургууль",
    nameEn: "Sun Yat-sen University",
    nameZh: "中山大学",
    city: "Гуанжоу",
    province: "Гуандун муж",
    type: "Олон салбартай их сургууль",
    location:
      "БНХАУ-ын Гуандун мужийн Гуанжоу хотод байрладаг. Өмнөд Хятадын эдийн засгийн чухал төв хот.",
    description:
      "Эмнэлэг, бизнес, хууль зүй, хятад хэлний олон улсын хөтөлбөрүүдтэй. Өмнөд Хятадын ажлын байр, бизнесийн боломж их.",
    programs: ["Хятад хэл + соёл", "Бакалавр", "Магистр"],
    tuition: "¥22,000 – ¥35,000 / жил",
    requirements: {
      age: "17+ нас",
      gpa: "Голч дүн 78 ба түүнээс дээш",
      health: "Эрүүл мэндийн асуудалгүй байх",
    },
    highlight: "Өмнөд Хятадын эдийн засгийн төв",
    image:
      "https://images.unsplash.com/photo-1580584126903-c17d4184a690?w=1200&h=800&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580584126903-c17d4184a690?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541339907198-e08756dedf88?w=800&h=600&fit=crop&q=80",
    ],
    features: [
      "Өмнөд Хятадын эдийн засгийн төвд байрладаг",
      "Эмнэлэг, бизнесийн чиглэл хүчтэй",
      "Дулаан уур амьсгал",
      "Гуанжоу-Шэньжэнь-Хонконгийн бүс нутаг",
    ],
  },
];

export function getSchoolBySlug(slug: string): School | undefined {
  return schools.find((s) => s.slug === slug);
}

export function getAllSchoolSlugs(): string[] {
  return schools.map((s) => s.slug);
}
