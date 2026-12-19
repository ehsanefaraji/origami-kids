# 📄 اوریگامیِ بچه‌ها — Kids Origami App

اپلیکیشن کودکانه‌ی آموزش اوریگامی، مرحله‌به‌مرحله با دیاگرام SVG، بر اساس سه سطح سختی. کاملاً آفلاین، بدون نیاز به اینترنت، و آماده برای ساخت APK در GitHub.

---

## ✨ ویژگی‌ها

- **۱۲ مدل اوریگامی** در سه سطح:
  - 🌟 **سطح ۱ (خیلی ساده):** قایق، هواپیما، صورت سگ، قلب
  - ⭐ **سطح ۲ (ساده):** قورباغه پرنده، پروانه، لاله، ماهی
  - 🏆 **سطح ۳ (متوسط):** درنا، روباه، جعبه، گل رز
- **دیاگرام SVG خودکشیده** برای هر مرحله (کاغذ + خط‌تا + پیکان)
- رابط کاربری کودکانه: رنگارنگ، دکمه‌های بزرگ، فونت فارسی، چیدمان راست‌به‌چپ (RTL)
- نشانگر پیشرفت و شمارش مراحل
- **بدون تصاویر خارجی** — همه‌چیز داخل اپ است؛ مشکل کپی‌رایت ندارد
- قابل توسعه: فقط فایل `www/js/data.js` را ویرایش کن تا مدل/مرحله اضافه کنی

---

## 🏗️ ساختار پروژه

```
origami-kids-app/
├── www/                        # وب‌اپ (Capacitor webDir)
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── data.js             # داده‌ی مدل‌ها و مراحل
│       ├── svg-renderer.js     # رندر دیاگرام SVG
│       └── app.js              # منطق ناوبری
├── capacitor.config.json
├── package.json
├── .github/workflows/build-apk.yml   # ساخت خودکار APK
├── .gitignore
└── README.md
```

---

## 🚀 ساخت APK در GitHub

### ۱) پروژه را به یک ریپازیتوری GitHub ببر
```bash
cd origami-kids-app
git init
git add .
git commit -m "اولین نسخه‌ی اپ اوریگامی"
git branch -M main
git remote add origin https://github.com/USERNAME/origami-kids-app.git
git push -u origin main
```

### ۲) اجرای خودکار GitHub Actions
به‌محض push، ورک‌فلو `.github/workflows/build-apk.yml` اجرا می‌شود:
- Node + Java 17 + Android SDK را نصب می‌کند
- Capacitor را راه‌اندازی و `cap sync` می‌زند
- با Gradle، APK دیباگ می‌سازد
- فایل APK را به‌عنوان **Artifact** آپلود می‌کند

### ۳) دانلود APK
1. در صفحه‌ی ریپازیتوری، تب **Actions** را بزن.
2. آخرین اجرا (workflow run) را انتخاب کن.
3. پایین صفحه، بخش **Artifacts** → `origami-kids-apk` را دانلود کن.
4. فایل zip را باز کن؛ `app-debug.apk` داخلش است.
5. روی گوشی اندروید، فایل APK را نصب کن (ممکن است باید «نصب از منابع نامطمئن» را روشن کنی).

> 🔁 هر بار که کد را push کنی، یک APK جدید ساخته می‌شود.

---

## 💻 اجرای محلی (برای تست وب‌اپ)

```bash
npm install
npm run serve
# سپس در مرورگر: http://localhost:8080
```

یا ساده‌تر: فایل `www/index.html` را با مرورگر باز کن.

---

## 🛠️ ساخت دستی APK (بدون GitHub)

اگر روی کامپیوتر خودت Android Studio داری:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
# در Android Studio: Build → Build APK
```

---

## ➕ افزودن مدل جدید

فایل `www/js/data.js` را باز کن و یک مدل به آرایه‌ی `models` اضافه کن:
```js
{
  id: "star", title: "ستاره", emoji: "⭐", level: 1,
  color: "#FFD54F", time: "۵ دقیقه", paper: "مربعی زرد",
  steps: [
    { kind: "sq", text: "یک کاغذ مربعی زرد بردار." },
    { kind: "fh_h", text: "از وسط افقی تا کن." },
    { kind: "done", text: "ستاره آماده شد!" }
  ]
}
```

### kind‌های قابل استفاده
| kind | معنی |
|------|------|
| `sq` | مربع شروع |
| `fh_h` / `fh_v` | تا در وسط افقی / عمودی |
| `fd_tr` / `fd_tl` | تا قطر بالا-راست / بالا-چپ |
| `fc_tr` / `fc_tl` / `fc_br` / `fc_bl` | تا گوشه به مرکز |
| `fc_all` | تا هر چهار گوشه به مرکز |
| `fe_top_c` / `fe_side_c` | تا لبه به خط وسط |
| `ft_down` / `ft_up` / `ft_left` / `ft_right` | تا نوک به جهت |
| `flip` | برگرداندن کاغذ |
| `open_squash` | باز کردن و اسکواش |
| `boat_shape` ... `rose_shape` | شکل نهایی هر مدل |
| `done` | پایان ساده |

برای شکل نهایی‌ی مدل جدید، یک `kind` جدید در `svg-renderer.js` اضافه کن یا از `done` استفاده کن.

---

## 🧒 نکات استفاده برای کودکان

- بهتر است یک بزرگسال همراه کودک باشد برای تا کردن دقیق.
- از کاغذ رنگی مربعی (۱۵×۱۵ سانتی‌متر) استفاده کنید.
- خط‌های نقطه‌چین = خط تا؛ پیکان قرمز = جهت تا.

## 📜 مجوز
کد اپ تحت MIT License. دیاگرام‌ها اثر اصلی و بدون مشکل کپی‌رایت هستند.
