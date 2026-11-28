/**
 * Single source of truth for the work index.
 * Add a project here and it appears on /works, on the home page (if featured)
 * and gets its own /works/:slug page.
 *
 * Links are intentionally `null` until a real URL exists. The UI renders a
 * clearly marked TODO instead of inventing one.
 */

export type Category = "وب" | "پایتون" | "امنیت" | "ابزار";

export type ProjectStatus = "live" | "archived" | "private";

export type PlateVariant =
  | "grid"
  | "orbit"
  | "bars"
  | "terminal"
  | "map"
  | "chat"
  | "stack";

export interface ProjectSection {
  label: string;
  paragraphs: string[];
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  latin: string;
  tagline: string;
  summary: string;
  problem: string;
  role: string;
  year: string;
  status: ProjectStatus;
  categories: Category[];
  tags: string[];
  /** TODO: set a real URL when it is public. */
  liveUrl: string | null;
  /** TODO: set a real repository URL when it is public. */
  repoUrl: string | null;
  plate: PlateVariant;
  featured: boolean;
  facts: ProjectFact[];
  sections: ProjectSection[];
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "فعال",
  archived: "آرشیو",
  private: "خصوصی",
};

export const CATEGORIES: Category[] = ["وب", "پایتون", "امنیت", "ابزار"];

export const LINKS = {
  email: "radmanv93@gmail.com",
  github: "https://github.com/Smiley-Jester",
  /** TODO: replace with the real résumé file (PDF, one page). */
  cv: "/cv.pdf",
  /** TODO: set the production origin, e.g. https://example.com */
  site: "",
};

export const projects: Project[] = [
  {
    slug: "nightshift",
    title: "نایت‌شیفت",
    latin: "Nightshift",
    tagline: "نقشه راه امنیت سایبری، دوزبانه و مرحله‌به‌مرحله.",
    summary:
      "۱۴ درس در قالب یک مسیر ۱۲ هفته‌ای، با پیگیری پیشرفت و رابط فارسی و انگلیسی.",
    problem:
      "کسی که از صفر وارد امنیت می‌شود با فهرست بلندی از اصطلاح و ابزار روبه‌روست و معمولاً نمی‌داند قدم بعدی چیست.",
    role: "طراحی و توسعه، تنها",
    year: "۱۴۰۴",
    status: "live",
    categories: ["امنیت", "وب"],
    tags: ["React", "آموزش", "امنیت"],
    liveUrl: null,
    repoUrl: null,
    plate: "map",
    featured: true,
    facts: [
      { label: "درس", value: "۱۴" },
      { label: "هفته", value: "۱۲" },
      { label: "زبان", value: "۲" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "منابع امنیتی پراکنده‌اند: یک ویدیو اینجا، یک مخزن آنجا، یک مقاله که سه سال پیش نوشته شده. تازه‌کار مسیر را گم می‌کند، وسط راه رها می‌کند و بعد فکر می‌کند موضوع برایش ساخته نشده.",
          "هدف این بود که یک مسیر واحد وجود داشته باشد: بدانی کجایی، چه چیزی را پشت سر گذاشته‌ای و هفته‌ی بعد چه کاری داری.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "۱۴ درس را به ترتیب وابستگی چیدم، نه به ترتیب محبوبیت. هر درس یک مفهوم، یک تمرین کوتاه و یک معیار پایان دارد؛ تا وقتی معیار برآورده نشود، درس بعدی باز نمی‌شود.",
          "مسیر ۱۲ هفته‌ای است و رابط دو زبانه: متن فارسی و انگلیسی در یک ساختار داده، پس هر دو نسخه همیشه هم‌زمان به‌روز می‌شوند. پیشرفت در مرورگر ذخیره می‌شود و حساب کاربری لازم نیست.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "React با TypeScript، مسیریابی سمت کلاینت و ذخیره‌سازی محلی برای پیشرفت. محتوای درس‌ها از داده جدا شده تا ویرایش متن، کد را دست نزند.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "نتیجه یک نقشه‌ی خواناست: کاربر همیشه می‌داند کجاست و قدم بعدی چیست. مهم‌تر از تعداد درس‌ها، این بود که ترتیبشان قابل دفاع باشد.",
        ],
      },
    ],
  },
  {
    slug: "rachem",
    title: "راچم",
    latin: "Rachem",
    tagline: "آزمایشگاه شیمی تعاملی که آفلاین هم کار می‌کند.",
    summary:
      "اپ تک‌صفحه‌ای ۳۱۵ کیلوبایتی برای شبیه‌سازی واکنش‌ها، با service worker و کارکرد کامل بدون شبکه.",
    problem:
      "شبیه‌سازی‌های آموزشی معمولاً یا به نصب نیاز دارند یا به اینترنت پرسرعت؛ در کلاس با اتصال ضعیف، همین دو مورد کافی است تا درس بخوابد.",
    role: "طراحی، توسعه و محتوا",
    year: "۱۴۰۴",
    status: "live",
    categories: ["وب", "ابزار"],
    tags: ["HTML", "شیمی", "PWA"],
    liveUrl: null,
    repoUrl: null,
    plate: "orbit",
    featured: true,
    facts: [
      { label: "حجم", value: "۳۱۵KB" },
      { label: "سرور", value: "۰" },
      { label: "زبان", value: "۲" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "برای درس شیمی، نمایش واکنش روی تخته کافی نیست؛ دانش‌آموز باید ببیند چه اتفاقی می‌افتد. ابزارهای موجود سنگین بودند و در شبکه‌ی مدرسه باز نمی‌شدند.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "همه‌چیز در یک صفحه ماند: واکنش‌ها از داده‌ی محلی خوانده می‌شوند و محاسبات در مرورگر انجام می‌شود. هیچ درخواستی به سرور وجود ندارد، پس کندی شبکه روی تجربه اثر ندارد.",
          "یک service worker فایل‌ها را کش می‌کند؛ بعد از اولین بازدید، برنامه آفلاین هم کامل کار می‌کند. کل بسته ۳۱۵ کیلوبایت است تا روی اتصال ضعیف هم در چند ثانیه باز شود.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "HTML، CSS و جاوااسکریپت بدون فریم‌ورک؛ محتوای دوزبانه و یک لایه‌ی نازک برای شبیه‌سازی. PWA برای نصب روی گوشی و تخته‌ی هوشمند.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "برنامه در کلاس بدون اینترنت باز می‌شود و بین زبان‌ها جابه‌جا می‌شود، بدون بارگذاری دوباره. محدودیت اصلی، دقت علمی شبیه‌سازی است؛ به همین دلیل هر واکنش با منبعش برچسب خورده.",
        ],
      },
    ],
  },
  {
    slug: "studyflow",
    title: "استادی‌فلو",
    latin: "StudyFlow",
    tagline: "برنامه‌ریز مطالعه‌ی فارسی، برای ادامه‌دادن نه شروع‌کردن.",
    summary:
      "پلنر هفتگی با جلسه‌های کوتاه و مرور فاصله‌دار؛ نصب‌شدنی روی گوشی و بدون حساب کاربری.",
    problem:
      "بیشتر برنامه‌های مطالعه یک تقویم شلوغ می‌سازند که دو هفته بعد رها می‌شود؛ مشکل معمولاً کمبود انگیزه نیست، زیادی جزئیات است.",
    role: "طراحی و توسعه",
    year: "۱۴۰۳",
    status: "live",
    categories: ["وب", "ابزار"],
    tags: ["PWA", "بهره‌وری"],
    liveUrl: null,
    repoUrl: null,
    plate: "bars",
    featured: true,
    facts: [
      { label: "نما", value: "۱" },
      { label: "حساب", value: "۰" },
      { label: "نصب", value: "PWA" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "برنامه‌ریزی مطالعه در عمل به ساختن یک جدول زیبا تبدیل می‌شود که با اولین روز خراب، کنار گذاشته می‌شود. ابزار باید از خراب‌شدن یک روز جان سالم به در ببرد.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "فقط یک نما وجود دارد: هفته‌ی جاری. جلسه‌ها کوتاه‌اند و مرور فاصله‌دار خودکار پیشنهاد می‌شود؛ اگر یک روز از دست برود، بقیه‌ی هفته دوباره چیده می‌شود، نه اینکه از صفر شروع شود.",
          "همه‌چیز روی دستگاه می‌ماند. نه ثبت‌نام، نه سرور، نه همگام‌سازی اجباری.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "وب اپ نصب‌شدنی با ذخیره‌سازی محلی، رابط راست‌به‌چپ و اعداد فارسی. سبک نگه داشته شده تا روی گوشی‌های قدیمی هم روان باشد.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "کمتر شلوغ، بیشتر قابل ادامه. تصمیم مهم این بود که نرم‌افزار به‌جای یادآوری وظایف، هزینه‌ی شروع دوباره را کم کند.",
        ],
      },
    ],
  },
  {
    slug: "entraspray",
    title: "انترااسپری",
    latin: "Entraspray",
    tagline: "بازنویسی MSOLSpray با پایتون؛ همان رفتار، ساختار خوانا.",
    summary:
      "انتقال یک اسکریپت تک‌فایلی پاورشل به پایتون، با جداکردن احراز هویت، تلاش مجدد و خروجی.",
    problem:
      "نسخه‌ی اصلی MSOLSpray یک اسکریپت پاورشل تک‌فایلی است؛ دنبال‌کردن جریان کنترل و اضافه‌کردن قابلیت در آن زمان‌بر می‌شود.",
    role: "بازنویسی و تست",
    year: "۱۴۰۳",
    status: "archived",
    categories: ["پایتون", "امنیت"],
    tags: ["Python", "امنیت", "CLI"],
    liveUrl: null,
    repoUrl: null,
    plate: "terminal",
    featured: false,
    facts: [
      { label: "زبان", value: "Python" },
      { label: "دمو", value: "—" },
      { label: "وضعیت", value: "آرشیو" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "هدف یادگیری بود، نه ساخت ابزار تازه. می‌خواستم بفهمم این اسکریپت دقیقاً چه می‌کند و چرا در برابر خطاهای شبکه این‌طور رفتار می‌کند؛ خواندن یک فایل ۸۰۰ خطی پاورشل برای این کار کافی نبود.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "منطق را به پایتون منتقل کردم و آن را به بخش‌های کوچک شکستم: ورودی و اعتبارسنجی، احراز هویت، مدیریت تلاش مجدد، و خروجی. رفتار عوض نشد؛ فقط ساختار عوض شد.",
          "هر بخش تست جداگانه دارد، از جمله تست‌هایی که پاسخ‌های خطای سرور را شبیه‌سازی می‌کنند. هیچ حساب واقعی در تست‌ها استفاده نشده.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "پایتون با کتابخانه‌ی استاندارد تا جای ممکن، رابط خط فرمان ساده و خروجی قابل خواندن برای خط لوله. عمداً وابستگی کم است تا اجرا روی هر ماشینی ساده بماند.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "کد کوتاه‌تر، قابل تست و قابل توضیح. این پروژه آرشیو شده چون هدفش یادگیری بود، نه نگهداری بلندمدت؛ دموی زنده هم ندارد.",
        ],
      },
    ],
  },
  {
    slug: "cyber-roadmap",
    title: "نقشه راه سایبری",
    latin: "Cyber Roadmap",
    tagline: "یک صفحه، یک مسیر؛ راهنمای شروع امنیت به فارسی.",
    summary:
      "نسخه‌ی فشرده و فارسی مسیر یادگیری امنیت، بدون ثبت‌نام و بدون شاخ‌وبرگ.",
    problem:
      "کسی که فقط می‌خواهد بداند «از کجا شروع کنم؟» معمولاً با یک صفحه‌ی طولانی و پنجاه لینک روبه‌رو می‌شود.",
    role: "نویسنده و توسعه‌دهنده",
    year: "۱۴۰۴",
    status: "live",
    categories: ["امنیت", "وب"],
    tags: ["HTML", "امنیت", "آموزش"],
    liveUrl: null,
    repoUrl: null,
    plate: "grid",
    featured: false,
    facts: [
      { label: "صفحه", value: "۱" },
      { label: "ثبت‌نام", value: "۰" },
      { label: "زبان", value: "فا" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "فهرست‌های بلند از ابزار، شروع را سخت‌تر می‌کنند. آدم تازه‌کار نمی‌داند کدام سه مورد را اول بردارد و کدام‌ها بعداً به کار می‌آیند.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "مسیر را به چند مرحله تقسیم کردم و برای هر مرحله یک هدف مشخص گذاشتم: چه چیزی باید بلد باشی تا مرحله‌ی بعد معنی داشته باشد. لینک‌ها کم و دست‌چین‌شده‌اند.",
          "نسخه‌ی فشرده است و به‌عمد بدون حساب کاربری؛ صفحه در یک نشست خوانده می‌شود.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "HTML و CSS ساده با تایپوگرافی فارسی، بدون فریم‌ورک. سرعت بارگذاری اولویت اول بود.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "یک صفحه که می‌شود در پنج دقیقه خواند و بعدش تصمیم گرفت. نسخه‌ی کامل و درس‌به‌درس همین مسیر، پروژه‌ی نایت‌شیفت است.",
        ],
      },
    ],
  },
  {
    slug: "telegram-bot",
    title: "ربات تلگرام",
    latin: "Telegram Bot",
    tagline: "دستیار کوچک تلگرام برای کارهای تکراری روزمره.",
    summary:
      "ربات پایتونی سبک که روی یک سرور ارزان اجرا می‌شود و چند کار ثابت را انجام می‌دهد.",
    problem:
      "بعضی کارها آن‌قدر کوچک‌اند که باز کردن یک برنامه برایشان بی‌معنی است، اما هر روز تکرار می‌شوند.",
    role: "توسعه",
    year: "۱۴۰۳",
    status: "private",
    categories: ["پایتون", "ابزار"],
    tags: ["Python", "تلگرام", "ابزار"],
    liveUrl: null,
    repoUrl: null,
    plate: "chat",
    featured: false,
    facts: [
      { label: "زبان", value: "Python" },
      { label: "دستور", value: "کم" },
      { label: "وضعیت", value: "خصوصی" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "ابزارهای بزرگ برای کارهای کوچک مناسب نیستند. چیزی لازم بود که در همان جایی که هستم کار کند و راه‌اندازی نداشته باشد.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "ربات را با کمترین وابستگی نوشتم: چند دستور ثابت، پاسخ‌های کوتاه و پیکربندی از متغیرهای محیطی. عمداً هیچ پایگاه داده‌ای ندارد تا نگهداری‌اش صفر باشد.",
          "چون برای استفاده‌ی شخصی است، عمومی نیست و لینک عمومی هم ندارد.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "پایتون، API رسمی تلگرام و یک سرویس کوچک برای اجرای دائمی. لاگ‌ها کوتاه‌اند تا دیسک پر نشود.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "کارهای تکراری از روز حذف شدند و ربات بعد از ماه‌ها هنوز بدون نگهداری کار می‌کند. ارزش اصلی‌اش سادگی است، نه قابلیت‌ها.",
        ],
      },
    ],
  },
  {
    slug: "summarizer",
    title: "خلاصه‌ساز",
    latin: "Summarizer",
    tagline: "مقاله‌ی بلند را بده، خلاصه‌ی خوانا بگیر.",
    summary:
      "وب‌اپ Next.js با Supabase برای ذخیره‌ی خلاصه‌ها و تاریخچه‌ی کوتاه.",
    problem:
      "مقاله‌های بلند معمولاً ذخیره می‌شوند و هرگز خوانده نمی‌شوند؛ خواندن کامل هم برای تصمیم‌گرفتن لازم نیست.",
    role: "توسعه",
    year: "۱۴۰۴",
    status: "private",
    categories: ["وب", "ابزار"],
    tags: ["Next.js", "Supabase", "ابزار"],
    liveUrl: null,
    repoUrl: null,
    plate: "stack",
    featured: false,
    facts: [
      { label: "فریم‌ورک", value: "Next.js" },
      { label: "داده", value: "Supabase" },
      { label: "وضعیت", value: "خصوصی" },
    ],
    sections: [
      {
        label: "مسئله",
        paragraphs: [
          "می‌خواستم قبل از خواندن یک مقاله‌ی طولانی بدانم ارزش وقت گذاشتن دارد یا نه، و بعداً بتوانم به خلاصه‌ها برگردم.",
        ],
      },
      {
        label: "رویکرد",
        paragraphs: [
          "متن ورودی در سمت سرور پردازش می‌شود و خلاصه با ساختار ثابت برمی‌گردد: ایده‌ی اصلی، سه نکته و یک جمله‌ی نتیجه. خلاصه‌ها در Supabase ذخیره می‌شوند تا تاریخچه‌ی کوتاهی داشته باشم.",
          "احراز هویت ساده است و کلیدهای سرویس فقط سمت سرور می‌مانند.",
        ],
      },
      {
        label: "تکنولوژی",
        paragraphs: [
          "Next.js با مسیرهای سمت سرور، Supabase برای ذخیره‌سازی و احراز هویت، و رابط فارسی راست‌به‌چپ.",
        ],
      },
      {
        label: "نتیجه",
        paragraphs: [
          "خواندن خلاصه‌ها سریع‌تر از بازکردن مقاله‌ها شد و تصمیم «بخوانم یا نه» چند ثانیه گرفت. پروژه شخصی است و نسخه‌ی عمومی ندارد.",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  const next = projects[(index + 1) % projects.length];
  return next ?? projects[0]!;
}

export const featuredProjects = projects.filter((project) => project.featured);
