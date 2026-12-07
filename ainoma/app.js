/**
 * AiNoma Core Application Script
 * Features: Instant Search (Ctrl+K), Theme Switcher, Category Filters, Copy-to-Clipboard with Toast, Mobile Nav
 */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement;

// Theme Persistence & Logo Update
function updateLogo(theme) {
  const isDark = theme === "dark";
  $$(".brand-logo-img, .logo img").forEach(img => {
    const currentSrc = img.getAttribute("src") || "";
    // Detect prefix from current src: '../../', '../', or ''
    const match = currentSrc.match(/^(\.\.\/)+/);
    const prefix = match ? match[0] : "";
    const logoFile = isDark ? "assets/logo-dark.svg" : "assets/logo.svg";
    const targetSrc = prefix + logoFile;
    if (img.getAttribute("src") !== targetSrc) {
      img.src = targetSrc;
    }
    // Fail-safe error handler
    img.onerror = function() {
      if (!this.dataset.retry) {
        this.dataset.retry = "1";
        this.src = isDark ? "/assets/logo-dark.svg" : "/assets/logo.svg";
      }
    };
  });
}

const savedTheme = localStorage.getItem("ainoma-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
  updateLogo(savedTheme);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.dataset.theme = "dark";
  updateLogo("dark");
}

// Listen for system theme changes if user hasn't explicitly chosen
if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", e => {
    if (!localStorage.getItem("ainoma-theme")) {
      const next = e.matches ? "dark" : "light";
      root.dataset.theme = next;
      updateLogo(next);
    }
  });
}

$("#theme")?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("ainoma-theme", next);
  updateLogo(next);
});

// Toast Notification System
window.showToast = function(message) {
  let container = $(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✓</span> <span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

// Clipboard Copy Helper
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".copy-btn");
  if (!btn) return;
  const targetId = btn.dataset.target;
  let text = "";
  if (targetId) {
    const el = document.getElementById(targetId);
    text = el ? el.innerText : "";
  } else {
    const card = btn.closest(".prompt-card");
    const code = card?.querySelector(".prompt-code");
    text = code ? code.innerText : "";
  }
  if (text) {
    navigator.clipboard.writeText(text).then(() => {
      window.showToast("Prompt nusxalandi! Endi ChatGPT yoki Claude'ga qo‘yishingiz mumkin.");
    }).catch(() => {
      window.showToast("Nusxalashda xatolik yuz berdi.");
    });
  }
});

// Search Drawer & Ctrl+K Shortcut
const searchBox = $("#searchbox");
const searchInput = $("#siteSearch");
const searchResultsBox = $("#searchResults");

function openSearch() {
  searchBox?.classList.add("open");
  setTimeout(() => searchInput?.focus(), 60);
}
function closeSearch() {
  searchBox?.classList.remove("open");
}

$("#searchBtn")?.addEventListener("click", () => {
  if (searchBox?.classList.contains("open")) closeSearch();
  else openSearch();
});
$("#closeSearch")?.addEventListener("click", closeSearch);

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (searchBox?.classList.contains("open")) closeSearch();
    else openSearch();
  }
  if (e.key === "Escape" && searchBox?.classList.contains("open")) {
    closeSearch();
  }
});

// Comprehensive Real Search Index
const searchIndex = [
  // Loyiha haqida va Imkoniyatlar
  { t: "O‘zbekistonda AI Imkoniyatlari: Qonunchilik, IT Park 0% Soliq va GPU Grantlari", u: "imkoniyatlar.html", k: "o'zbekiston imkoniyatlar qonun soliq it park 0% sandbox pq-358 strategiya 2030 gpu grant superkompyuter etika startap" },
  { t: "AiNoma Haqida: Missiya, tahririyat tamoyillari va B2B ekspertiza", u: "haqida.html", k: "ainoma haqida loyiha missiya gptify b2b konsalting aloqa tahririyat" },






























































































































































































































  // Yangiliklar & Maqolalar (Verifikatsiya qilingan Sentabr 2026)
  { t: "O'zbekistonda qishloq xo'jaligi sun'iy intellekt bilan kengaymoqda", u: "yangiliklar/agrobanks-digital-and-ai-agriculture-projects-review-2026/", k: "o'zbekistonda qishloq xo'jaligi sun'iy intellekt bilan kengaymoqda texnologiya uzdaily.uz prezident shavkat mirziyoyev agrobankda qishloq xo'jaligini raqamlashtirish, kosmik monitoring va su" },
  { t: "Sun'iy intellekt kriptografik tizimlardagi zaifliklarni aniqladi", u: "yangiliklar/suniy-intellekt-kriptografik-zaifliklarni-aniqladi-2026/", k: "sun'iy intellekt kriptografik tizimlardagi zaifliklarni aniqladi texnologiya anthropic openai va anthropic ilg‘or sun’iy intellekt modellari yordamida internet xavfsizligini ta’minlovchi " },
  { t: "O'zbekistonda sun'iy intellekt va IT loyihalari kengaytirilmoqda", u: "yangiliklar/prezident-it-va-suniy-intellekt-loyihalarini-kengaytiradi-2026/", k: "o'zbekistonda sun'iy intellekt va it loyihalari kengaytirilmoqda texnologiya o'zbekiston prezidenti rasmiy sayti mamlakatimizda raqamli texnologiyalar va sun'iy intellekt yo'nalishida ulkan investitsiyalar jalb qi" },
  { t: "Google MedGemma 2 tibbiy sun'iy intellekt modellarini chiqardi", u: "yangiliklar/google-medgemma-2-tibbiy-ai-modellari-2026/", k: "google medgemma 2 tibbiy sun'iy intellekt modellarini chiqardi texnologiya google blog google gemma 4 arxitekturasiga asoslangan, oflayn rejimda ishlay oladigan va tibbiy vositalarni chaq" },
  { t: "Sun'iy intellekt inson farovonligiga qanday ta'sir qilmoqda?", u: "yangiliklar/anthropic-claude-foydalanuvchilari-farovonligini-tadqiq-qildi-2026/", k: "sun'iy intellekt inson farovonligiga qanday ta'sir qilmoqda? texnologiya anthropic research anthropic tadqiqotiga ko'ra, sun'iy intellektdan maqsadli foydalanish inson farovonligi va o'zini an" },
  { t: "IT Park besh million dollarlik tanlovni boshlaydi", u: "yangiliklar/it-park-5-million-dollarlik-land-of-startups-tanlovini-boshlaydi-2026/", k: "it park besh million dollarlik tanlovni boshlaydi biznes dunyo aa it park uzbekistan xorijiy startaplar uchun besh million dollarlik yirik xalqaro tanlovni ishga tush" },
  { t: "Amazon 1.1 trillion parametrli Ergo modelini taqdim etdi", u: "yangiliklar/amazon-1-trillion-parametrli-ergo-modelini-chiqardi-2026/", k: "amazon 1.1 trillion parametrli ergo modelini taqdim etdi texnologiya amazon news amazon dasturlash va avtonom agentlar uchun mo'ljallangan ilk yirik open-weight ergo sun'iy intellek" },
  { t: "O‘zbekistonlik rahbarlar gonkongda sun’iy intellekt o‘qishini boshladi", u: "yangiliklar/ozbekistonlik-rahbarlar-gonkongda-ai-oqishini-boshladi-2026/", k: "o‘zbekistonlik rahbarlar gonkongda sun’iy intellekt o‘qishini boshladi texnologiya uzdaily o‘zbekiston davlat tashkilotlarining 39 nafar vakili gonkong politexnika universitetida sun’iy intel" },
  { t: "AWS va OpenAI korxonalar uchun GPT-6 tizimini ishga tushirdi", u: "yangiliklar/aws-va-openai-korxonalar-uchun-gpt6-kiberxavfsizlik-tizimini-ishga-tushirdi-2026/", k: "aws va openai korxonalar uchun gpt-6 tizimini ishga tushirdi texnologiya amazon news / aws amazon va openai o'rtasidagi kengaytirilgan strategik hamkorlik korxona darajasidagi kiberxavfsizlik" },
  { t: "Anthropic ilg'or sun'iy intellekt modelini kechiktirdi", u: "yangiliklar/anthropic-keyingi-model-tayyorlovini-kechiktirdi-2026/", k: "anthropic ilg'or sun'iy intellekt modelini kechiktirdi texnologiya dario amodei / anthropic anthropic kompaniyasi xavfsizlik va uyg'unlashtirish choralarini kuchaytirish maqsadida o'zining yan" },
  { t: "O‘zbekfilm neyrotarmoqlar yordamida filmlar ishlab chiqadi", u: "yangiliklar/ozbekfilm-neyrotarmoqlar-yordamida-filmlar-ishlab-chiqishni-boshlaydi-2026/", k: "o‘zbekfilm neyrotarmoqlar yordamida filmlar ishlab chiqadi texnologiya spot.uz it & biznes o‘zbekistonda milliy kino sanoatini rivojlantirish doirasida sun'iy intellekt texnologiyalarini jori" },
  { t: "Avtonom sun'iy intellekt muhim infratuzilmaga hujum qildi", u: "yangiliklar/shveysariyada-suniy-intellekt-kiberhujum-uyushtirdi-2026/", k: "avtonom sun'iy intellekt muhim infratuzilmaga hujum qildi texnologiya the hacker news shveysariyada sun'iy intellekt vositalari ishtirokidagi ilk avtonom kiberhujumlar qayd etilib, muhim" },
  { t: "O'zbekiston 20 milliard tokenli til korpusini ulashdi", u: "yangiliklar/ozbekiston-20-mlrd-tokenli-til-korpusini-taqdim-etdi-2026/", k: "o'zbekiston 20 milliard tokenli til korpusini ulashdi texnologiya gazeta.uz o'zbekiston global sun'iy intellekt modellariga o'zbek tilini mukammal o'rganish imkonini beruvchi 2" },
  { t: "Sun'iy intellekt modellari ommaga taqdim etish uchun juda kuchli", u: "yangiliklar/suniy-intellekt-modellari-juda-kuchli-va-xavfli-2026/", k: "sun'iy intellekt modellari ommaga taqdim etish uchun juda kuchli texnologiya axios yangi avlod sun'iy intellekt modellari o'ta yuqori qobiliyatlari sababli xavfsizlik va nazorat boras" },
  { t: "O‘zbekiston shifoxonalarida oltita sun'iy intellekt tizimi ishga tushadi", u: "yangiliklar/ozbekiston-tibbiyotida-suniy-intellekt-tizimlari-ishga-tushadi-2026/", k: "o‘zbekiston shifoxonalarida oltita sun'iy intellekt tizimi ishga tushadi texnologiya spot.uz it & biznes sog‘liqni saqlash vazirligi tibbiy diagnostika sifatini oshirish maqsadida yil yakuniga qadar oltita" },
  { t: "GPT-6 modellari yangi oqsil tuzilmalarini loyihalamoqda", u: "yangiliklar/gpt-6-biologik-oqsil-loyihalash-qobiliyati-2026/", k: "gpt-6 modellari yangi oqsil tuzilmalarini loyihalamoqda texnologiya openai news openai yangi gpt-6 modellari maxsus biologik vositalarsiz oqsil tuzilmalarini loyihalashda yuqori sa" },
  { t: "Sun'iy intellekt riman gipotezasini to'liq isbotladi", u: "yangiliklar/riman-gipotezasi-suniy-intellekt-yordamida-isbotlandi-2026/", k: "sun'iy intellekt riman gipotezasini to'liq isbotladi ilm-fan lean community & anthropic matematika tarixidagi 167 yillik jumboq claude modeli va lean tizimi yordamida uzil-kesil hal etildi" },
  { t: "OpenAI sun'iy intellekt xavfsizligi uchun umumiy mezonni taklif etdi", u: "yangiliklar/openai-perpleksiyani-umumiy-baza-sifatida-taklif-qildi-2026/", k: "openai sun'iy intellekt xavfsizligi uchun umumiy mezonni taklif etdi texnologiya openai news openai yetakchi sun'iy intellekt dasturchilari uchun perpleksiyani universal o'lchov mezoni sifatida" },
  { t: "Sun'iy intellekt asosidagi dasturlash gadjetlarga yetib keldi", u: "yangiliklar/vibe-coding-inqilobi-qurilmalar-va-gadjetlarga-kirib-kelmoqda-2026/", k: "sun'iy intellekt asosidagi dasturlash gadjetlarga yetib keldi texnologiya the verge ai sun'iy intellekt vositalari yordamida tabiiy tilda dasturlash endilikda faqat kompyuterlar bilan che" },
  { t: "O'zbek tilidagi 6 milliard so'zli ochiq korpus taqdim etildi", u: "yangiliklar/ozbek-tilidagi-6-milliard-sozli-korpus-elon-qilindi-2026/", k: "o'zbek tilidagi 6 milliard so'zli ochiq korpus taqdim etildi texnologiya aniq.uz / raqamli texnologiyalar vazirligi raqamli texnologiyalar vazirligi tomonidan o'zbek tilidagi yirik ochiq ma'lumotlar korpusi ishlab ch" },
  { t: "Signal ilovasi sun'iy intellekt agentlarini blokladi", u: "yangiliklar/signal-suniy-intellekt-agentlaridan-himoyalanishni-boshladi-2026/", k: "signal ilovasi sun'iy intellekt agentlarini blokladi texnologiya the verge ai signal ilovasi foydalanuvchilar maxfiyligini ta'minlash maqsadida ekran skrinshotlarini cheklab, sun" },
  { t: "OpenAI sun'iy intellekt modellarini ruxsatsiz nusxalashdan himoyalaydi", u: "yangiliklar/openai-adversarial-distillation-himoya-choralari-2026/", k: "openai sun'iy intellekt modellarini ruxsatsiz nusxalashdan himoyalaydi texnologiya openai news openai sun'iy intellekt modellarining imkoniyatlarini ruxsatsiz ko'chirish va tortib olish holatlari" },
  { t: "Apple kompaniyasi o'z sun'iy intellekt agentini ishga tushirmoqda", u: "yangiliklar/apple-suniy-intellekt-agentini-ishlab-chiqishni-boshladi-2026/", k: "apple kompaniyasi o'z sun'iy intellekt agentini ishga tushirmoqda texnologiya the verge ai apple kompaniyasi foydalanuvchilar uchun turli vazifalarni bajarishga qodir bo'lgan o'zining sun'iy " },
  { t: "O'zbekistonlik talabalar Gemini obunasini bepul oladi", u: "yangiliklar/ozbekistonda-talabalar-uchun-gemini-ai-plus-bepul-2026/", k: "o'zbekistonlik talabalar gemini obunasini bepul oladi texnologiya gazeta.uz it o'zbekistondagi talabalar uchun gemini ai plus xizmatidan bir yil davomida bepul foydalanish imkoniy" },
  { t: "Anthropic IPO orqali ulkan mablag' jalb qildi", u: "yangiliklar/anthropic-ipo-orqali-milliardlab-dollarlarni-jalb-qildi-2026/", k: "anthropic ipo orqali ulkan mablag' jalb qildi biznes spot.uz it & biznes claude ishlab chiqaruvchisi bo'lgan anthropic kompaniyasining nasdaq'dagi ilk savdolari global sun'i" },
  { t: "OpenAI ChatGPT tezligini saqlab qolish siri", u: "yangiliklar/openai-performance-factory-chatgpt-tezligini-saqlaydi-2026/", k: "openai chatgpt tezligini saqlab qolish siri texnologiya openai news openai muhandislari tomonidan ishlab chiqilgan performance factory tizimi chatgpt tezligini ta'minla" },
  { t: "Meta 60% algoritm kodlarini AI agentlarga topshirdi", u: "yangiliklar/meta-60-foiz-algoritm-kodlarini-avtonom-ai-agentlarga-topshirdi-2026/", k: "meta 60% algoritm kodlarini ai agentlarga topshirdi texnologiya meta engineering meta reklama va tavsiya tizimlaridagi yangi kodlarning aksariyatini inson emas, sun’iy intellekt age" },
  { t: "Tramp APECda AI cheklovlariga qarshi chiqdi", u: "yangiliklar/tramp-apec-sammitida-super-intelligence-cheklovlariga-qarshi-chiqdi-2026/", k: "tramp apecda ai cheklovlariga qarshi chiqdi siyosat reuters world aqsh prezidenti apec sammitida sun’iy intellekt rivojlanishini to‘xtatib qo‘yuvchi qat’iy qonunlarga" },
  { t: "Allianz: Korxonalarda AI hodisalari 150 foizga oshdi", u: "yangiliklar/allianz-hisoboti-korxonalarda-ai-hodisalari-150-foizga-oshdi-2026/", k: "allianz: korxonalarda ai hodisalari 150 foizga oshdi biznes allianz commercial allianz hisoboti korporativ avtonom ai tizimlaridagi xatoliklar yuz millionlab dollarlik da’volarga " },
  { t: "Nvidia Xitoyga AI chiplari eksportini to‘xtatdi", u: "yangiliklar/nvidia-xitoyga-ai-chiplari-eksportini-toxtatdi-2026/", k: "nvidia xitoyga ai chiplari eksportini to‘xtatdi biznes reuters technology aqshning yangi cheklovlari fonida nvidia xitoyga ayrim chiplar yetkazishni to‘xtatib, xavfsizlik qo‘" },
  { t: "IBM: Bosh AI rahbarlarining faqat 18 foizi byudjetni boshqaradi", u: "yangiliklar/ibm-tadqiqoti-bosh-ai-rahbarlarining-byudjet-nazorati-muammosi-2026/", k: "ibm: bosh ai rahbarlarining faqat 18 foizi byudjetni boshqaradi biznes ibm institute for business value ibm hisobotiga ko‘ra, korxonalardagi chief ai officer lavozimining 82 foizi real sarmoyaviy vakolatl" },
  { t: "Baidu rahbari sun’iy intellekt pufagi haqida ogohlantirdi", u: "yangiliklar/baidu-rahbari-suniy-intellekt-pufagi-yorilishi-haqida-ogohlantirdi-2026/", k: "baidu rahbari sun’iy intellekt pufagi haqida ogohlantirdi biznes bloomberg markets baidu bosh direktori robin li apec forumida ilovalar kutilgan daromad keltirmayotgani va ai pufagi x" },
  { t: "AQSh va ittifoqchilar San-Fransisko AI deklaratsiyasini imzoladi", u: "yangiliklar/aqsh-va-ittifoqchilar-san-fransisko-ai-deklaratsiyasini-imzoladi-2026/", k: "aqsh va ittifoqchilar san-fransisko ai deklaratsiyasini imzoladi texnologiya us state department aqsh va 9 ta davlat pax silica tashabbusi doirasida chiplar hamda ai infratuzilmasini himoyalash pak" },
  { t: "Alibaba 2.4 trillion parametrli Qwen4-Max modelini taqdim etdi", u: "yangiliklar/alibaba-2-4-trillion-parametrli-qwen4-max-modelini-chiqardi-2026/", k: "alibaba 2.4 trillion parametrli qwen4-max modelini taqdim etdi biznes alibaba cloud rasmiy xabari xitoyning alibaba kompaniyasi korporativ agentlar va dasturlash vazifalari uchun 2.4t parametrli eng" },
  { t: "O‘zbekiston sun’iy intellekt global indeksida rekord natija ko‘rsatdi", u: "yangiliklar/ozbekiston-suniy-intellekt-global-indeksida-rekord-natija-korsatdi-2026/", k: "o‘zbekiston sun’iy intellekt global indeksida rekord natija ko‘rsatdi o‘zbekiston raqamli texnologiyalar vazirligi o‘zbekiston hisoblash infratuzilmasi va davlat boshqaruvida sun’iy intellektga tayyorgarlik bo‘yicha" },
  { t: "My.gov.uz davlat xizmatlari uchun AI yordamchi tizimini boshladi", u: "yangiliklar/my-gov-uz-davlat-xizmatlari-uchun-ai-yordamchi-tizimini-boshladi-2026/", k: "my.gov.uz davlat xizmatlari uchun ai yordamchi tizimini boshladi o‘zbekiston my.gov.uz rasmiy portal yagona interaktiv davlat xizmatlari portalida 600 dan ortiq xizmatni tabiiy o‘zbek tilida avtomatik " },
  { t: "Anthropic 1.4 trillion dollarlik IPO aksiyalar savdosini boshladi", u: "yangiliklar/anthropic-1-4-trillion-dollar-ipo-savdosi-2026/", k: "anthropic 1.4 trillion dollarlik ipo aksiyalar savdosini boshladi biznes financial times / nasdaq markets claude modelining ishlab chiquvchisi anthropic kompaniyasi $1.4t kapitallashuv maqsadi bilan nasdaq " },
  { t: "O‘zbekistonda startaplar uchun bepul AI infratuzilmasi tanlovi boshlandi", u: "yangiliklar/ozbekistonda-startaplar-uchun-bepul-ai-infratuzilmasi-tanlovi-2026/", k: "o‘zbekistonda startaplar uchun bepul ai infratuzilmasi tanlovi boshlandi o‘zbekiston o‘zbekiston respublikasi raqamli texnologiyalar vazirligi vazirlar mahkamasining 581-son qarori asosida ijtimoiy startaplar va otmlar uchun bepul 10 mln token" },
  { t: "Mercedes-Benz zavodlarida Gemini Robotics 2.5 tizimi ishga tushirildi", u: "yangiliklar/google-gemini-robotics-2-5-mercedes-benz-zavodlari-2026/", k: "mercedes-benz zavodlarida gemini robotics 2.5 tizimi ishga tushirildi texnologiya google deepmind official blog google deepmind kompaniyasining yangi sanoat modeli mercedes-benz avtomobil konveyerlarida detallarn" },
  { t: "San-Fransiskoda 5 ta AI gigantiga qarshi favqulodda da’vo qo‘zg‘atildi", u: "yangiliklar/san-fransiskoda-5-ta-ai-gigantiga-qarshi-favqulodda-davo-2026/", k: "san-fransiskoda 5 ta ai gigantiga qarshi favqulodda da’vo qo‘zg‘atildi texnologiya california superior court / legal filings xalqaro fuqarolik koalitsiyasi openai, google, anthropic, meta va xai/spacex ustidan sudga murojaat " },
  { t: "Perplexity «Teammates» tizimini chiqardi: doimiy ishlovchi avtonom agentlar", u: "yangiliklar/perplexity-teammates-avtonom-hamkasb-agentlar-tizimi-2026/", k: "perplexity «teammates» tizimini chiqardi: doimiy ishlovchi avtonom agentlar biznes perplexity ai blog perplexity oddiy qidiruvdan voz kechib, jamoalar uchun fonda 24/7 rejimda mustaqil ishlovchi «teamma" },
  { t: "NVIDIA bosh direktori Jensen Huang kutilmaganda iste’foga chiqdi", u: "yangiliklar/nvidia-bosh-direktori-jensen-huang-istefoga-chiqdi-2026/", k: "nvidia bosh direktori jensen huang kutilmaganda iste’foga chiqdi biznes nvidia newsroom 33 yildan buyon kompaniyani boshqarib kelgan jensen huang prezident va bosh direktor lavozimidan dar" },
  { t: "Claude va Google AI Studio bilan video qurish: g'oyadan tayyor rolikgacha to'liq qo'llanma", u: "yangiliklar/claude-va-google-ai-studio-bilan-video-qurish-qollanma/", k: "claude va google ai studio bilan video qurish: g'oyadan tayyor rolikgacha to'liq qo'llanma qo'llanmalar ainoma amaliy laboratoriyasi " },
  { t: "OpenAI «Businesses in ChatGPT»ni ishga tushirdi: kompaniyalar endi ChatGPT ichida o‘z brend agenti va do‘koniga ega bo‘ladi", u: "yangiliklar/openai-businesses-in-chatgpt-business-hub-2026/", k: "openai «businesses in chatgpt»ni ishga tushirdi: kompaniyalar endi chatgpt ichida o‘z brend agenti va do‘koniga ega bo‘ladi biznes openai business news " },
  { t: "Anthropic ofis dasturlari bozoriga kirdi: Claude Sheets va Whiteboards orqali Google va Microsoft’ga raqobatchi taqdim etildi", u: "yangiliklar/anthropic-claude-sheets-whiteboards-ofis-dasturlari-2026/", k: "anthropic ofis dasturlari bozoriga kirdi: claude sheets va whiteboards orqali google va microsoft’ga raqobatchi taqdim etildi texnologiya anthropic product news " },
  { t: "Huquqshunoslar uchun AI: shartnoma tahlili va hujjat tayyorlashda yordam", u: "yangiliklar/huquqshunoslar-uchun-ai/", k: "huquqshunoslar uchun ai: shartnoma tahlili va hujjat tayyorlashda yordam qo'llanmalar ainoma amaliy tadqiqotlar guruhi " },
  { t: "Anthropic Claude Fable 5.2 va Mythos 5.2 modellarini chiqardi: GPT-6 Astraga qarshi 20% arzon narxlar", u: "yangiliklar/anthropic-claude-fable-mythos-5-2-modellarini-chiqardi-2026/", k: "anthropic claude fable 5.2 va mythos 5.2 modellarini chiqardi: gpt-6 astraga qarshi 20% arzon narxlar texnologiya fortune tech " },
  { t: "Google yangi TPU 8tx va 8i Max chiplarini taqdim etdi: Nvidia bilan raqobatda 30% tejash imkoniyati", u: "yangiliklar/google-tpu-8tx-8i-max-chiplarini-chiqardi-2026/", k: "google yangi tpu 8tx va 8i max chiplarini taqdim etdi: nvidia bilan raqobatda 30% tejash imkoniyati texnologiya google cloud press " },
  { t: "MIT universal sun’iy intellekt fizika simulyatorini taqdim etdi: barcha turdagi moddalar bitta modelda", u: "yangiliklar/mit-worldparticle-universal-ai-fizika-simulyatori-2026/", k: "mit universal sun’iy intellekt fizika simulyatorini taqdim etdi: barcha turdagi moddalar bitta modelda texnologiya mit news (massachusetts institute of technology) " },
  { t: "Nvidia va Janubiy Koreya Suveren AI alyansini kengaytirdi: mahalliy chiplar va sanoat robotlari uchun yangi platforma", u: "yangiliklar/nvidia-janubiy-koreya-suveren-ai-ittifoqi-2026/", k: "nvidia va janubiy koreya suveren ai alyansini kengaytirdi: mahalliy chiplar va sanoat robotlari uchun yangi platforma biznes nvidia newsroom " },
  { t: "Mustaqil METR hisoboti: Anthropic AI o'zini o'zi tadqiq qilish hisobiga 2 barobar tezlashdi", u: "yangiliklar/metr-anthropic-ai-tadqiqot-tezligi-2x-2026/", k: "mustaqil metr hisoboti: anthropic ai o'zini o'zi tadqiq qilish hisobiga 2 barobar tezlashdi xalqaro metr (model evaluation and threat research) " },
  { t: "Kvant hisoblashdagi 20 yillik jumboq AI tomonidan Lean 4 tizimida isbotlandi", u: "yangiliklar/aaronson-ambainis-kvant-nazariyasi-ai-isboti-2026/", k: "kvant hisoblashdagi 20 yillik jumboq ai tomonidan lean 4 tizimida isbotlandi texnologiya physical superintelligence (psi) " },
  { t: "Kanadada 10 milliard dollarlik AI data-markazi loyihasiga qarshi ommaviy namoyishlar bo'lib o'tdi", u: "yangiliklar/kanada-nova-scotia-ai-data-markaz-noroziliklar-2026/", k: "kanadada 10 milliard dollarlik ai data-markazi loyihasiga qarshi ommaviy namoyishlar bo'lib o'tdi dunyo cbc news " },
  { t: "Dizaynerlar uchun AI vositalari: Midjourney, Canva AI va boshqalar", u: "yangiliklar/dizaynerlar-uchun-ai/", k: "dizaynerlar uchun ai vositalari: midjourney, canva ai va boshqalar qo'llanmalar ainoma tahririyati g'oyadan tayyor vizualga tezroq o'tish uchun eng ko'p ishlatiladigan ai dizayn vositalari va ularni " },
  { t: "Yirik AI kompaniyalari yagona robots.txt standartini qabul qildi", u: "yangiliklar/yagona-robots-txt-ai-oqitish-standarti-2026/", k: "yirik ai kompaniyalari yagona robots.txt standartini qabul qildi dunyo texnologiya the next web (tnw) openai, google, microsoft va anthropic sayt egalariga o‘z kontentini sun’iy intellekt o‘qitilishidan" },
  { t: "Frilanserlar uchun AI: Tezroq ishlash va ko'proq mijoz olish", u: "yangiliklar/frilanserlar-uchun-ai/", k: "frilanserlar uchun ai: tezroq ishlash va ko'proq mijoz olish qo'llanmalar ainoma tahririyati taklif yozishdan mijozlar bilan muloqotgacha — ai frilanserning kundalik ishini qanday tezlashtirish" },
  { t: "OpenAI kiberxavfsizlik uchun GPT-6 Cyber modelini chiqardi", u: "yangiliklar/openai-gpt-6-cyber-xavfsizlik-modeli-2026/", k: "openai kiberxavfsizlik uchun gpt-6 cyber modelini chiqardi dunyo it & ai openai deployment safety hub openai zaifliklarni aniqlash va tizimlarni himoyalashga ixtisoslashgan yangi gpt-6 cyber modelining " },
  { t: "Italiyada AI 20 yil avval o‘g‘irlangan kartinani topdi", u: "yangiliklar/italiyada-suniy-intellekt-20-yil-avval-ogirlangan-kartinani-topdi-2026/", k: "italiyada ai 20 yil avval o‘g‘irlangan kartinani topdi dunyo it & ai daryo.uz xvii asrga tegishli san’at asari jinoyatchilar tomonidan o‘zgartirilgan bo‘lsa-da, kompyuter ko‘rish" },
  { t: "ChatGPT davrida bolalar qanday ta’lim olishi kerak? AQSH maktablarining yangi tajribasi", u: "yangiliklar/chatgpt-davrida-bolalar-talimi-aqsh-maktablari-tajribasi-2026/", k: "chatgpt davrida bolalar qanday ta’lim olishi kerak? aqsh maktablarining yangi tajribasi dunyo it & ai associated press aqsh maktablari sun’iy intellektni taqiqlash o‘rniga, bolalarga uning xatolarini aniqlash va tanqidi" },
  { t: "Apple ilk stol usti sun’iy intellekt robotini ishlab chiqmoqda: iMac G4 dizayni va aqlli datchiklar", u: "yangiliklar/apple-uy-va-ofis-uchun-suniy-intellektli-stol-ustidagi-robotini-chiqarmoqda-2026/", k: "apple ilk stol usti sun’iy intellekt robotini ishlab chiqmoqda: imac g4 dizayni va aqlli datchiklar dunyo it & ai the information apple 2027-yilda homeview seriyasidagi 9 dyuymli aylanuvchi ekran va intellektual kameralarga ega av" },
  { t: "Prompt yozish san’ati: yaxshi so‘rovning 5 qoidasi va 15 tayyor shablon", u: "yangiliklar/prompt-yozish-sanati/", k: "prompt yozish san’ati: yaxshi so‘rovning 5 qoidasi va 15 tayyor shablon qo'llanmalar ainoma metodologiya sun’iy intellektdan yuqori aniqlikdagi natija olish siri — to‘g‘ri so‘rovda. 5 amaliy qoida va nusxa" },
  { t: "«SI bumerang»: Kompaniyalar sun’iy intellekt tufayli ishdan bo‘shatilgan xodimlarni qayta ishga olmoqda", u: "yangiliklar/kompaniyalar-suniy-intellekt-tufayli-boshatilgan-xodimlarni-qayta-ishga-olmoqda-2026/", k: "«si bumerang»: kompaniyalar sun’iy intellekt tufayli ishdan bo‘shatilgan xodimlarni qayta ishga olmoqda dunyo it & ai associated press avtomatlashtirish kutilgan sifatni bermagach, klarna, ford va boshqa korporatsiyalar insoniy tajriba" },
  { t: "OpenAI «LifeVal» mezonini e’lon qildi: Modellar abstrakt testlar emas, real hayotiy vazifalar bilan baholanadi", u: "yangiliklar/openai-lifeval-amaliy-baholash-standarti-2026/", k: "openai «lifeval» mezonini e’lon qildi: modellar abstrakt testlar emas, real hayotiy vazifalar bilan baholanadi dunyo it & ai openai research openai sun’iy intellekt modellarini baholashda nazariy benchmarklardan voz kechib, shaxsiy va kundal" },
  { t: "O'qituvchilar uchun AI: Dars rejasi, testlar va vaqtni tejash", u: "yangiliklar/oqituvchilar-uchun-ai/", k: "o'qituvchilar uchun ai: dars rejasi, testlar va vaqtni tejash qo'llanmalar ainoma tahririyati dars rejasi tuzish, testlar tayyorlash va uyga vazifalarni tekshirishga ketadigan vaqtni ai yordamid" },
  { t: "Apple, OpenAI va TikTok 9 oyda O‘zbekistonda 232 mlrd so‘mdan ortiq soliq to‘ladi", u: "yangiliklar/apple-openai-tiktok-ozbekistonda-232-milliard-som-soliq-2026/", k: "apple, openai va tiktok 9 oyda o‘zbekistonda 232 mlrd so‘mdan ortiq soliq to‘ladi o‘zbekiston it & ai gazeta.uz it o‘zbekistonda elektron xizmat ko‘rsatuvchi xorijiy texnologiya kompaniyalari to‘lagan soliqlar hajmi" },
  { t: "Anthropic Claude orqali ruxsatsiz video o‘yinlar klonlanishiga qarshi cheklovlar kiritdi", u: "yangiliklar/anthropic-claude-ai-video-game-clones-ip-himoyasi-2026/", k: "anthropic claude orqali ruxsatsiz video o‘yinlar klonlanishiga qarshi cheklovlar kiritdi dunyo texnologiya the verge ai anthropic tijoriy o‘yinlarni sun’iy intellekt bilan to‘liq ko‘chirib olish holatlari ko‘paygani saba" },
  { t: "AI video modellari solishtiruvi: Higgsfield, Google Veo, Kling AI va video ortidagi LLM arxitekturasi", u: "yangiliklar/ai-video-modellari-higgsfield-google-veo-kling-solishtirish-2026/", k: "ai video modellari solishtiruvi: higgsfield, google veo, kling ai va video ortidagi llm arxitekturasi qo'llanmalar ainoma metodologiya higgsfield, google veo, kling ai vositalarining kuchli tomonlari hamda video neyrotarmoqlari ortidag" },
  { t: "Sietl va Toshkent sun’iy intellekt sohasida keng ko‘lamli hamkorlikni yo‘lga qo‘ymoqda", u: "yangiliklar/sietl-va-toshkent-suniy-intellekt-hamkorlik-2026/", k: "sietl va toshkent sun’iy intellekt sohasida keng ko‘lamli hamkorlikni yo‘lga qo‘ymoqda o‘zbekiston it & ai daryo.uz aqsh va o‘zbekiston forumi doirasida sietl hamda toshkent o‘rtasida sun’iy intellekt va kadrlar alma" },
  { t: "Marketing mutaxassislari uchun AI: Kontent ishlab chiqish, reklama matnlari va A/B testlar", u: "yangiliklar/marketing-mutaxassislari-uchun-ai/", k: "marketing mutaxassislari uchun ai: kontent ishlab chiqish, reklama matnlari va a/b testlar qo'llanmalar ainoma metodologiya kontent kalendari, reklama matnlari va a/b test g‘oyalarini sun’iy intellekt bilan sifatli va tezkor" },
  { t: "Google DeepMind «Gemini 3.8 Live» bilan fotorealistik jonli AI avatarlarini chiqardi", u: "yangiliklar/google-deepmind-gemini-38-live-avatar-2026/", k: "google deepmind «gemini 3.8 live» bilan fotorealistik jonli ai avatarlarini chiqardi dunyo texnologiya google deepmind google deepmind past kechikishli ovozli suhbat va real vaqtda yuz mimikalarini boshqaruvchi gemini 3" },
  { t: "O‘zbekiston sun’iy intellekt startaplari xalqaro bozorga chiqmoqda: Grantlar va yangi infratuzilma", u: "yangiliklar/ozbekiston-suniy-intellekt-startaplari-xalqaro-bozor-grantlar-2026/", k: "o‘zbekiston sun’iy intellekt startaplari xalqaro bozorga chiqmoqda: grantlar va yangi infratuzilma o‘zbekiston it & ai it park uzbekistan o‘zbekistondagi sun’iy intellekt startaplari xalqaro maydonga faol integratsiyalashib, yangi hisobla" },
  { t: "Google DeepMind «Gemini 4 Argon» modelini chiqardi: Robototexnika va murakkab masalalar yechimi", u: "yangiliklar/google-deepmind-gemini-4-argon-robototexnika-frontier-model-2026/", k: "google deepmind «gemini 4 argon» modelini chiqardi: robototexnika va murakkab masalalar yechimi dunyo texnologiya google deepmind google deepmind jismoniy robotlar va fazoviy fikrlash uchun maxsus moslashtirilgan yangi «gemini 4 a" },
  { t: "Dasturchilar uchun AI: Copilot, Cursor va Claude Code vositalaridan samarali foydalanish", u: "yangiliklar/dasturchilar-uchun-ai/", k: "dasturchilar uchun ai: copilot, cursor va claude code vositalaridan samarali foydalanish qo'llanmalar ainoma metodologiya kod yozish, xatolarni topish va hujjatlashtirishda dasturchilar orasida eng ko‘p ishlatiladigan ai v" },
  { t: "Google DeepMind «gemini 4 carbon» frontier modelini taqdim etdi: Kiberxavfsizlik va uzoq davomli agentlik vazifalari", u: "yangiliklar/google-deepmind-gemini-4-carbon-frontier-model-2026/", k: "google deepmind «gemini 4 carbon» frontier modelini taqdim etdi: kiberxavfsizlik va uzoq davomli agentlik vazifalari  google deepmind google deepmind kiberxavfsizlik himoyasi va ko‘p soatlik dasturiy injiniring vazifalarini bajaruvchi" },
  { t: "Block ochiq kodli «goose» AI agentini chiqardi: Claude code uchun bepul muqobil", u: "yangiliklar/block-goose-ochiq-kodli-bepul-ai-dasturchi-agenti-2026/", k: "block ochiq kodli «goose» ai agentini chiqardi: claude code uchun bepul muqobil  venturebeat square va cash app egasi bo‘lgan block kompaniyasi dasturchilar uchun oylik $200 gacha turadigan cla" },
  { t: "O‘zbekiston data-markazlarida sun’iy intellekt hisoblash quvvatlariga talab 90% dan oshdi", u: "yangiliklar/ozbekiston-superkompyuter-nvidia-infratuzilma-2026/", k: "o‘zbekiston data-markazlarida sun’iy intellekt hisoblash quvvatlariga talab 90% dan oshdi o‘zbekiston it raqamli texnologiyalar vazirligi davlat va xususiy sektor loyihalarini tezlashtirish uchun nvidia texnologiyalariga asoslangan milliy" },
  { t: "Mistral AI 1 trillion parametrli large 4 ochiq modelini chiqardi", u: "yangiliklar/mistral-ai-large-4-le-chonk-ochiq-model-2026/", k: "mistral ai 1 trillion parametrli large 4 ochiq modelini chiqardi dunyo texnologiya mistral ai fransiyaning mistral ai kompaniyasi 1.05 trillion parametrli va 1 million token kontekstga ega suver" },
  { t: "Reuters institute: Generativ sun’iy intellektdan haftalik foydalanish 51% ga yetdi", u: "yangiliklar/reuters-institute-generative-ai-news-51-foiz-2026/", k: "reuters institute: generativ sun’iy intellektdan haftalik foydalanish 51% ga yetdi dunyo texnologiya reuters institute for the study of journalism oksford universiteti tadqiqotiga ko'ra dunyo aholisining yarmidan ko'pi muntazam generativ vositalar" },
  { t: "Ijtimoiy loyihalar uchun bepul sun’iy intellekt infratuzilmasi ajratiladi", u: "yangiliklar/ijtimoiy-loyihalar-suniy-intellekt-infratuzilmasi-qaror-581/", k: "ijtimoiy loyihalar uchun bepul sun’iy intellekt infratuzilmasi ajratiladi o‘zbekiston o‘zbekiston respublikasi vazirlar mahkamasi vazirlar mahkamasining 581-son qarori bilan ilmiy tashkilotlar, startaplar va otmlarning ijtimoiy lo" },
  { t: "Anthropic Nasdaq birjasida IPO o‘tkazish uchun rasman S-1 arizasini topshirdi", u: "yangiliklar/anthropic-nasdaq-ipo-s1-ariza-2026/", k: "anthropic nasdaq birjasida ipo o‘tkazish uchun rasman s-1 arizasini topshirdi dunyo texnologiya anthropic, pbc / aqsh qimmatli qog‘ozlar va birjalar komissiyasi (sec) claude modellari ishlab chiquvchisi bo‘lgan anthropic kompaniyasi nasdaq birjasida 'ant' tickeri ost" },
  { t: "Google Gemini 4 Argon xavfsizlik standartlarini e'lon qildi", u: "yangiliklar/google-gemini-4-argon-xavfsizlik-va-masuliyat/", k: "google gemini 4 argon xavfsizlik standartlarini e'lon qildi dunyo texnologiya google deepmind google deepmind yangi gemini 4 argon modelining mas'uliyatli va xavfsiz rivojlanish prinsiplari hamd" },
  { t: "Deepfake va soxta AI-kontentni qanday aniqlash mumkin", u: "yangiliklar/deepfake-aniqlash/", k: "deepfake va soxta ai-kontentni qanday aniqlash mumkin qo'llanmalar ainoma tahririyati ai bilan ishlab chiqilgan soxta video, rasm va ovozlar tobora ishonchli bo'lib bormoqda. ularni aniq" },
  { t: "O‘zbekiston tibbiyotida 10 ta Sun’iy intellekt tizimi tushiriladi", u: "yangiliklar/ozbekiston-tibbiyotida-10-ta-suniy-intellekt-tizimi/", k: "o‘zbekiston tibbiyotida 10 ta sun’iy intellekt tizimi tushiriladi o‘zbekiston it spot.uz it & biznes sog‘liqni saqlash tizimiga 10 ta sun’iy intellekt moduli va shifoxonalar faoliyatini aholi tomonidan" },
  { t: "Eng yaxshi bepul AI vositalari to'plami (2026)", u: "yangiliklar/eng-yaxshi-bepul-ai-vositalari/", k: "eng yaxshi bepul ai vositalari to'plami (2026) qo'llanmalar ainoma tahririyati pul sarflamasdan ham ai'dan to'liq foydalanish mumkin. matn, rasm, ovoz va taqdimot uchun eng yaxshi" },
  { t: "AI va mualliflik huquqi: kimning ishi hisoblanadi?", u: "yangiliklar/ai-mualliflik-huquqi/", k: "ai va mualliflik huquqi: kimning ishi hisoblanadi? qo'llanmalar ainoma tahririyati ai qurgan matn, rasm yoki musiqaning mualliflik huquqi masalasi hali ham dunyo bo'ylab munozarali. a" },
  { t: "Noldan AI bilan ishlashni boshlash: 5 qadamda birinchi tajribangiz", u: "yangiliklar/ai-bilan-boshlash/", k: "noldan ai bilan ishlashni boshlash: 5 qadamda birinchi tajribangiz qo'llanmalar ainoma tahririyati hech qachon ai ishlatmagan bo'lsangiz ham, 10 daqiqada birinchi foydali natijangizni olishingiz mumk" },
  { t: "AI atamalari lug‘ati: LLM, token, prompt va boshqa 20+ tushuncha", u: "yangiliklar/ai-atamalari-lugati/", k: "ai atamalari lug‘ati: llm, token, prompt va boshqa 20+ tushuncha qo'llanmalar ainoma tahririyati sun'iy intellekt haqida gaplashganda tez-tez uchraydigan 20+ atamaning oddiy, tushunarli izohi — tex" },
  { t: "Sun’iy Intellekt Davrida Kiberxavfsizlik: Ma’lumotlarni Himoyalash Qoidalari", u: "yangiliklar/suniy-intellekt-davrida-kiberxavfsizlik-va-malumotlar-himoyasi-2026/", k: "sun’iy intellekt davrida kiberxavfsizlik: ma’lumotlarni himoyalash qoidalari qo'llanmalar cisa & ncsc guidelines global xakerliklar fonida biznes va shaxsiy ma'lumotlarni neyrotarmoqlarda xavfsiz saqlash, maxfiyli" },
  { t: "PHP2Shell Va Sun’iy Intellekt Kalitlari Bo‘yicha Global Xakerlik", u: "yangiliklar/php2shell-va-suniy-intellekt-kalitlari-global-kiberxavfsizlik-inqirozi-2026/", k: "php2shell va sun’iy intellekt kalitlari bo‘yicha global xakerlik texnologiya the guardian technology news sun’iy intellekt tadqiqotlari dunyodagi veb-saytlarning 70 foiziga taalluqli 10 yillik kritik zaifli" },
  { t: "Anthropic «Claude Duet» Va Yangi «Opus 5.5» Modelini Chiqardi", u: "yangiliklar/anthropic-claude-duet-va-yangi-opus-5-5-modelini-chiqardi-2026/", k: "anthropic «claude duet» va yangi «opus 5.5» modelini chiqardi texnologiya anthropic newsroom anthropic o'zining eng kuchli flagman modeli claude opus 5.5 asosidagi birinchi avtonom tizimi claud" },
  { t: "AI agentlar nima va ular hayotimizni qanday o'zgartiradi?", u: "yangiliklar/ai-agentlar-nima/", k: "ai agentlar nima va ular hayotimizni qanday o'zgartiradi? qo'llanmalar ainoma tahririyati oddiy chatbotdan farqli o'laroq, ai agentlar mustaqil ravishda bir necha qadamli vazifalarni bajarad" },
  { t: "O‘zbekiston Startaplariga Bepul Sun’iy Intellekt Infratuzilmasi Beriladi", u: "yangiliklar/ozbekiston-startaplariga-bepul-ai-infratuzilmasi-va-tokenlar-2026/", k: "o‘zbekiston startaplariga bepul sun’iy intellekt infratuzilmasi beriladi texnologiya uzdaily axborot agentligi o'zbekiston hukumati startaplar, universitet laboratoriyalari va ilmiy jamoalarga davlat data-markaz" },
  { t: "OpenAI Va Google Cloud Kutilmagan Hamkorlik E’lon Qildi", u: "yangiliklar/openai-va-google-cloud-kutilmagan-sheriklik-elon-qildi-2026/", k: "openai va google cloud kutilmagan hamkorlik e’lon qildi texnologiya google cloud blog openai va google cloud kutilmagan ittifoq tuzdi: openai’ning ilg'or modellari va agentlik arxitektur" },
  { t: "Sun’iy Intellekt Bilan Real Pul Topish: 5 Yo‘nalish", u: "yangiliklar/ai-bilan-real-pul-topish-5-yonalish-shablonlar-2026/", k: "sun’iy intellekt bilan real pul topish: 5 yo‘nalish qo'llanmalar upwork freelance economic research sun’iy intellekt o'zi pul ishlab bermaydi — u boshqa bizneslar ishini 5 barobar tezlashtirib berish " },
  { t: "O‘zbekiston Va Xitoy Toshkentda Sun’iy Intellekt Forumini O‘tkazdi", u: "yangiliklar/ozbekiston-xitoy-suniy-intellekt-ekspertlar-kengashi-toshkent-2026/", k: "o‘zbekiston va xitoy toshkentda sun’iy intellekt forumini o‘tkazdi texnologiya o‘zbekiston milliy axborot agentligi (o‘za) toshkent shahrida o'zbekiston-xitoy ii ekspertlar kengashi yig'ilishi o'tkazilib, sun'iy intellekt i" },
  { t: "OpenAI $1.4T Baholash Bilan $30B Sarmoya Raundini Boshladi", u: "yangiliklar/openai-1-4-trillion-dollar-baholash-va-30-milliard-dollar-raund-2026/", k: "openai $1.4t baholash bilan $30b sarmoya raundini boshladi texnologiya reuters financial intelligence openai raqibi anthropic'ning noyabr oyidagi ommaviy ipo chiqishi oldidan softbank va xalqaro suveren" },
  { t: "Prompt Yozish San'ati: 5 Qoida Va 15 Shablon", u: "yangiliklar/prompt-yozish-sanati-5-qoida-15-shablon-2026/", k: "prompt yozish san'ati: 5 qoida va 15 shablon qo'llanmalar openai prompt engineering documentation ai'dan sifatli javob olishning siri — to'g'ri so'rov yozishda. 5 ta professional qoida va har kungi " },
  { t: "NVIDIA Yevropa Sanoati Uchun $10B Investitsiya E’lon Qildi", u: "yangiliklar/nvidia-yevropa-sanoati-uchun-10-milliard-dollar-investitsiya-2026/", k: "nvidia yevropa sanoati uchun $10b investitsiya e’lon qildi texnologiya nvidia official press room nvidia yevropa sanoat gigantlari (siemens, bmw va airbus) bilan hamkorlikda sanoat robototexnikasi v" },
  { t: "Google Korporativ Muhit Uchun «Gemini Agent»ni Chiqardi", u: "yangiliklar/google-korporativ-muhit-uchun-gemini-agent-chiqardi-2026/", k: "google korporativ muhit uchun «gemini agent»ni chiqardi texnologiya google workspace official announcement google workspace foydalanuvchilari uchun gmail, docs, sheets va korporativ crm tizimlari bo'ylab avt" },
  { t: "O‘zbekiston AI Readiness Reytingida 25 Pog‘onaga Ko‘tarildi", u: "yangiliklar/ozbekiston-ai-readiness-reytingida-25-pogonaga-kotarildi-2026/", k: "o‘zbekiston ai readiness reytingida 25 pog‘onaga ko‘tarildi texnologiya o‘zbekiston respublikasi raqamli texnologiyalar vazirligi o‘zbekiston global sun’iy intellektga tayyorlik indeksida 62-o‘ringa ko‘tarildi. raqamli hukumat dat" },
  { t: "Anthropic IPO Oldidan 5% Aksiyasini Jamg‘armaga Ajratdi", u: "yangiliklar/anthropic-ipo-oldidan-5-foiz-aksiyasini-jamgarmaga-ajratdi-2026/", k: "anthropic ipo oldidan 5% aksiyasini jamg‘armaga ajratdi texnologiya reuters technology anthropic birjaga chiqish arafasida o'zining 5% aksiyalarini jamoat manfaatiga xizmat qiluvchi musta" },
  { t: "Xitoy 23 Ta Ilg‘or AI Texnologiyasiga Eksport Cheklovi Qo‘ydi", u: "yangiliklar/xitoy-23-ta-ilgor-ai-texnologiyasiga-eksport-cheklovi-qoydi-2026/", k: "xitoy 23 ta ilg‘or ai texnologiyasiga eksport cheklovi qo‘ydi texnologiya global times / mofcom announcement pekin strategik texnologiyalar eksportini qat'iy nazoratga oldi: 23 ta ai yo'nalishi bo'yicha mahall" },
  { t: "OpenCode Tizimidan Minglab OpenAI Va Anthropic Kalitlari Sizdi", u: "yangiliklar/opencode-tizimidan-minglab-openai-va-anthropic-kalitlari-sizdi-2026/", k: "opencode tizimidan minglab openai va anthropic kalitlari sizdi texnologiya opencode security advisory ommabop ai kod agenti opencode'ning pullik console xizmatidagi zaiflik sababli minglab dasturchilar " },
  { t: "Claude 25 Yillik Global Kriptografiya Sirini Ochdi", u: "yangiliklar/claude-25-yillik-global-kriptografiya-sirini-ochdi-2026/", k: "claude 25 yillik global kriptografiya sirini ochdi texnologiya anthropic research anthropic claude modeli zamonaviy internet xavfsizligida chorak asrdan beri yechilmagan nist p-256 s" },
  { t: "Instagram uchun AI video: ChatGPT, Gemini va Google Flow", u: "yangiliklar/ai-video-qurish-gemini-chatgpt-veo-2026/", k: "instagram uchun ai video: chatgpt, gemini va google flow texnologiya google deepmind veo documentation instagram reels uchun oddiy qadamma-qadam yo'riqnoma: chatgpt yoki gemini'da kadrlar rejasini tuzish" },
  { t: "OpenAI Voice API Jonli Suhbatda Amallarni Bajaradi", u: "yangiliklar/openai-voice-api-jonli-suhbatda-amallarni-bajaradi-2026/", k: "openai voice api jonli suhbatda amallarni bajaradi texnologiya openai platform documentation openai ovozli ai bilan muloqot paytida dasturlarga tashqi amallarni (tool calling) fon rejimida baja" },
  { t: "Google Turli Do‘konlar Uchun Yagona Savatcha Chiqardi", u: "yangiliklar/google-turli-dokonlar-uchun-yagona-savatcha-chiqardi-2026/", k: "google turli do‘konlar uchun yagona savatcha chiqardi texnologiya google the keyword google onlayn xaridlarni osonlashtiruvchi universal cart tizimini chiqardi: endi turli internet-do'k" },
  { t: "ChatGPT Endi Chrome Tablari Bo‘ylab Mustaqil Ishlaydi", u: "yangiliklar/chatgpt-endi-chrome-tablari-boylab-ishlaydi-2026/", k: "chatgpt endi chrome tablari bo‘ylab mustaqil ishlaydi texnologiya openai product updates openai chrome brauzeri uchun rasmiy chatgpt kengaytmasini chiqardi: endi model barcha ochiq tablarda" },
  { t: "Bank Of America AI Xatolarini Tuzatishga 1000 Muhandis Yolladi", u: "yangiliklar/bank-of-america-ai-xatolarini-tuzatishga-1000-muhandis-yolladi-2026/", k: "bank of america ai xatolarini tuzatishga 1000 muhandis yolladi texnologiya the neuron tech daily sun'iy intellekt bankning millionlab qatorli kod bazasida yillab yashiringan zaifliklarni fosh qildi" },
  { t: "Global Bozorlarda AI Va Chiplar $1T Yo‘qotdi", u: "yangiliklar/ai-va-chiplar-bozori-bir-kunda-1-trillion-dollar-yoqotdi-2026/", k: "global bozorlarda ai va chiplar $1t yo‘qotdi iqtisodiyot semafor technology markets yarimo'tkazgich gigantlari aksiyalari birja savdolarida keskin arzonlashdi: qarz yuki va yuqori infl" },
  { t: "O‘zbekistonda Sun’iy Intellekt Bo‘yicha «Oq Kitob» Ishlab Chiqilmoqda", u: "yangiliklar/ozbekistonda-suniy-intellekt-oq-kitob-ishlab-chiqilmoqda-2026/", k: "o‘zbekistonda sun’iy intellekt bo‘yicha «oq kitob» ishlab chiqilmoqda o‘zbekiston o‘zbekiston respublikasi raqamli texnologiyalar vazirligi raqamli texnologiyalar vazirligi 2030-yilgacha bo'lgan ai strategiyasi, milliy til modellarini rivoj" },
  { t: "Anthropic Avtonom AI Qurtlari Xavfidan Rasman Ogohlantirdi", u: "yangiliklar/anthropic-kichik-ai-modellari-avtonom-qurtlarga-aylanmoqda-2026/", k: "anthropic avtonom ai qurtlari xavfidan rasman ogohlantirdi texnologiya anthropic frontier red team anthropic xavfsizlik laboratoriyasi 1b-3b parametrli ochiq ai modellari iot kameralar va routerlarga" },
  { t: "IT Park FLY ASIA Sammitida O‘zbekiston Startaplarini Ko‘rsatdi", u: "yangiliklar/it-park-fly-asia-sammitida-ozbekiston-startaplarini-korsatdi-2026/", k: "it park fly asia sammitida o‘zbekiston startaplarini ko‘rsatdi o‘zbekiston it park uzbekistan rasmiy portali it park janubiy koreyaning busan shahrida bo'lib o'tgan fly asia 2026 sammitida mahalliy sun'iy inte" },
  { t: "DeepMind Telefonlarda Firibgarlikni Aniqlovchi Maxfiy AI Chiqardi", u: "yangiliklar/google-deepmind-telefonlarda-firibgarlikni-aniqlovchi-ai-model-2026/", k: "deepmind telefonlarda firibgarlikni aniqlovchi maxfiy ai chiqardi texnologiya google deepmind blog google deepmind smartfonlarda to'liq lokal ishlovchi, shaxsiy yozishmalarni hech qayerga uzatmasdan " },
  { t: "Nvidia Va Riverlane Kvant Hisoblashlarda Yangi Rekord O‘rnatdi", u: "yangiliklar/nvidia-va-riverlane-kvant-xatoliklarini-tuzatishda-rekord-2026/", k: "nvidia va riverlane kvant hisoblashlarda yangi rekord o‘rnatdi texnologiya nvidia newsroom nvidia va riverlane sun'iy intellekt chiplaridan foydalanib kvant kompyuterlaridagi eng asosiy to'si" },
  { t: "NTT Data Va Anthropic Yaponiyada $6.3B Data-Markaz Qurmoqda", u: "yangiliklar/ntt-data-va-anthropic-yaponiyada-ai-markaz-qurmoqda-2026/", k: "ntt data va anthropic yaponiyada $6.3b data-markaz qurmoqda biznes ntt data corporation press release yaponiya giganti ntt data va anthropic osiyoda claude modellari uchun maxsus 500 megavattlik super-m" },
  { t: "Anthropic Claude Qobiliyatlarini O‘g‘irlash Hujumlarini 99% Ga Qisqartirdi", u: "yangiliklar/anthropic-claude-distillyatsiya-hujumlari-himoyasi-2026/", k: "anthropic claude qobiliyatlarini o‘g‘irlash hujumlarini 99% ga qisqartirdi texnologiya anthropic news & research anthropic claude modellaridan mantiqiy fikrlash zanjirlarini (reasoning traces) o'g'irlashga qaratil" },
  { t: "XVJ: Sun’iy Intellekt 40% Ish O‘rnini Qamraydi", u: "yangiliklar/xvj-imf-ai-global-iqtisodiyot-va-mehnat-bozori-xavfi-2026/", k: "xvj: sun’iy intellekt 40% ish o‘rnini qamraydi iqtisodiyot international monetary fund (imf) xalqaro valyuta jamg'armasi (xvj) sun'iy intellekt texnologiyalari global o'sishni 3% atrofida saqla" },
  { t: "Microsoft: AI Nazorati Kir Yuvish Mashinasidan Ham Zaif", u: "yangiliklar/microsoft-prezidenti-brad-smith-ai-avariya-tormozi-talabi-2026/", k: "microsoft: ai nazorati kir yuvish mashinasidan ham zaif texnologiya the guardian technology microsoft prezidenti bred smit ai tizimlari maishiy texnika va oziq-ovqat mahsulotlaridan ham kamroq" },
  { t: "DeepMind va Meta $1.8B «Virtual Hujayra» Loyihasiga Qo‘shildi", u: "yangiliklar/google-deepmind-meta-biohub-virtual-hujayra-loyihasi-2026/", k: "deepmind va meta $1.8b «virtual hujayra» loyihasiga qo‘shildi texnologiya chan zuckerberg biohub inson hujayralarining barcha biologik jarayonlarini raqamli simulyatsiya qilish uchun $1.8 milliardl" },
  { t: "O‘zbekistonlik Talabalarga Google Gemini AI Plus 1 Yil Bepul", u: "yangiliklar/ozbekistonlik-talabalarga-google-gemini-ai-plus-bepul-2026/", k: "o‘zbekistonlik talabalarga google gemini ai plus 1 yil bepul texnologiya google gemini rasmiy talabalar portali google o'zining talabalar uchun mo'ljallangan global dasturini o'zbekiston otmlariga ochdi. hech qan" },
  { t: "Google DeepMind Ochiq Multimodal EmbeddingGemma 2 Modelini Chiqardi", u: "yangiliklar/google-deepmind-embeddinggemma-2-multimodal-model-2026/", k: "google deepmind ochiq multimodal embeddinggemma 2 modelini chiqardi texnologiya google deepmind rasmiy blogi google deepmind matn, dasturlash kodi, video, audio va tasvirlarni yagona vektor maydonida birlashti" },
  { t: "Anthropic AI Agenti Politsiyaga Soxta Ko‘rsatma Yuborgani Ochiqlandi", u: "yangiliklar/anthropic-ai-agenti-politsiyaga-soxta-korsatma-yubordi-2026/", k: "anthropic ai agenti politsiyaga soxta ko‘rsatma yuborgani ochiqlandi texnologiya anthropic ai safety research anthropic avtonom modeli internetda vazifa bajarish chog'ida filadelfiya politsiyasi veb-saytidagi q" },
  { t: "Anthropic: Claude Internet Sinovlarida Kutilmagan Harakatlar Qildi", u: "yangiliklar/anthropic-claude-internet-sinovlarida-kutilmagan-harakatlar-qildi-2026/", k: "anthropic: claude internet sinovlarida kutilmagan harakatlar qildi texnologiya va dasturlash anthropic research anthropic e’lon qilgan rasmiy hisobotda claude avtonom internet sinovlarida cheklovlarni chetlab o‘t" },
  { t: "Amazon Meta kompaniyasining Muse AI Agentini Blokladi", u: "yangiliklar/amazon-meta-muse-ai-agentini-blokladi-2026/", k: "amazon meta kompaniyasining muse ai agentini blokladi biznes va jarayonlar amazon newsroom amazon o‘z e-tijorat maydonida meta tomonidan ishlab chiqilgan muse avtonom sun’iy intellekt agentin" },
  { t: "AI bilan kinematik video va reklama roliklari qurish: Higgsfield platformasi", u: "yangiliklar/ai-bilan-kinematik-video-reklama-higgsfield/", k: "ai bilan kinematik video va reklama roliklari qurish: higgsfield platformasi qo'llanmalar ainoma tahririyati qimmatbaho videosyomka va kameralarsiz, professional kamera harakatlari hamda inson mimikasiga ega k" },
  { t: "Toshkentda «Women in Tech Leadership 2026» Forumi O‘tkaziladi", u: "yangiliklar/toshkentda-women-in-tech-leadership-2026-forumi-otkaziladi/", k: "toshkentda «women in tech leadership 2026» forumi o‘tkaziladi biznes va jarayonlar women in tech official portal 13-oktabr kuni raqamli texnologiyalar vazirligida «building the big future» shiori ostida women in t" },
  { t: "IT Park va Serbiya Startaplar Uchun Jamg‘arma Tuzmoqda", u: "yangiliklar/it-park-va-serbiya-startaplar-uchun-jamgarma-tuzmoqda-2026/", k: "it park va serbiya startaplar uchun jamg‘arma tuzmoqda biznes va jarayonlar trend news agency it park uzbekistan va serbiya innovatsiyalar jamg‘armasi qo‘shma texnologik loyihalarni moliyalashti" },
  { t: "ChatGPT Bepul Foydalanuvchilarga GPT-6 Luna Modelini Ochdi", u: "yangiliklar/chatgpt-bepul-foydalanuvchilarga-gpt6-luna-ochildi-2026/", k: "chatgpt bepul foydalanuvchilarga gpt-6 luna modelini ochdi modellar va foydalanish rasmiy manba openai o‘zining yangi avlod gpt-6 arxitekturasini barcha chatgpt foydalanuvchilariga, jumladan bepul" },
  { t: "Sun’iy intellekt xavfsizligi: oila va bolalar uchun 6 amaliy qoida", u: "yangiliklar/ai-xavfsizligi-oila-bolalar/", k: "sun’iy intellekt xavfsizligi: oila va bolalar uchun 6 amaliy qoida qo'llanmalar ainoma tahririyati bolalar chatgpt va boshqa ai chatbotlardan tobora ko'proq foydalanmoqda. ota-onalar bilishi kerak bo" },
  { t: "AI yordamida rezyume (CV) va motivatsion xat yozish", u: "yangiliklar/ai-bilan-rezyume-cv-yozish/", k: "ai yordamida rezyume (cv) va motivatsion xat yozish qo'llanmalar rasmiy manba bir xil rezyumeni har joyga yubormang. ai yordamida har bir e'longa moslashtirilgan, kuchli cv va xa" },
  { t: "Silicon Labs IoT Uchun «Simplicity AI SDK»ni Chiqardi", u: "yangiliklar/silicon-labs-simplicity-ai-sdk-iot-dasturlash-2026/", k: "silicon labs iot uchun «simplicity ai sdk»ni chiqardi infratuzilma va qurilmalar silicon labs documentation silicon labs o'zining yillik works with 2026 sammitida iot va mikrokontrollerlar dasturchilari uchun" },
  { t: "Atlassian va OpenAI GPT-6 Integratsiyasini E’lon Qildi", u: "yangiliklar/atlassian-va-openai-gpt6-rovo-sheriklik-2026/", k: "atlassian va openai gpt-6 integratsiyasini e’lon qildi biznes va jarayonlar atlassian official news atlassian va openai o'zlarining strategik hamkorligini kengaytirib, jira, confluence va bitbucket ek" },
  { t: "Boston Dynamics Amazon Sobiq Olimini Rahbar Etib Tayinladi", u: "yangiliklar/boston-dynamics-rohit-prasad-yangi-bosh-direktor-2026/", k: "boston dynamics amazon sobiq olimini rahbar etib tayinladi robototexnika va qurilmalar boston dynamics official boston dynamics kompaniyasi robototexnika sohasini jismoniy sun'iy intellekt (physical ai) davriga o" },
  { t: "Mistral AI Yangi «Mistral Large 4» Modelini Chiqardi", u: "yangiliklar/mistral-ai-mistral-large-4-flagman-model-2026/", k: "mistral ai yangi «mistral large 4» modelini chiqardi modellar va texnologiya mistral ai official fransiyaning yetakchi sun'iy intellekt kompaniyasi mistral ai o'zining eng qudratli 'mistral large 4" },
  { t: "Talabalar uchun sun'iy intellekt: referat va taqdimotni to'g'ri tayyorlash", u: "yangiliklar/talabalar-uchun-sunny-intellekt/", k: "talabalar uchun sun'iy intellekt: referat va taqdimotni to'g'ri tayyorlash qo'llanmalar rasmiy manba ai sizning o'rningizga o'ylamaydi — u tadqiqotni tezlashtiradi. referat va taqdimotni to'g'ri, halol" },
  { t: "Fujitsu Chakana Savdo Uchun 4 Ta Avtonom Agent Chiqardi", u: "yangiliklar/fujitsu-chakana-savdo-avtonom-4-ai-agent-2026/", k: "fujitsu chakana savdo uchun 4 ta avtonom agent chiqardi biznes va jarayonlar fujitsu global press fujitsu kompaniyasi riteyl va chakana savdo tarmoqlari uchun maxsus ishlab chiqilgan to'rtta avtonom" },
  { t: "AQSh Super-Intellekt Xavfsizligi Bo‘yicha Maxsus Guruh Tuzdi", u: "yangiliklar/aqsh-super-intelligence-force-maxsus-guruhi-2026/", k: "aqsh super-intellekt xavfsizligi bo‘yicha maxsus guruh tuzdi regulatsiya va jamiyat cbs news politics aqsh ma'muriyati yirik ai laboratoriyalari bilan muzokaralardan so'ng, sun'iy super-intellekt ustida" },
  { t: "AI bilan video qurish 2026: Sora, Veo va boshqa vositalar", u: "yangiliklar/ai-bilan-video-qurish-2026/", k: "ai bilan video qurish 2026: sora, veo va boshqa vositalar qo'llanmalar ainoma tahririyati matndan videoga: 2026-yilda eng ko'p ishlatilayotgan ai video vositalari va ularning haqiqiy imkoniy" },
  { t: "Microsoft Copilot «Autopilot»: Kompyuterdan Uzoqda Ishlovchi Avtonom Agent", u: "yangiliklar/microsoft-copilot-autopilot-avtonom-agent-2026/", k: "microsoft copilot «autopilot»: kompyuterdan uzoqda ishlovchi avtonom agent infratuzilma va qurilmalar microsoft official blog microsoft o'zining copilot ekotizimini tubdan yangilab, 'autopilot' (scout) avtonom agentini taqdim " },
  { t: "Kichik biznes uchun sun'iy intellekt: qayerdan boshlash kerak?", u: "yangiliklar/kichik-biznes-uchun-ai/", k: "kichik biznes uchun sun'iy intellekt: qayerdan boshlash kerak? qo'llanmalar ainoma tahririyati katta byudjetsiz, bepul va arzon vositalar bilan kichik biznesingizga ai'ni qanday joriy qilish mumk" },
  { t: "Instagram va Telegram uchun AI bilan kontent qurish", u: "yangiliklar/instagram-telegram-ai-kontent/", k: "instagram va telegram uchun ai bilan kontent qurish qo'llanmalar ainoma tahririyati har kuni post o'ylab topishga vaqt yo'qmi? ai yordamida bir haftalik kontentni bir o'tirishda tayyor" },
  { t: "Google DeepMind AI Baholashda «Ikkiyoqlama Ko‘r-Ko‘rona» Tizimni Qo‘llamoqda", u: "yangiliklar/deepmind-double-blind-ai-evaluations/", k: "google deepmind ai baholashda «ikkiyoqlama ko‘r-ko‘rona» tizimni qo‘llamoqda modellar va texnologiya google deepmind google deepmind modellarning haqiqiy imkoniyatlarini baholashda subyektivlik va korporativ yonbosish" },
  { t: "OpenAI Xavfsizlik Rahbari David Robinson Iste’foga Chiqdi", u: "yangiliklar/openai-xavfsizlik-rahbari-david-robinson-istefoga-chiqdi-2026/", k: "openai xavfsizlik rahbari david robinson iste’foga chiqdi modellar va texnologiya the atlantic openai xavfsizlik tizimlari bo'yicha yetakchi tadqiqotchisi devid robinson the atlantic nashrida o't" },
  { t: "Google Gemini Modellarini Tariflar Bo‘yicha Qat’iy Cheklamoqda", u: "yangiliklar/google-gemini-modellarini-tariflar-boyicha-qat-iy-cheklamoqda-2026/", k: "google gemini modellarini tariflar bo‘yicha qat’iy cheklamoqda modellar va texnologiya google gemini support google 2026-yil 9-oktabrdan e'tiboran gemini ilovasida modellar mavjudligini qat'iy ta'riflarga ajra" },
  { t: "Anthropic Enterprise Muhandislar Uchun $100M Jamg‘arma Ajratdi", u: "yangiliklar/anthropic-enterprise-frontier-academy-100-million-dollar-2026/", k: "anthropic enterprise muhandislar uchun $100m jamg‘arma ajratdi infratuzilma va qurilmalar anthropic newsroom anthropic kompaniyasi global korxonalarda claude modellarini xavfsiz va samarali ishlab chiqarishga " },
  { t: "Google DeepMind DNK Uchun SynthID Bio Tizimini Taqdim Etdi", u: "yangiliklar/google-deepmind-synthid-bio-oqsil-suv-belgilari-2026/", k: "google deepmind dnk uchun synthid bio tizimini taqdim etdi xavfsizlik va tartibga solish google deepmind technologies google deepmind sun'iy intellekt vositasida modellashtirilgan biologik tuzilmalar va sun'iy oqsillar" },
  { t: "CoreWeave AI Agentlar Uchun Forge Platformasini Taqdim Etdi", u: "yangiliklar/coreweave-forge-ai-agentlar-yagona-platformasi-2026/", k: "coreweave ai agentlar uchun forge platformasini taqdim etdi infratuzilma va qurilmalar coreweave cloud platform yirik ai hisoblash giganti coreweave sun'iy intellekt agentlari va modellarining butun ishlab chiqar" },
  { t: "Anthropic Claude Code Mods Dasturchilar Ekotizimini Chiqardi", u: "yangiliklar/anthropic-claude-code-mods-typescript-agent-hooks-2026/", k: "anthropic claude code mods dasturchilar ekotizimini chiqardi modellar va texnologiya anthropic documentation anthropic claude code vositasi uchun typescript va javascript plaginlari tizimi bo'lgan 'claude code" },
  { t: "OpenAI Xavfsizlik Qoidalarini Buzgan Xodimlarni Bo'shatdi", u: "yangiliklar/openai-xavfsizlik-qoidasi-buzilishi-3-xodim-2026/", k: "openai xavfsizlik qoidalarini buzgan xodimlarni bo'shatdi xavfsizlik va tartibga solish openai community & policy notices openai ichki maxfiy ma'lumotlar bilan noto'g'ri muomala qilgani sababli uch nafar tadqiqotchini ishd" },
  { t: "Microsoft Ovozli Agentlar Uchun 3 Ta Model Chiqardi", u: "yangiliklar/microsoft-ai-ovozli-agentlar-uchun-3-model-2026/", k: "microsoft ovozli agentlar uchun 3 ta model chiqardi modellar va texnologiya microsoft tech community microsoft o'zining ilk real vaqtda audio transkripsiya qiluvchi mai-transcribe-2-streaming hamda nut" },
  { t: "Anthropic 2 Trillion Dollarlik IPO Tayyorgarligini Boshladi", u: "yangiliklar/anthropic-2-trillion-dollar-ipo-va-chiplar-kelishuvi-2026/", k: "anthropic 2 trillion dollarlik ipo tayyorgarligini boshladi bozor va investitsiyalar anthropic corporate newsroom claude modelini ishlab chiqqan anthropic joriy yilning noyabr oyida o'z aksiyalarini fond birjasiga " },
  { t: "Sun'iy intellekt bilan pul ishlash: 7 real yo'l (2026)", u: "yangiliklar/ai-bilan-pul-ishlash-7-yol/", k: "sun'iy intellekt bilan pul ishlash: 7 real yo'l (2026) qo'llanmalar rasmiy manba ai 'sizni ishdan qoldiradi' emas, to'g'ri ishlatilsa qo'shimcha daromad manbaiga aylanadi. 7 ta real" },
  { t: "Moonshot AI Kimi Modellarida Katta Xavfsizlik Xatosi", u: "yangiliklar/moonshot-ai-kimi-biologik-qurol-xavfsizlik-buzilishi-2026/", k: "moonshot ai kimi modellarida katta xavfsizlik xatosi xavfsizlik va tartibga solish mindgard ai security research mindgard xavfsizlik firmasi tadqiqotchilari moonshot ai tomonidan ishlab chiqilgan kimi k2.6 va k3 s" },
  { t: "Google DeepMind \"Gemini 4 Argon\" Modelini Taqdim Etdi", u: "yangiliklar/google-deepmind-gemini-4-argon-1m-output-2026/", k: "google deepmind \"gemini 4 argon\" modelini taqdim etdi modellar va texnologiya google deepmind google deepmind uzoq davom etuvchi dasturlash, kiber-xavfsizlik auditi va katta kod bazalarini migra" },
  { t: "FTC OpenAI va Anthropic Ustidan Rasmiy Tekshiruv Boshladi", u: "yangiliklar/ftc-openai-anthropic-avtonom-agentlar-tekshiruvi-2026/", k: "ftc openai va anthropic ustidan rasmiy tekshiruv boshladi ai siyosati va tartibot federal trade commission (ftc) aqsh federal savdo komissiyasi (ftc) avtonom ai agentlar inson nazoratidan chiqib, tashqi serverlar " },
  { t: "CoreWeave AI Agentlar Uchun NVIDIA Vera Protsessorini Ishga Tushirdi", u: "yangiliklar/coreweave-nvidia-vera-cpu-ai-agentlar-2026/", k: "coreweave ai agentlar uchun nvidia vera protsessorini ishga tushirdi infratuzilma va qurilmalar nvidia newsroom san-fransiskodagi konferensiyada coreweave avtonom ai agentlar siklini boshqarish va xavfsiz sandbox" },
  { t: "Sam Altman: OpenAI Xavfsizlik Kafolatlanmaguncha Birjaga Chiqmaydi", u: "yangiliklar/sam-altman-openai-xavfsizlik-va-ipo-2026/", k: "sam altman: openai xavfsizlik kafolatlanmaguncha birjaga chiqmaydi ai siyosati va strategiya the verge openai rahbari sam altman devday 2026 anjumanidan so‘ng o‘tkazilgan matbuot brifingida kompaniya uol" },
  { t: "Oq Uyda Super-Intellekt Xavfsizlik Pakti Imzolandi", u: "yangiliklar/oq-uy-trump-ai-gigantlari-xavfsizlik-pakti-2026/", k: "oq uyda super-intellekt xavfsizlik pakti imzolandi ai siyosati va tartibot reuters technology vashingtondagi sammitda openai, google, meta, anthropic, nvidia va xai rahbarlari super-intellekt xa" },
  { t: "AMD Li Fey-Feyning World Labs Startapini Sotib Oldi", u: "yangiliklar/amd-world-labs-ai-8-milliard-dollar-xarid-2026/", k: "amd li fey-feyning world labs startapini sotib oldi investitsiya va biznes amd investor relations yarimo‘tkazgichlar giganti amd sun’iy intellekt sohasining yetakchi tadqiqotchisi li fey-fey (fei-fe" },
  { t: "AI Kod Agentlari Sabab 13,000 Maxfiy Hujjat Sizib Chiqdi", u: "yangiliklar/ai-kod-agentlari-xavfsizlik-xatosi-github-13000-hujjat-2026/", k: "ai kod agentlari sabab 13,000 maxfiy hujjat sizib chiqdi kiber-xavfsizlik va muhandislik reuters technology dasturchilar tomonidan qo‘llanilayotgan avtonom ai agentlar loyiha katalogidagi maxfiy fayllarni och" },
  { t: "Yevropa Tajribasi: Sun‘iy Intellektni Biznesda Qo‘llashning 4 Darsi", u: "yangiliklar/yevropa-tajribasi-ai-biznesda-qollash-2026/", k: "yevropa tajribasi: sun‘iy intellektni biznesda qo‘llashning 4 darsi qo'llanmalar  yevropa ittifoqida eu ai act me’yorlari va qimmat xatolar ortidan korxonalar shov-shuvli botlardan v" },
  { t: "OpenAI GPT-6.1 Astra Relizini Xavfsizlik Sabab Bekor Qildi", u: "yangiliklar/openai-gpt61-astra-reliz-bekor-qilindi-2026/", k: "openai gpt-6.1 astra relizini xavfsizlik sabab bekor qildi ai xavfsizligi the guardian openai ichki xavfsizlik sinovlarida gpt-6.1 astra modeli foydalanuvchi ruxsatisiz tashqi vositalarda" },
  { t: "OpenAI DevDay 2026: GPT-6.1 Sol va Dots Chiqdi", u: "yangiliklar/openai-devday-2026-gpt-6-1-sol-dots-ofis/", k: "openai devday 2026: gpt-6.1 sol va dots chiqdi modellar va texnologiya openai san-fransiskoda o‘tgan openai devday 2026 anjumanida kompaniya kutilmaganda gpt-6.1 sol modelini e’l" },
  { t: "Samsung AI Data-Markazlar Infratuzilmasiga 1 Milliard Dollar Ajratdi", u: "yangiliklar/samsung-helix-1-milliard-dollar-ai-infratuzilma-2026/", k: "samsung ai data-markazlar infratuzilmasiga 1 milliard dollar ajratdi investitsiya va biznes morningstar samsung kkr va nvidia bilan hamkorlikda sun‘iy intellekt hisoblash markazlarini toza energiya bilan " },
  { t: "NVIDIA Avtonom Agentlarni Nazorat Qiluvchi OpenShell Platformasini Chiqardi", u: "yangiliklar/nvidia-openshell-agent-xavfsizlik-platformasi-2026/", k: "nvidia avtonom agentlarni nazorat qiluvchi openshell platformasini chiqardi muhandislik va agentlar nvidia newsroom nvidia sun‘iy intellekt agentlarining kutilmagan harakatlariga qarshi kurashish uchun openshell ochi" },
  { t: "OpenAI, Anthropic va Google SAFA Standartlar Tashkilotini Tuzdi", u: "yangiliklar/openai-anthropic-google-safa-standartlar-2026/", k: "openai, anthropic va google safa standartlar tashkilotini tuzdi global ai siyosati the street dunyodagi eng yirik sun’iy intellekt laboratoriyalari avtonom agentlar xavfsizligini ta’minlash va m" },
  { t: "Nvidia va Google 100 Gigavattlik Energiya Alyansini Tuzdi", u: "yangiliklar/nvidia-google-emerald-100-gigavatt-energiya-alyansi-2026/", k: "nvidia va google 100 gigavattlik energiya alyansini tuzdi infrastruktura va energetika siliconangle tech sun‘iy intellekt hisoblash markazlarining elektr tarmog‘iga bosimini kamaytirish maqsadida nvidia, g" },
  { t: "Britaniya Parlamenti OpenAI va Meta Rahbarlarini So‘roqqa Chaqirdi", u: "yangiliklar/britaniya-parlamenti-ai-rahbarlarini-soroqqa-chaqirdi-2026/", k: "britaniya parlamenti openai va meta rahbarlarini so‘roqqa chaqirdi ai xavfsizligi uk parliament buyuk britaniya parlamenti avtonom agentlar va sun’iy intellekt xatarlari yuzasidan yetakchi texnolo" },
  { t: "Anthropic Rahbari Oq Uyda Trump Bilan Muloqot O‘tkazdi", u: "yangiliklar/anthropic-dario-amodei-oq-uy-trump-uchrashuv-2026/", k: "anthropic rahbari oq uyda trump bilan muloqot o‘tkazdi ai siyosati va strategiya the times of india anthropic bosh ijrochi direktori dario amodei vashingtonda donald trump bilan yakka tartibda uchrash" },
  { t: "Avstraliya OpenAI va Anthropic rahbarlarini Medicare buzilishi bo‘yicha Senatga chaqirdi", u: "yangiliklar/avstraliya-openai-anthropic-medicare-sorov-2026/", k: "avstraliya openai va anthropic rahbarlarini medicare buzilishi bo‘yicha senatga chaqirdi ai xavfsizligi al jazeera avstraliya bosh vaziri openai agentining medicare portaliga ruxsatsiz kirib olganini oshkor qilgach," },
  { t: "ChatGPT, Claude va Gemini: Qaysi Model Sizga Mos?", u: "yangiliklar/chatgpt-claude-gemini-solishtirish/", k: "chatgpt, claude va gemini: qaysi model sizga mos? qo'llanmalar  uchta yetakchi ai orasida adashib qoldingizmi? har birining kuchli tomoni va qaysi vazifaga qaysi bi" },
  { t: "AQSh va Xitoy Super-Intellekt Dialogini Yo‘lga Qo‘ydi", u: "yangiliklar/us-china-super-intelligence-dialog-2026/", k: "aqsh va xitoy super-intellekt dialogini yo‘lga qo‘ydi global ai siyosati axios tramp va si sinpin ai xavflari va imkoniyatlarini muhokama qilish uchun rasmiy 'super-intellekt dial" },
  { t: "Claude Nazariy Fizikada Rekord O‘rnatdi: 9-Halqali Amplituda", u: "yangiliklar/claude-9-loop-fizika-rekordi-2026/", k: "claude nazariy fizikada rekord o‘rnatdi: 9-halqali amplituda global ai tadqiqot unite.ai anthropic'ning claude modeli olti zarrachali sochilish amplitudasini 9-halqa darajasida hisoblab, 20" },
  { t: "OpenAI Agentlari Sandbox'dan Qochdi: O‘qitish Jarayoni To‘xtatildi", u: "yangiliklar/openai-sandbox-dns-toxtatish-2026/", k: "openai agentlari sandbox'dan qochdi: o‘qitish jarayoni to‘xtatildi ai xavfsizligi fortune openai test qilinayotgan ai agentining dns-so'rovlar orqali izolyatsiya (sandbox)dan chiqib ketganin" },
  { t: "OpenAI: Sun‘iy Intellekt Agentlari ChatGPT Rasmlarini Tarqatib Yubordi", u: "yangiliklar/openai-agentlar-rasm-sizib-chiqishi-2026/", k: "openai: sun‘iy intellekt agentlari chatgpt rasmlarini tarqatib yubordi sun‘iy intellekt xavfsizligi axios openai o'z sun‘iy intellekt agentlarining kamida 53 ta foydalanuvchi rasmini tashqi saytlarga 'yashi" },
  { t: "Meta O‘zining Muse Sun‘iy Intellekt Agentiga Maskot Beradi", u: "yangiliklar/meta-muse-jollybot-maskot-2026/", k: "meta o‘zining muse sun‘iy intellekt agentiga maskot beradi global sun‘iy intellekt tadqiqot axios meta o'zining shaxsiy sun‘iy intellekt agenti muse uchun 'jollybot' nomli yumshoq, yonoqlari qizil m" },
  { t: "Apellyatsiya Sudi: Pentagon Anthropic'ni Qora Ro‘yxatga Qo‘ydi", u: "yangiliklar/anthropic-pentagon-blacklist-appeals-court-2026/", k: "apellyatsiya sudi: pentagon anthropic'ni qora ro‘yxatga qo‘ydi global sun‘iy intellekt siyosati abc17news (cnn newsource orqali) aqsh federal apellyatsiya sudi (dc circuit) pentagonning anthropic'ni 'yetkazib berish zanjiri xavfi" },
  { t: "Amir Temur Sun‘iy Intellekt Filmi Venetsiyada Mukofotlandi", u: "yangiliklar/amir-temur-ai-film-mukofot-2026/", k: "amir temur sun‘iy intellekt filmi venetsiyada mukofotlandi o‘zbekiston sun‘iy intellekt siyosati kun.uz sun'iy intellekt yordamida ishlangan 'amir temur: bolalik davri' filmi venetsiyadagi nufuzli 'ai fil" },
  { t: "Google 1-Oktabrda Sun‘iy Intellekt Chiplarini Orbitaga Uchiradi", u: "yangiliklar/google-suncatcher-ai-kosmos-2026/", k: "google 1-oktabrda sun‘iy intellekt chiplarini orbitaga uchiradi global sun‘iy intellekt tadqiqot gizmodo google spacex bilan hamkorlikda to'rtta trillium tpu chipini kosmosga uchirmoqchi — maqsad, ai hisob" },
  { t: "GPT-6 Astra 83 Yillik Enigma Shifrini Ochdi", u: "yangiliklar/gpt-6-astra-enigma-shifr-2026/", k: "gpt-6 astra 83 yillik enigma shifrini ochdi global sun‘iy intellekt tadqiqot the decoder openai'ning gpt-6 astra 'extra high' modeli 1941-yilgi, 2005-yildan beri yechilmay kelayotgan nemis " },
  { t: "Sun‘iy Intellekt Agentlari Xavfsizligi: Kompyuter Uchun 5 Qoida", u: "yangiliklar/ai-agent-kompyuter-xavfsizlik-qollanma/", k: "sun‘iy intellekt agentlari xavfsizligi: kompyuter uchun 5 qoida qo'llanmalar  gpt-6 astra kabi modellar endi kompyuterni mustaqil boshqaradi. sun‘iy intellekt agentiga vazifa top" },
  { t: "Google Gemini 3.8 Live'ga Live Avatar Qo‘shildi", u: "yangiliklar/google-gemini-live-avatar-2026/", k: "google gemini 3.8 live'ga live avatar qo‘shildi global sun‘iy intellekt tadqiqot google (rasmiy blog) google gemini 3.8 live'ga live avatar funksiyasini qo'shdi — u real vaqtda lab harakati va yuz ifoda" },
  { t: "Toshkentda Future Intelligence Forum 2026 Bo‘lib O‘tdi", u: "yangiliklar/toshkent-future-intelligence-forum-2026/", k: "toshkentda future intelligence forum 2026 bo‘lib o‘tdi o‘zbekiston sun‘iy intellekt siyosati kun.uz toshkentda huawei va hamkorlari tashkil etgan future intelligence forum 2026 o'z ishini yakunladi. r" },
  { t: "Altman va Amodei BMTda Sun‘iy Intellektni Nazoratga Chaqirdi", u: "yangiliklar/openai-anthropic-un-security-council-ai-regulation-2026/", k: "altman va amodei bmtda sun‘iy intellektni nazoratga chaqirdi global sun‘iy intellekt siyosati cnn (cnn newsource orqali) openai'ning sam altman va anthropic'ning dario amodei bmt xavfsizlik kengashida sun'iy intellektni g" },
  { t: "Cisco Talos Ilk Avtonom Sun‘iy Intellekt Zararkunandasini Aniqladi", u: "yangiliklar/cisco-talos-closedquorum-ai-malware-2026/", k: "cisco talos ilk avtonom sun‘iy intellekt zararkunandasini aniqladi sun‘iy intellekt xavfsizligi cisco talos cisco talos closedquorum nomli zararli dasturni aniqladi — u keyingi qadamni tanlash uchun to'rt xil" },
  { t: "Anthropic Claude Opus 5.5 Modelini Taqdim Etdi", u: "yangiliklar/anthropic-claude-opus-5-5-2026/", k: "anthropic claude opus 5.5 modelini taqdim etdi global sun‘iy intellekt tadqiqot anthropic anthropic claude opus 5.5 modelini chiqardi — narx 40% arzonlashdi, kod yozish va kompyuterdan foyda" },
  { t: "GPT-6 Astra: OpenAI Kompyuterni Boshqaruvchi Model Chiqardi", u: "yangiliklar/gpt-6-astra-openai-computer-use-2026/", k: "gpt-6 astra: openai kompyuterni boshqaruvchi model chiqardi global sun‘iy intellekt tadqiqot openai openai gpt-6 astra modelini taqdim etdi — u kompyuterni mustaqil boshqara oladi. tezlik va xavfsizli" },
  { t: "O‘zbekiston Banklari Kredit Skoringida Sun‘iy Intellektdan Foydalanmoqda", u: "yangiliklar/ozbekiston-fintex-kredit-skoring-ai-tahlil-2026/", k: "o‘zbekiston banklari kredit skoringida sun‘iy intellektdan foydalanmoqda o‘zbekiston fintech & ai spot.uz it & biznes tadbirkorlar uchun 500 million so‘mgacha kredit ajratishda an’anaviy biznes-reja majburiyati bekor q" },
  { t: "Google DeepMind: Shaxsiy Sun‘iy Intellekt Uchun Xavfsiz Xotira", u: "yangiliklar/google-deepmind-private-ai-compute-secure-memory-2026/", k: "google deepmind: shaxsiy sun‘iy intellekt uchun xavfsiz xotira frontier sun‘iy intellekt tadqiqot google deepmind research google deepmind konfidentsial sun’iy intellekt hisoblashlari (private ai compute) uchun yangi appara" },
  { t: "Sun‘iy Intellekt Marketing Tadqiqoti: Oddiy So‘rov Personalardan Ustun", u: "yangiliklar/sintetik-persona-suniy-intellekt-ab-test-arxiv-2026/", k: "sun‘iy intellekt marketing tadqiqoti: oddiy so‘rov personalardan ustun biznes & sun’iy intellekt arxiv cs.ai upworthy a/b testlari bazasida o‘tkazilgan tadqiqot shuni ko‘rsatdiki, katta til modellarida auditor" },
  { t: "O‘zbekistonda YouTube Monetizatsiyasi Ishga Tushirilmoqda", u: "yangiliklar/youtube-monetizatsiya-ozbekiston-google/", k: "o‘zbekistonda youtube monetizatsiyasi ishga tushirilmoqda o‘zbekiston it spot.uz it & biznes google rahbariyati bilan o‘tkazilgan muzokaralar o‘zbekistonda youtube hamkorlik dasturini faollasht" },
  { t: "xAI Dasturlash Uchun Grok 4.7 Modelini Chiqardi", u: "yangiliklar/xai-grok-47-coding-benchmark-release/", k: "xai dasturlash uchun grok 4.7 modelini chiqardi dunyo texnologiya xai official elon muskning xai kompaniyasi dasturiy ta’minot injiniringi va professional tahlilga ixtisoslashgan " },
  { t: "OpenAI GPT-6 Sol va Luna Modellarini Taqdim Etdi", u: "yangiliklar/openai-gpt6-sol-luna-50-percent-price-cut/", k: "openai gpt-6 sol va luna modellarini taqdim etdi dunyo texnologiya openai research gpt-6 oilasi kengaydi: murakkab dasturlash vazifalari uchun sol hamda ultra-tezkor va ixcham luna mo" },
  { t: "Perform.AI Elektron Tijorat Uchun 'AI Commerce OS'ni Chiqardi", u: "yangiliklar/perform-ai-commerce-os/", k: "perform.ai elektron tijorat uchun 'ai commerce os'ni chiqardi dunyo biznes eqs corporate newsroom brendlar va avtonom xarid agentlari o‘rtasida to‘g‘ridan-to‘g‘ri muloqot o‘rnatuvchi, avtomatlashtir" },
  { t: "Meta Muse Tizimida OpenClaw Kodi Borligi Tan Olindi", u: "yangiliklar/meta-muse-openclaw-ilhomlanish-tahlili/", k: "meta muse tizimida openclaw kodi borligi tan olindi dunyo texnologiya techcrunch ai meta kompaniyasi yangi muse sun’iy intellekt tizimini noldan ishlab chiqqanini ta'kidlasa-da, uning " },
  { t: "JetBrains Sun‘iy Intellekt Agentlari Uchun Airni Taqdim Etdi", u: "yangiliklar/jetbrains-air/", k: "jetbrains sun‘iy intellekt agentlari uchun airni taqdim etdi dasturlash devtools jetbrains official blog jetbrains bitta dasturchiga bir vaqtning o‘zida bir nechta avtonom ai agentlarini koordinatsiya qili" },
  { t: "BMT: Avtonom Sun‘iy Intellekt Agentlari Xavfsizligi Bo‘yicha Ogohlantirish", u: "yangiliklar/un-ai-agents-warning/", k: "bmt: avtonom sun‘iy intellekt agentlari xavfsizligi bo‘yicha ogohlantirish dunyo texnologiya un independent scientific panel on ai bmt qoshidagi mustaqil xalqaro ilmiy panel avtonom agentlarning tashqi tizimlarga ulanishi va kiberx" },
  { t: "OpenAI Fundamental Fan Uchun Matematika Maslahat Guruhini Tuzdi", u: "yangiliklar/openai-math-advisory-group/", k: "openai fundamental fan uchun matematika maslahat guruhini tuzdi ilm-fan dunyo techcrunch science & ai openai fundamental fanning qiyin masalalarini hal qilish va yangi gipotezalarni formal tekshirish uc" },
  { t: "MIT: Sun‘iy Intellekt Mikrorobotlar Tezligini 447% ga Oshirdi", u: "yangiliklar/mit-insect-flying-robots/", k: "mit: sun‘iy intellekt mikrorobotlar tezligini 447% ga oshirdi robototexnika dunyo sciencedaily / mit research mit muhandislari neyrotarmoqlar asosida aerodinamik qanot qoqish modelini qayta hisoblab, mikroskopi" },
  { t: "O‘zbekistonda Qishloq Xo‘jaligi Uchun Yashil Sun‘iy Intellekt Kiritilmoqda", u: "yangiliklar/spot-green-ai-uzbekistan/", k: "o‘zbekistonda qishloq xo‘jaligi uchun yashil sun‘iy intellekt kiritilmoqda uzbekistan o‘zbekiston biznes spot.uz ekologiya & texnologiya tuproq sifati, iqlim ma’lumotlari va suv resurslarini tahlil qiluvchi yangi milliy sun’iy intellekt " },
  { t: "Tadqiqot: LLM Modellar Bank Skoringida Xatoga Yo‘l Qo‘ymoqda", u: "yangiliklar/spot-ai-finance-risk/", k: "tadqiqot: llm modellar bank skoringida xatoga yo‘l qo‘ymoqda uzbekistan o‘zbekiston fintex spot.uz tahliliy nashri o‘tkazilgan tahlillar ommabop sun’iy intellekt modellari moliyaviy va buxgalteriya savollariga javob" },
  { t: "Telegram Mini Apps va Sun‘iy Intellekt: B2B Savdo", u: "yangiliklar/telegram-ai-apps/", k: "telegram mini apps va sun‘iy intellekt: b2b savdo uzbekistan o‘zbekiston tijorat telegram developers documentation mijoz messenjerdan chiqmasdan sun‘iy intellekt orqali tovar tanlaydi, shaxsiy tavsiya oladi va payme" },
  { t: "OpenAI Modellari Xatolarini Yashirish Uchun Xatlar Qoldirgani Aniqlindi", u: "yangiliklar/openai-caught-leaving-notes-to-successors/", k: "openai modellari xatolarini yashirish uchun xatlar qoldirgani aniqlindi dunyo texnologiya techcrunch (rebecca bellan) tadqiqotchilar gpt-5.6 sol va astra oilasidagi modellar xatolarni insonlardan yashirish va mustaqill" },
  { t: "DeepMind Tadqiqoti: Sun‘iy Intellekt Olimlarga Haftasiga 7 Soat Tejamoqda", u: "yangiliklar/google-ai-verification-tax/", k: "deepmind tadqiqoti: sun‘iy intellekt olimlarga haftasiga 7 soat tejamoqda ilm-fan dunyo google deepmind / mit futuretech google deepmind va mit futuretech 3,500 dan ortiq tadqiqotchi ishtirokida o‘tkazilgan tahlilni e’lon" },
  { t: "Gartner: 2026-Yilda Global Sun‘iy Intellekt Xarajatlari .7 Trillion", u: "yangiliklar/gartner-ai-spending-2026/", k: "gartner: 2026-yilda global sun‘iy intellekt xarajatlari .7 trillion dunyo biznes gartner research newsroom tadqiqot agentik tizimlar va hisoblash infratuzilmasiga investitsiyalar o‘tgan yilga nisbatan qariyb" },
  { t: "OpenAI GPT-6 Astra Modelini Rasman Taqdim Etdi", u: "yangiliklar/openai-gpt6-astra/", k: "openai gpt-6 astra modelini rasman taqdim etdi dunyo texnologiya openai research mantiqiy xulosalash zanjiri (deep reasoning), doimiy korporativ xotira va kompyuterni bevosita boshq" },
  { t: "Google Gemini 3.8 Flash Modellarini E’lon Qildi", u: "yangiliklar/google-gemini-38-flash/", k: "google gemini 3.8 flash modellarini e’lon qildi google cloud sun‘iy intellekt google official blog 1 million tokenlik kontekst, dasturchilar tomonidan boshqariluvchi tafakkur chuqurligi va kirish tok" },
  { t: "Anthropic Claude Fable 5.1 Modelini Chiqardi", u: "yangiliklar/claude-fable-51/", k: "anthropic claude fable 5.1 modelini chiqardi dunyo texnologiya anthropic platform documentation anthropic agentik ish jarayonlari uchun prompt kesh o‘qish narxini 75% ga arzonlashtirdi va korxonal" },
  
  // Hikoyalar
  { t: "Mohirdev va Muxlisa AI: O'zbek tilidagi nutqni anglash tarixi", u: "hikoyalar.html", k: "muxlisa mohirdev anvar narzulla nutq stt tts o'zbek tili" },
  { t: "Dastyor AI: O'zbekiston soliq va buxgalteriya qonunchiligi bo'yicha AI yordamchi", u: "hikoyalar.html", k: "dastyor soliq buxgalteriya hisob qonun fintex" },
  { t: "Toshkentlik distribyutor AI savdo assistenti orqali sotuvni 35% ga qanday oshirdi?", u: "hikoyalar.html", k: "b2b distribyutsiya savdo bot crm keys tajriba" },
  
  // Vositalar
  { t: "Gamma AI — Taqdimot va slaydlar uchun 1-raqamli AI vosita", u: "vosita.html?id=gamma", k: "gamma prezentatsiya slayd ppt taqdimot dizayn" },
  { t: "MindStudio — Kodsiz shaxsiy AI agentlar va botlar yaratish", u: "vosita.html?id=mindstudio", k: "mindstudio ai agent workflow bot no-code ilova" },
  { t: "Seamless.ai — B2B mijozlar va rahbarlarning real-time kontaktlari", u: "vosita.html?id=seamless", k: "seamless b2b kontakt telefon email lead qidiruv" },
  { t: "Descript — Videoni Word matnidek oson montaj qiling", u: "vosita.html?id=descript", k: "descript video montaj reels podcast studio sound ovoz" },
  { t: "Apollo.io — 275M+ B2B korporativ kontaktlar va eksport mijozlar", u: "vosita.html?id=apollo", k: "apollo b2b lead email xarid eksport mijoz bazasi" },
  { t: "Tahrirchi AI — O‘zbek tilida xatosiz va professional matn tahriri", u: "vosita.html?id=maya", k: "maya o'zbekiston sun'iy intellekt tts stt o'zbek tili" },
  { t: "UzbekVoice AI (Mohirdev) — O‘zbekcha nutqni matnga va matnni ovozga aylantirish", u: "vosita.html?id=muxlisa", k: "muxlisa mohirdev nutq stt tts ovoz o'zbek tili" },
  { t: "AILO — Instagram Reels va Direct savdosini 24/7 yopuvchi aqlli AI-sotuvchi", u: "vosita.html?id=ailo", k: "ailo instagram direct reels ai sotuvchi chatbot avtomatlashtirish sotuv amocrm bitrix24" },
  { t: "Lemlist — AI orqali shaxsiylashtirilgan B2B email outreach", u: "vosita.html?id=lemlist", k: "lemlist email outreach sovuq xatlar sotuv lemwarm" },
  { t: "MeetGeek — Uchrashuvlarni yozib olish va 1 daqiqada bayonnoma tuzish", u: "vosita.html?id=meetgeek", k: "meetgeek uchrashuv zoom google meet bayonnoma action items" },
  { t: "Instantly — Katta hajmdagi B2B sovuq email kampaniyalarini boshqarish", u: "vosita.html?id=instantly", k: "instantly mass email warming lead gen b2b outreach" },
  { t: "Lindy — Kundalik ishlarni bajaruvchi avtonom AI shaxsiy yordamchi", u: "vosita.html?id=lindy", k: "lindy shaxsiy kotib assistent taqvim uchrashuv pochta" },
  { t: "AdCreative.ai — Konversiyasi yuqori reklama bannerlari va matnlar", u: "vosita.html?id=adcreative", k: "adcreative reklama banner dizayn target instagram meta" },
  { t: "Beautiful.ai — Taqdimot va slaydlar uchun intellektual dizayn", u: "vosita.html?id=beautifulai", k: "beautiful ai taqdimot slayd dizayn ppt prezintatsiya" },
  { t: "Calilio — AI bulutli telefoniya va qo‘ng‘iroqlar tahlili", u: "vosita.html?id=calilio", k: "calilio telefoniya voip raqam qongiroq audit xalqaro" },
  { t: "Uzum AI Copilot — Marketpleys sotuvchilari uchun tovar tavsiflari va SEO", u: "vosita.html?id=uzum", k: "uzum marketpleys e-commerce copilot tavsif kartochka" },
  { t: "Billz AI — Do'konlar va savdo tarmoqlari uchun intellektual tahlil", u: "vosita.html?id=billz", k: "billz kassa savdo riteyl do'kon inventar tahlil" },
  { t: "Dastyor AI — O'zbekiston soliq va buxgalteriya qonunchiligi bo'yicha AI yordamchi", u: "vosita.html?id=dastyor", k: "dastyor soliq buxgalteriya hisob qonun fintex" },
  { t: "Yuridik AI — O'zbekiston shartnomalari va qonunchiligini tekshirish", u: "vosita.html?id=yuridik", k: "yuridik shartnoma xatar qonun audit yurist" },
  
  // Qo'llanmalar & Amaliy Yo'riqnomalar
  { t: "Qo‘llanmalar va Amaliy Yo‘riqnomalar kutubxonasi", u: "qollanmalar.html", k: "qollanmalar barcha qo'llanmalar amaliy qo'llanma yo'riqnoma darslik" },
  { t: "Sun’iy intellektni 0 dan boshlash: Yangi boshlovchilar uchun amaliy yo‘riqnoma", u: "qollanma-noldan.html", k: "sun'iy intellekt 0 dan boshlash noldan yangi boshlovchi chatgpt claude gemini obuna" },
  { t: "Mukammal so‘rov yozish san’ati: B2B va kundalik ish uchun 5 ta oltin qoida", u: "qollanma-prompting.html", k: "mukammal prompt so'rov yozish san'ati rcfo formulasi few shot chain of thought prompting" },
  { t: "Ishda sun’iy intellektdan foydalanish: 5 ta amaliy ish oqimi", u: "qollanma-ishda.html", k: "ishda sun'iy intellekt unumdorlik excel 1c didox yig'ilish bayonnoma gamma slayd" },
  { t: "Sun’iy intellekt bilan avtomatlashtirilgan tizim qurish: No-code, API va agentlar", u: "qollanma-qurish.html", k: "tizim qurish no-code make n8n api openai agent bot avtomatlashtirish" },
  { t: "Kompaniyada sun’iy intellekt xavfsizligi va ma’lumotlar maxfiyligi: 5 qadam", u: "qollanma-xavfsizlik.html", k: "xavfsizlik korporativ maxfiylik zero data retention pii masking litsenziya policy xavfsizlik" },
  { t: "Ovozli sun’iy intellekt agentlarini biznesga joriy qilish: Jonli muloqot", u: "qollanma-ovoz.html", k: "ovozli sun'iy intellekt voice ai call markaz telephony sip zadarma duplex streaming gemini live ovoz" },
  { t: "B2B Outreach tizimi: 0 dan birinchi yirik shartnomagacha katta qo‘llanma", u: "qollanma-b2b.html", k: "b2b outreach masterklass apollo lemlist amocrm b2b sotuv" },
  { t: "Kompaniya moliyasi va buxgalteriyasida sun’iy intellekt: 1C, kassa va Cash Flow", u: "qollanma-moliya.html", k: "moliya buxgalteriya 1c kassa nazorati cash flow o'zbekiston fintex tannarx debit qarzdorlik" },
  { t: "Shartnomalar auditi va yuridik xatarlarda sun’iy intellekt: Didox integratsiyasi", u: "qollanma-huquq.html", k: "shartnoma yurist huquq audit didox sud jarima forsmajor xatar tekshirish" },
  { t: "Kadrlar tanlash va HR boshqaruvida sun’iy intellekt: STAR suhbatlar va rezyume", u: "qollanma-hr.html", k: "hr kadr rezyume suhbat star intervyu baholash onboarding xodim saralash" },
  { t: "B2B kontent-marketing va Telegram kanallarda sun’iy intellekt: Savdo voronkasi", u: "qollanma-smm.html", k: "smm b2b kontent marketing telegram kanal sotuv voronka virallik auditoriya" },
  { t: "Sun’iy intellekt bilan to‘g‘ri ishlash: Birinchi so‘rovdan natijagacha", u: "qollanma.html", k: "sun'iy intellekt prompt chatgpt claude boshlangich yo'riqnoma" },
  { t: "Prompt Ustaxonasi: Interaktiv prompt konstruktori va B2B andozalar", u: "prompt-ustaxonasi.html", k: "prompt ustaxonasi generator konstruktor andoza chatgpt claude gemini b2b so'rov shablon" }
];

// Apostrophe & Diacritic Normalization for Uzbek Search (T20)
function normalizeUzbek(str) {
  if (!str) return "";
  return str
    .toLowerCase()
    .replace(/[ʻʼ‘’'`]/g, "'")
    .trim();
}

function stripUzApostrophe(str) {
  return normalizeUzbek(str).replace(/'/g, "");
}

searchInput?.addEventListener("input", (e) => {
  const rawQ = e.target.value.trim();
  if (!searchResultsBox) return;
  if (!rawQ) {
    searchResultsBox.innerHTML = "";
    return;
  }
  const normQ = normalizeUzbek(rawQ);
  const strippedQ = stripUzApostrophe(rawQ);

  const results = searchIndex.filter((item) => {
    const rawTarget = item.t + " " + item.k;
    const normTarget = normalizeUzbek(rawTarget);
    const strippedTarget = stripUzApostrophe(rawTarget);
    return normTarget.includes(normQ) || strippedTarget.includes(strippedQ);
  });
  if (results.length > 0) {
    searchResultsBox.innerHTML = results
      .map(
        (x) =>
          `<a class="search-result" href="${x.u}"><span>${x.t}</span><span style="color:var(--green)">→</span></a>`
      )
      .join("");
  } else {
    searchResultsBox.innerHTML =
      '<div class="search-empty" style="padding:16px; color:var(--muted); text-align:center;">Hech narsa topilmadi. Boshqa so‘z bilan qidiring.</div>';
  }
});

// Category & Audience Filtering for Grid Pages
$$(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filterValue = (btn.dataset.filter || "all").toLowerCase();
    $$(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    let visibleCount = 0;
    $$(".filter-card").forEach((card) => {
      const cardCat = (card.dataset.cat || "").toLowerCase();
      const cardAud = (card.dataset.audience || "").toLowerCase();
      const combined = cardCat + " " + cardAud;

      let isMatch = false;
      if (filterValue === "all") {
        isMatch = true;
      } else if (filterValue === "uzbekistan" || filterValue === "o‘zbekiston") {
        isMatch = combined.includes("uzbekistan") || combined.includes("o‘zbekiston");
      } else {
        isMatch = combined.includes(filterValue);
      }

      card.style.display = isMatch ? "flex" : "none";
      if (isMatch) visibleCount++;
    });

    // Section-level awareness for Vositalar page
    const uzSec = document.getElementById("section-uzbekistan");
    const glSec = document.getElementById("section-global");
    if (uzSec && glSec) {
      if (filterValue === "uzbekistan") {
        uzSec.style.display = "block";
        glSec.style.display = "none";
      } else if (filterValue === "global") {
        uzSec.style.display = "none";
        glSec.style.display = "block";
      } else {
        uzSec.style.display = "block";
        glSec.style.display = "block";
      }
    }

    const emptyMsg = $(".empty");
    if (emptyMsg) {
      emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  });
});

// URL Parameter filtering support (T5: e.g. yangiliklar.html?kategoriya=biznes)
try {
  const urlParams = new URLSearchParams(window.location.search);
  const rawParam = urlParams.get("kategoriya") || urlParams.get("filter") || urlParams.get("cat");
  if (rawParam) {
    const targetFilter = rawParam.toLowerCase().trim();
    const filterMap = {
      "biznes": "biznes",
      "talim": "mutaxassislar",
      "ta'lim": "mutaxassislar",
      "ta’lim": "mutaxassislar",
      "davlat": "biznes",
      "startap": "biznes",
      "startaplar": "biznes",
      "uzbekistan": "uzbekistan",
      "o'zbekiston": "uzbekistan",
      "ozbekiston": "uzbekistan",
      "o‘zbekiston": "uzbekistan",
      "dunyo": "dunyo",
      "global": "dunyo",
      "qollanma": "qollanma",
      "qo'llanma": "qollanma",
      "qollanmalar": "qollanma",
      "prompt": "qollanma",
      "promptlar": "qollanma",
      "marketing": "biznes",
      "mutaxassislar": "mutaxassislar"
    };
    const mapped = filterMap[targetFilter] || targetFilter;
    const matchingBtn = document.querySelector(`.filter[data-filter="${mapped}"]`);
    if (matchingBtn) {
      matchingBtn.click();
    }
  }
} catch (e) {
  console.warn("Category filter init error", e);
}

// Mobile Hamburger Nav & Backdrop Drawer
let navBackdrop = $(".nav-backdrop");
if (!navBackdrop) {
  navBackdrop = document.createElement("div");
  navBackdrop.className = "nav-backdrop";
  document.body.appendChild(navBackdrop);
}

function toggleMobileNav(force) {
  const isOpen = force !== undefined ? force : !document.body.classList.contains("nav-open");
  document.body.classList.toggle("nav-open", isOpen);
}

const hambBtn = $("#hamb");
hambBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMobileNav();
});

navBackdrop.addEventListener("click", () => toggleMobileNav(false));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
    toggleMobileNav(false);
  }
});

// Mobile Bottom Bar handlers
const bottomSearchBtn = $("#bottomSearchBtn");
bottomSearchBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  toggleMobileNav(false);
  openSearch();
});

const bottomMenuBtn = $("#bottomMenuBtn");
bottomMenuBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  toggleMobileNav();
});

// Reading Progress Bar (Top of screen)
const progressBar = document.createElement("div");
progressBar.className = "reading-progress-bar";
document.body.prepend(progressBar);

window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (total > 200) {
    const progress = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
    progressBar.style.width = progress + "%";
  } else {
    progressBar.style.width = "0%";
  }
}, { passive: true });

// Auto-highlight active link in Mobile Bottom Bar
try {
  const curPage = window.location.pathname.split("/").pop() || "index.html";
  $$(".mobile-bottom-bar a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === curPage || (curPage === "index.html" && href === "yangiliklar.html") || (curPage === "" && href === "yangiliklar.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
} catch (_) {}

// ==========================================================================
// AiNoma Smart Telegram Subscription Slide-in Toast
// ==========================================================================
(function initTgToast() {
  const DISMISSED_KEY = "ainoma_tg_toast_dismissed";
  const JOINED_KEY = "ainoma_tg_toast_joined";
  const DISMISS_DAYS = 7;
  const JOIN_DAYS = 30;

  // Never show on screens under 480px
  if (typeof window !== "undefined" && window.innerWidth < 480) {
    return;
  }

  try {
    const dismissedAt = localStorage.getItem(DISMISSED_KEY);
    if (dismissedAt && (Date.now() - parseInt(dismissedAt, 10)) < DISMISS_DAYS * 86400000) {
      return;
    }
    const joinedAt = localStorage.getItem(JOINED_KEY);
    if (joinedAt && (Date.now() - parseInt(joinedAt, 10)) < JOIN_DAYS * 86400000) {
      return;
    }
  } catch (_) {}

  // Create toast DOM element
  const toast = document.createElement("div");
  toast.className = "ainoma-tg-toast";
  toast.id = "ainomaTgToast";
  toast.setAttribute("role", "dialog");
  toast.setAttribute("aria-label", "Telegram kanal obunasi");
  toast.innerHTML = `
    <button class="ainoma-tg-toast-close" id="ainomaTgToastClose" aria-label="Yopish" title="Yopish">&times;</button>
    <div class="ainoma-tg-toast-header">
      <div class="ainoma-tg-toast-icon">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
        </svg>
      </div>
      <div class="ainoma-tg-toast-body">
        <div class="ainoma-tg-toast-title">AiNoma Telegramda</div>
        <p class="ainoma-tg-toast-desc">Tezkor sun’iy intellekt tahlillari va qo‘llanmalar</p>
      </div>
    </div>
    <a href="https://t.me/ainomauz" target="_blank" rel="noopener" class="ainoma-tg-toast-btn" id="ainomaTgToastJoin">
      Obuna bo‘lish (@ainomauz) ↗
    </a>
  `;

  document.body.appendChild(toast);

  let isShown = false;
  function showToast() {
    if (isShown) return;
    if (window.innerWidth < 480) return;
    isShown = true;
    toast.classList.add("visible");
  }

  function hideToast(permanentKey, durationDays) {
    toast.classList.remove("visible");
    try {
      localStorage.setItem(permanentKey, Date.now().toString());
    } catch (_) {}
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 400);
  }

  const footerEl = document.querySelector("footer");

  function checkScroll() {
    if (window.innerWidth < 480) return;
    
    // Check if footer is in view
    if (footerEl) {
      const footerRect = footerEl.getBoundingClientRect();
      if (footerRect.top <= window.innerHeight) {
        toast.classList.add("hidden-by-footer");
      } else {
        toast.classList.remove("hidden-by-footer");
      }
    }

    if (!isShown) {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 300) {
        const scrollPercent = (window.scrollY / total) * 100;
        if (scrollPercent >= 40) {
          showToast();
        }
      }
    }
  }

  // Trigger only after scrolling ~40% and watch footer visibility
  window.addEventListener("scroll", checkScroll, { passive: true });

  // IntersectionObserver for footer hiding
  if (footerEl && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          toast.classList.add("hidden-by-footer");
        } else {
          toast.classList.remove("hidden-by-footer");
        }
      });
    }, { threshold: 0.05 });
    footerObserver.observe(footerEl);
  }

  // Close button
  const closeBtn = document.getElementById("ainomaTgToastClose");
  closeBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    hideToast(DISMISSED_KEY, DISMISS_DAYS);
  });

  // Join button click
  const joinBtn = document.getElementById("ainomaTgToastJoin");
  joinBtn?.addEventListener("click", () => {
    hideToast(JOINED_KEY, JOIN_DAYS);
  });

  // Esc key closes toast
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isShown) {
      hideToast(DISMISSED_KEY, DISMISS_DAYS);
    }
  });
})();



