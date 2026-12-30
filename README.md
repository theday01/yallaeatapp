# YALLA EAT — Landing Page (Promotional Web Platform)

واجهة إشهارية شتوية مغربية لتطبيق **YALLA EAT** تضم شرح جميع المميزات من الصفر إلى الأخير، لقطات الشاشة الـ 10 الحقيقية من `screnapp`، حاسبة العمولة (`15%` على الوجبات فقط و`100%` توصيل للسائق)، ركن رمضان التفاعلي مع السبحة الإلكترونية، تأثير تساقط الثلج مع زر تشغيل/إيقاف، و3 لغات (**العربية / الدارجة المغربية / الفرنسية**).

## تعديل روابط تحميل APK
افتح ملف [`config.js`](config.js) وحدّث:
```js
downloads: {
  customerDriverApkUrl: "https://.../yalla-eat-customer-driver.apk",
  partnerApkUrl: "https://.../yalla-eat-partner.apk",
}
```

## النشر السريع
لا يحتاج الموقع لأي خطوة بناء (Zero-build HTML/CSS/JS):
- **GitHub Pages:** فعّل Pages من `Settings → Pages → main / (root)` على مستودع `https://github.com/theday01/yallaeatapp`.
- **Netlify / Vercel:** اسحب المجلد أو اربط المستودع مباشرة.
