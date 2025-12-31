# Medsite Next.js + Decap CMS (Netlify)

## تشغيل محلياً
```bash
npm install
npm run dev
```
ثم افتح: http://localhost:3000

## لوحة الإدارة (Decap)
بعد التشغيل أو بعد النشر:
- افتح: `/admin/`

> محلياً تحتاج إعدادات OAuth/Proxy، لذلك جرّبها بعد النشر على Netlify (أسهل).

## رفع المشروع على GitHub (اختصار)
1) أنشئ Repo جديد على GitHub (مثلاً: `medsite-nextjs`)
2) داخل مجلد المشروع نفّذ:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

## نشره على Netlify
- Netlify → Add new site → Import from Git → اختر الريبو
- Build command: `npm run build`
- ثم Deploy

ثم فعّل:
- Identity → Enable
- Identity → Git Gateway → Enable
