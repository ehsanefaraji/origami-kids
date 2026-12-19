// ===== داده‌ی اوریگامی — ۱۲ مدل در ۳ سطح =====
// هر مرحله یک "kind" دارد که رندر SVG مطابق آن را می‌کشد.
// kind‌ها: sq, fh_h, fh_v, fd_tr, fd_tl, fc_tr, fc_tl, fc_br, fc_bl,
//         fc_all, fe_top_c, fe_side_c, ft_down, ft_up, ft_left, ft_right,
//         flip, open_squash, done, tri_start, tri_fold_tip_down, hat_shape,
//         boat_shape, plane_shape, frog_shape, butterfly_shape, tulip_shape,
//         fish_shape, heart_shape, crane_shape, fox_shape, box_shape, rose_shape,
//         star_shape, cat_shape, dog_shape

const ORIGAMI_DATA = {
  levels: [
    { id: 1, name: "خیلی ساده", emoji: "🌟", color: "#4CAF50", desc: "برای کوچک‌ترین‌ها" },
    { id: 2, name: "ساده", emoji: "⭐", color: "#FF9800", desc: "کمی چالش بیشتر" },
    { id: 3, name: "متوسط", emoji: "🏆", color: "#F44336", desc: "نقشه‌های پیچیده‌تر" }
  ],
  models: [
    // ============ سطح ۱ ============
    {
      id: "boat", title: "قایق کاغذی", emoji: "⛵", level: 1,
      color: "#4FC3F7", time: "۵ دقیقه", paper: "مربعی آبی",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی آبی بردار و روی میز بگذار." },
        { kind: "fh_h", text: "کاغذ را از وسطِ افقی تا کن؛ لبه‌ی بالا را به لبه‌ی پایین ببر." },
        { kind: "fd_tr", text: "حالا مثلث به‌دست‌آمده را از وترِ پایین تا بالا تا کن." },
        { kind: "flip", text: "کاغذ را برگردان." },
        { kind: "fe_side_c", text: "لبه‌های چپ و راست را به خطِ وسط تا کن." },
        { kind: "open_squash", text: "با دست، قایق را از وسط باز کن و شکل بگیر." },
        { kind: "boat_shape", text: "قایق آماده شد! می‌توانی روی آب بگذاریش." }
      ]
    },
    {
      id: "plane", title: "هواپیمای کاغذی", emoji: "✈️", level: 1,
      color: "#81C784", time: "۵ دقیقه", paper: "مستطیلی سفید",
      steps: [
        { kind: "sq", text: "یک برگه‌ی مستطیلی A4 بردار." },
        { kind: "fh_v", text: "از وسطِ عمودی تا کن؛ یک طوردوزاده می‌شود." },
        { kind: "fc_tr", text: "گوشه‌ی بالا-راست را به خطِ وسط تا کن." },
        { kind: "fc_tl", text: "گوشه‌ی بالا-چپ را هم به خطِ وسط تا کن." },
        { kind: "fc_tr", text: "لبه‌ی جدید را دوباره به وسط تا کن (راست)." },
        { kind: "fc_tl", text: "لبه‌ی جدید را دوباره به وسط تا کن (چپ)." },
        { kind: "fh_v", text: "کل هواپیما را از وسط تا کن." },
        { kind: "plane_shape", text: "بال‌ها را باز کن و پرتاب کن! 🚀" }
      ]
    },
    {
      id: "dog", title: "صورت سگ", emoji: "🐶", level: 1,
      color: "#FFB74D", time: "۴ دقیقه", paper: "مربعی زرد",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی زرد بردار." },
        { kind: "fd_tr", text: "از قطرِ اصلی تا کن؛ یک مثلث درست می‌شود." },
        { kind: "ft_down", text: "نوکِ بالا را کمی به پایین تا کن (گوش‌ها)." },
        { kind: "ft_up", text: "نوکِ پایین را کمی به بالا تا کن (یال)." },
        { kind: "ft_up", text: "نوکِ پایینِ نوک‌دار را به بالا تا کن تا صورت بشود." },
        { kind: "dog_shape", text: "چشم‌ها و بینی را بکش. سگ آماده است! 🐕" }
      ]
    },
    {
      id: "heart", title: "قلب", emoji: "❤️", level: 1,
      color: "#E91E63", time: "۵ دقیقه", paper: "مربعی قرمز",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی قرمز بردار." },
        { kind: "fh_v", text: "از وسطِ عمودی تا کن و باز کن (فقط خط می‌خواهیم)." },
        { kind: "fh_h", text: "از وسطِ افقی تا کن و باز کن." },
        { kind: "fe_top_c", text: "لبه‌ی بالا را به خطِ وسطِ افقی تا کن." },
        { kind: "fc_bl", text: "گوشه‌ی پایین-چپ را به سمت بالا تا کن." },
        { kind: "fc_br", text: "گوشه‌ی پایین-راست را به سمت بالا تا کن." },
        { kind: "ft_left", text: "لبه‌ی بالای چپ را کمی به داخل تا کن." },
        { kind: "ft_right", text: "لبه‌ی بالای راست را کمی به داخل تا کن." },
        { kind: "heart_shape", text: "قلب آماده شد! 💖" }
      ]
    },

    // ============ سطح ۲ ============
    {
      id: "frog", title: "قورباغه پرنده", emoji: "🐸", level: 2,
      color: "#66BB6A", time: "۸ دقیقه", paper: "مربعی سبز",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی سبز بردار." },
        { kind: "fd_tr", text: "از قطرِ بالا-راست تا کن و باز کن." },
        { kind: "fd_tl", text: "از قطرِ بالا-چپ تا کن و باز کن." },
        { kind: "open_squash", text: "با دو خطِ تا، مثلثِ بالا را به شکل بادبزن باز کن." },
        { kind: "fc_tr", text: "گوشه‌ی بالا-راست را به پایین تا کن (پا)." },
        { kind: "fc_tl", text: "گوشه‌ی بالا-چپ را به پایین تا کن (پا)." },
        { kind: "fh_h", text: "کل قورباغه را از وسطِ افقی تا کن." },
        { kind: "ft_down", text: "پاها را به پایین تا کن تا بپرد." },
        { kind: "frog_shape", text: "با انگشت بزن، قورباغه می‌پرد! 🐸" }
      ]
    },
    {
      id: "butterfly", title: "پروانه", emoji: "🦋", level: 2,
      color: "#BA68C8", time: "۷ دقیقه", paper: "مربعی بنفش",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی رنگارنگ بردار." },
        { kind: "fh_v", text: "از وسطِ عمودی تا کن." },
        { kind: "fe_top_c", text: "لبه‌ی بالا را به خطِ وسط تا کن." },
        { kind: "ft_down", text: "نوکِ پایین را کمی به بالا تا کن." },
        { kind: "flip", text: "کاغذ را برگردان." },
        { kind: "fh_v", text: "از وسطِ عمودیِ پایین تا کن تا بال‌ها باز شوند." },
        { kind: "butterfly_shape", text: "بال‌ها را تنظیم کن. پروانه آماده است! 🦋" }
      ]
    },
    {
      id: "tulip", title: "لاله", emoji: "🌷", level: 2,
      color: "#EF5350", time: "۸ دقیقه", paper: "مربعی قرمز",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی قرمز بردار." },
        { kind: "fd_tr", text: "از قطر تا کن؛ مثلث می‌شود." },
        { kind: "fc_tr", text: "گوشه‌ی پایین-راست را به سمت بالا و کمی مایل تا کن." },
        { kind: "fc_tl", text: "گوشه‌ی پایین-چپ را به سمت بالا و کمی مایل تا کن." },
        { kind: "ft_down", text: "نوکِ بالا را به داخل تا کن." },
        { kind: "tulip_shape", text: "لاله آماده شد! ساقه بساز و بگذار توی گلدان. 🌷" }
      ]
    },
    {
      id: "fish", title: "ماهی", emoji: "🐠", level: 2,
      color: "#FF7043", time: "۶ دقیقه", paper: "مربعی نارنجی",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی نارنجی بردار." },
        { kind: "fd_tr", text: "از قطرِ اصلی تا کن؛ مثلث می‌شود." },
        { kind: "fc_tl", text: "گوشه‌ی پایین-چپ را کمی به بالا تا کن." },
        { kind: "ft_down", text: "نوکِ بالا را به پایین تا کن (بال)." },
        { kind: "flip", text: "کاغذ را برگردان." },
        { kind: "ft_down", text: "نوکِ دم را به بیرون تا کن." },
        { kind: "fish_shape", text: "چشم بکش. ماهی آماده است! 🐠" }
      ]
    },

    // ============ سطح ۳ ============
    {
      id: "crane", title: "درنای کاغذی", emoji: "🕊️", level: 3,
      color: "#90CAF9", time: "۱۵ دقیقه", paper: "مربعی آبی",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی بزرگ بردار." },
        { kind: "fd_tr", text: "از قطرِ بالا-راست تا کن و باز کن." },
        { kind: "fd_tl", text: "از قطرِ بالا-چپ تا کن و باز کن." },
        { kind: "fh_h", text: "از وسطِ افقی تا کن و باز کن." },
        { kind: "open_squash", text: "با خط‌ها، یک لوزیِ کوچک بساز (پایه‌ی پرنده)." },
        { kind: "fe_side_c", text: "لبه‌های چپ و راست را به خطِ وسط تا کن." },
        { kind: "flip", text: "کاغذ را برگردان و همین کار را کن." },
        { kind: "ft_up", text: "دو نوکِ بالا را به بالا تا کن (بال و گردن)." },
        { kind: "ft_down", text: "سرِ درنا را به داخلِ خودش تا کن." },
        { kind: "crane_shape", text: "بال‌ها را باز کن. درنا آماده است! 🕊️" }
      ]
    },
    {
      id: "fox", title: "روباه", emoji: "🦊", level: 3,
      color: "#FF8A65", time: "۱۰ دقیقه", paper: "مربعی نارنجی",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی نارنجی بردار." },
        { kind: "fd_tr", text: "از قطرِ اصلی تا کن؛ مثلث می‌شود." },
        { kind: "ft_down", text: "نوکِ بالا را به پایین تا کن (گوش)." },
        { kind: "fh_h", text: "کل شکل را از وسطِ افقی تا کن." },
        { kind: "ft_left", text: "نوکِ چپ را به سمت بیرون تا کن (دم)." },
        { kind: "open_squash", text: "گوش‌ها را با دست تنظیم کن." },
        { kind: "fox_shape", text: "چشم و بینی بکش. روباه آماده است! 🦊" }
      ]
    },
    {
      id: "box", title: "جعبه", emoji: "📦", level: 3,
      color: "#A1887F", time: "۱۲ دقیقه", paper: "مربعی قهوه‌ای",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی بزرگ بردار." },
        { kind: "fh_v", text: "از وسطِ عمودی تا کن و باز کن." },
        { kind: "fh_h", text: "از وسطِ افقی تا کن و باز کن." },
        { kind: "fc_all", text: "هر چهار گوشه را به مرکز تا کن." },
        { kind: "fe_side_c", text: "لبه‌های چپ و راست را به خطِ وسط تا کن." },
        { kind: "flip", text: "کاغذ را برگردان." },
        { kind: "open_squash", text: "گوشه‌ها را باز کن و با دست جعبه را بالا بکش." },
        { kind: "box_shape", text: "جعبه آماده شد! می‌توانی چیزی توش بگذاری. 📦" }
      ]
    },
    {
      id: "rose", title: "گل رز", emoji: "🌹", level: 3,
      color: "#C62828", time: "۱۵ دقیقه", paper: "مربعی قرمز",
      steps: [
        { kind: "sq", text: "یک کاغذ مربعی قرمز نرم بردار." },
        { kind: "fh_v", text: "از وسطِ عمودی تا کن و باز کن." },
        { kind: "fh_h", text: "از وسطِ افقی تا کن و باز کن." },
        { kind: "fc_all", text: "هر چهار گوشه را به مرکز تا کن." },
        { kind: "flip", text: "کاغذ را برگردان." },
        { kind: "fc_all", text: "دوباره هر چهار گوشه را به مرکز تا کن." },
        { kind: "open_squash", text: "لبه‌ها را با دست بپیچ و گل را باز کن." },
        { kind: "rose_shape", text: "گلبرگ‌ها را تنظیم کن. رز آماده است! 🌹" }
      ]
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) module.exports = ORIGAMI_DATA;
