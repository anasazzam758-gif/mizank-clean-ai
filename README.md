# Mizan Clean (AI-First Nutrition Tracker)

نسخة خفيفة ونظيفة من مشروع **Mizan AI** (ملفات قليلة، كود واضح، وسهل الفهم والتعديل).

## خطوات التشغيل السريعة

1. ثبّت المكتبات:
```bash
npm install
```

2. انسخ ملف `.env.example` وسمّه `.env.local` وعبّي القيم:
- `DATABASE_URL`: رابط Neon PostgreSQL الخاص فيك.
- `GEMINI_API_KEY`: مفتاح Gemini API.
- `GOOGLE_CLIENT_ID` و `GOOGLE_CLIENT_SECRET`: من Google Cloud Console لتفعيل زر Continue with Google.
- `ADMIN_EMAIL` و `ADMIN_PASSWORD`: إيميل وباسورد حساب الأدمن.

3. أنشئ الجداول على Neon (بدون ما تلمس جدول `foods` القديم):
```bash
npm run db:push
```

4. أنشئ حساب الأدمن:
```bash
npm run seed:admin
```

5. شغّل المشروع:
```bash
npm run dev
```
