/*
  Shared content for /team/ (English) and /team/ar/ (Arabic).
  Every text field is { en, ar }. Images live in /team/assets/work/ and /assets/results/.
*/
window.TEAM_DATA = {
  /* ---------- Results ---------- */
  results: [
    /* Organic: content & social media (Ebrahim) */
    {
      type: "organic",
      brand: { en: "Abq Al-Hadaya", ar: "عبق الهدايا" },
      sector: { en: "Flowers & gifts · Riyadh", ar: "ورد وهدايا · الرياض" },
      platform: "Instagram + TikTok",
      period: { en: "First month", ar: "أول شهر" },
      hero: { value: 1252656, label: { en: "Instagram views in 30 days", ar: "مشاهدة على إنستجرام في 30 يوم" } },
      metrics: [
        { v: "868K", l: { en: "Unique viewers", ar: "مشاهد مختلف" } },
        { v: "187,976", l: { en: "Interactions", ar: "تفاعل" } },
        { v: "96.9%", l: { en: "From non-followers", ar: "من غير المتابعين" } },
        { v: "130.4K", l: { en: "TikTok views", ar: "مشاهدة تيك توك" } }
      ],
      note: { en: "Interactive, share-first content in our very first month on the account.", ar: "محتوى تفاعلي مبني على المشاركة، من أول شهر لينا على الحساب." },
      shots: ["/assets/results/abq-alhadaya-instagram-30d.jpg", "/assets/results/abq-alhadaya-tiktok-28d.jpg"]
    },
    {
      type: "organic",
      brand: { en: "Marketing Agency (KSA)", ar: "وكالة تسويق (السعودية)" },
      sector: { en: "Content for social creatives", ar: "صناعة محتوى للكرييتيفز" },
      platform: "Facebook",
      period: { en: "90 days", ar: "90 يوم" },
      hero: { value: 7.7, decimals: 1, suffix: "M", label: { en: "Views from ONE video", ar: "مشاهدة من فيديو واحد" } },
      metrics: [
        { v: "4.3M", l: { en: "Unique viewers", ar: "مشاهد مختلف" } },
        { v: "1", l: { en: "Video", ar: "فيديو" } }
      ],
      note: { en: "Idea, hook and script built around what makes people stop and watch.", ar: "فكرة وهوك وسكريبت مبنيين على اللي بيوقّف الناس ويخليهم يكملوا." },
      shots: ["/assets/results/marketing-agency-video.jpg"]
    },
    {
      type: "organic",
      brand: { en: "Easy City", ar: "إيزي سيتي" },
      sector: { en: "Delivery & e-commerce app", ar: "تطبيق توصيل وتجارة إلكترونية" },
      platform: "Facebook + TikTok",
      period: { en: "90 days", ar: "90 يوم" },
      hero: { value: 6.6, decimals: 1, suffix: "M", label: { en: "Organic views", ar: "مشاهدة أورجانيك" } },
      metrics: [
        { v: "3.4M", l: { en: "TikTok views", ar: "مشاهدة تيك توك" } },
        { v: "3.2M", l: { en: "Facebook views", ar: "مشاهدة فيسبوك" } },
        { v: "15.9K", l: { en: "Link clicks", ar: "ضغطة على اللينك" } },
        { v: "40+", l: { en: "Merchants / month", ar: "تاجر جديد في الشهر" } }
      ],
      note: { en: "Customer and merchant content for an Egyptian app entering Saudi Arabia.", ar: "محتوى للعملاء والتجار لتطبيق مصري داخل السوق السعودي." },
      shots: ["/assets/results/easy-city-facebook-90d.jpg", "/assets/results/easy-city-tiktok.jpg", "/assets/results/easy-city-facebook-30d.jpg"]
    },
    {
      type: "organic",
      brand: { en: "Maarifat Al-Kholoud School", ar: "مدارس معارف الخلود" },
      sector: { en: "Private school · KSA", ar: "مدرسة خاصة · السعودية" },
      platform: "Facebook",
      period: { en: "28 days", ar: "28 يوم" },
      hero: { value: 449.5, decimals: 1, suffix: "K", label: { en: "Views", ar: "مشاهدة" } },
      metrics: [
        { v: "1.8K", l: { en: "Registration clicks", ar: "ضغطة على التسجيل" } },
        { v: "100%", l: { en: "Class filled", ar: "الفصل اكتمل" } }
      ],
      note: { en: "Registration closed before the deadline.", ar: "التسجيل اتقفل قبل الميعاد." },
      shots: ["/assets/results/maarifat-alkholoud-school.jpg"]
    },
    /* Paid: media buying (Amr) */
    {
      type: "paid",
      brand: { en: "E-commerce store", ar: "متجر إلكتروني" },
      sector: { en: "Snapchat Ads · KSA", ar: "إعلانات سناب شات · السعودية" },
      platform: "Snapchat Ads",
      period: { en: "Jan – Jul 2024", ar: "يناير – يوليو 2024" },
      hero: { value: 24.01, decimals: 2, suffix: "x", label: { en: "Purchase ROAS", ar: "عائد على الإنفاق الإعلاني" } },
      metrics: [
        { v: "$29.4K", l: { en: "Ad spend", ar: "إنفاق إعلاني" } },
        { v: "1,953", l: { en: "Purchases", ar: "عملية شراء" } },
        { v: "20.5M", l: { en: "Impressions", ar: "ظهور" } },
        { v: "202K", l: { en: "Clicks", ar: "ضغطة" } }
      ],
      note: { en: "Every $1 in ads came back as $24 in sales.", ar: "كل دولار اتصرف على الإعلانات رجع 24 دولار مبيعات." },
      shots: ["/team/assets/work/snapchat-roas.webp"]
    },
    {
      type: "paid",
      brand: { en: "Al-Mustaqbal Al-Hadith", ar: "المستقبل الحديث" },
      sector: { en: "Real estate · Lead generation", ar: "عقارات · جمع عملاء محتملين" },
      platform: "Snapchat + Google",
      period: { en: "2024", ar: "2024" },
      hero: { value: 3234, label: { en: "Qualified leads", ar: "عميل محتمل" } },
      metrics: [
        { v: "2,397", l: { en: "Snapchat leads", ar: "ليد من سناب شات" } },
        { v: "837", l: { en: "Google lead forms", ar: "فورم من جوجل" } },
        { v: "6.99%", l: { en: "Google CTR", ar: "نسبة الضغط في جوجل" } },
        { v: "$9.37", l: { en: "Cost per lead", ar: "تكلفة الليد" } }
      ],
      note: { en: "Real-estate buyers delivered straight to the sales team, all year long.", ar: "مشترين عقارات بيوصلوا لفريق المبيعات على مدار السنة." },
      shots: ["/team/assets/work/snapchat-leads.webp", "/team/assets/work/snapchat-leads-table.webp", "/team/assets/work/google-ads.webp", "/team/assets/work/google-ads-2.webp"]
    },
    {
      type: "paid",
      brand: { en: "Salla store", ar: "متجر على سلة" },
      sector: { en: "E-commerce · KSA", ar: "تجارة إلكترونية · السعودية" },
      platform: "Meta + Snapchat",
      period: { en: "June 2024", ar: "يونيو 2024" },
      hero: { value: 2.916, decimals: 3, suffix: "M", prefix: "SAR ", label: { en: "Sales in one month", ar: "مبيعات في شهر واحد" } },
      metrics: [
        { v: "3,517", l: { en: "Orders", ar: "طلب" } },
        { v: "14,359", l: { en: "Store visits", ar: "زيارة للمتجر" } },
        { v: "483K", l: { en: "SAR, another store", ar: "ريال، متجر تاني" } },
        { v: "248K", l: { en: "SAR, another store", ar: "ريال، متجر تاني" } }
      ],
      note: { en: "Real monthly summaries from the stores' Salla dashboards.", ar: "ملخصات شهرية حقيقية من لوحات تحكم سلة." },
      shots: ["/team/assets/work/salla-sales-4.webp", "/team/assets/work/salla-sales-1.webp", "/team/assets/work/salla-sales-2.webp", "/team/assets/work/salla-sales-3.webp"]
    },
    {
      type: "paid",
      brand: { en: "Online store", ar: "متجر أونلاين" },
      sector: { en: "Snapchat Ads · KSA", ar: "إعلانات سناب شات · السعودية" },
      platform: "Snapchat Ads",
      period: { en: "26 days", ar: "26 يوم" },
      hero: { value: 8.93, decimals: 2, suffix: "x", label: { en: "Purchase ROAS", ar: "عائد على الإنفاق الإعلاني" } },
      metrics: [
        { v: "$8,281", l: { en: "Ad spend", ar: "إنفاق إعلاني" } },
        { v: "695", l: { en: "Purchases", ar: "عملية شراء" } },
        { v: "2.4M", l: { en: "Impressions", ar: "ظهور" } },
        { v: "402K", l: { en: "Video views", ar: "مشاهدة فيديو" } }
      ],
      note: { en: "695 orders in under a month from one channel.", ar: "695 طلب في أقل من شهر من قناة واحدة." },
      shots: ["/team/assets/work/snapchat-leads.webp"]
    }
  ],

  /* ---------- Work gallery ---------- */
  work: [
    { img: "nahla-website", cat: "web", m: "sa", c: { en: "Nahla Honey", ar: "نحلة" } },
    { img: "nahla-posts", cat: "design", m: "sa", c: { en: "Nahla Honey", ar: "نحلة" } },
    { img: "nahla-videos", cat: "video", m: "sa", c: { en: "Nahla Honey", ar: "نحلة" } },
    { img: "alaffari-website", cat: "web", m: "sa", c: { en: "Al-Affari Fabrics", ar: "العفاري للأقمشة" } },
    { img: "alaffari-videos", cat: "video", m: "sa", c: { en: "Al-Affari Fabrics", ar: "العفاري للأقمشة" } },
    { img: "atayeb-website", cat: "web", m: "sa", c: { en: "Atayeb Al-Sharq", ar: "أطايب الشرق" } },
    { img: "atayeb-posts", cat: "design", m: "sa", c: { en: "Atayeb Al-Sharq", ar: "أطايب الشرق" } },
    { img: "hrp-website", cat: "web", m: "sa", c: { en: "HRP", ar: "محترفي الموارد البشرية" } },
    { img: "hrp-posts", cat: "design", m: "sa", c: { en: "HRP", ar: "محترفي الموارد البشرية" } },
    { img: "hrp-videos", cat: "video", m: "sa", c: { en: "HRP · Motion graphics", ar: "محترفي الموارد البشرية · موشن جرافيك" } },
    { img: "mustaqbal-website", cat: "web", m: "sa", c: { en: "Al-Mustaqbal Al-Hadith", ar: "المستقبل الحديث" } },
    { img: "mustaqbal-posts", cat: "design", m: "sa", c: { en: "Al-Mustaqbal Al-Hadith", ar: "المستقبل الحديث" } },
    { img: "mustaqbal-videos", cat: "video", m: "sa", c: { en: "Al-Mustaqbal Al-Hadith", ar: "المستقبل الحديث" } },
    { img: "wad-website", cat: "web", m: "sa", c: { en: "Wad Aljaled", ar: "واد الجليد" } },
    { img: "wad-posts", cat: "design", m: "sa", c: { en: "Wad Aljaled", ar: "واد الجليد" } },
    { img: "wad-videos", cat: "video", m: "sa", c: { en: "Wad Aljaled", ar: "واد الجليد" } },
    { img: "jrline-website", cat: "web", m: "sa", c: { en: "JR Line Abayas", ar: "جي آر لاين" } },
    { img: "jrline-posts", cat: "design", m: "sa", c: { en: "JR Line Abayas", ar: "جي آر لاين" } },
    { img: "jrline-videos", cat: "video", m: "sa", c: { en: "JR Line Abayas", ar: "جي آر لاين" } },
    { img: "alquds-videos", cat: "video", m: "eg", c: { en: "Al-Quds Dental", ar: "القدس لطب الأسنان" } },
    { img: "creator-videos", cat: "video", m: "eg", c: { en: "On-camera creator", ar: "صانع محتوى أمام الكاميرا" } },
    { img: "ebtkarat-videos", cat: "video", m: "eg", c: { en: "Ebtkarat Interiors", ar: "ابتكارات للتصميم الداخلي" } },
    { img: "ebtkarat-posts", cat: "design", m: "eg", c: { en: "Ebtkarat Interiors", ar: "ابتكارات للتصميم الداخلي" } },
    { img: "itqan-posts", cat: "design", m: "eg", c: { en: "Itqan Dental Center", ar: "مركز إتقان لطب الأسنان" } },
    { img: "levana-posts", cat: "design", m: "eg", c: { en: "Levana Pharma", ar: "ليفانا فارما" } },
    { img: "panorama-posts", cat: "design", m: "eg", c: { en: "Panorama Skin Care", ar: "بانوراما للجلدية والتجميل" } },
    { img: "snapchat-roas", cat: "ads", m: "sa", c: { en: "Snapchat · 24x ROAS", ar: "سناب شات · عائد 24 ضعف" } },
    { img: "snapchat-leads", cat: "ads", m: "sa", c: { en: "Snapchat · 2,397 leads", ar: "سناب شات · 2,397 ليد" } },
    { img: "google-ads", cat: "ads", m: "sa", c: { en: "Google Ads · 837 leads", ar: "جوجل · 837 ليد" } },
    { img: "ads-egypt-1", cat: "ads", m: "eg", c: { en: "Meta Ads · Egypt", ar: "إعلانات ميتا · مصر" } },
    { img: "ads-ibtisama", cat: "ads", m: "eg", c: { en: "Adwaa Al-Ibtisama · Meta", ar: "أضواء الابتسامة · ميتا" } },
    { img: "salla-sales-4", cat: "sales", m: "sa", c: { en: "SAR 2.9M in a month", ar: "2.9 مليون ريال في شهر" } },
    { img: "salla-sales-1", cat: "sales", m: "sa", c: { en: "Salla store sales", ar: "مبيعات متجر سلة" } },
    { img: "salla-sales-2", cat: "sales", m: "sa", c: { en: "Salla store sales", ar: "مبيعات متجر سلة" } },
    { img: "salla-sales-3", cat: "sales", m: "sa", c: { en: "Salla store sales", ar: "مبيعات متجر سلة" } }
  ],

  /* ---------- Clients ---------- */
  clients: {
    sa: [
      ["Abq Al-Hadaya", "عبق الهدايا"], ["Nahla Honey", "نحلة"], ["Al-Affari", "العفاري"], ["Atayeb Al-Sharq", "أطايب الشرق"],
      ["HRP", "محترفي الموارد البشرية"], ["Al-Mustaqbal Al-Hadith", "المستقبل الحديث"], ["Wad Aljaled", "واد الجليد"], ["JR Line", "جي آر لاين"],
      ["Asal Raghdan", "عسل رغدان"], ["Smart Lens", "العدسة الذكية"], ["Asr Al-Taqniyat", "عصر التقنيات"], ["Maarifat Al-Kholoud", "معارف الخلود"],
      ["Alaa Ali", "آلاء علي"], ["Easy City", "إيزي سيتي"], ["Zikola Agency", "وكالة زيكولا"]
    ],
    eg: [
      ["Al-Quds Dental", "القدس لطب الأسنان"], ["Dr. Ahmed Amin Clinic", "عيادة د. أحمد أمين"], ["Adwaa Al-Ibtisama", "أضواء الابتسامة"],
      ["Itqan Dental Center", "مركز إتقان"], ["Panorama", "بانوراما"], ["Levana Pharma", "ليفانا فارما"], ["Ebtkarat", "ابتكارات"],
      ["Perfect Electronics", "بيرفكت"], ["NPW Nutrition", "عيادة NPW"], ["Wasla", "وصلة"]
    ]
  }
};
