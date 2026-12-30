/**
 * YALLA EAT — Promotional Landing Website Configuration
 * ---------------------------------------------------
 * عدّل روابط التحميل هنا مباشرة عند رفع ملفات APK إلى GitHub Releases
 * أو أي استضافة أخرى. لا حاجة لتعديل باقي ملفات الموقع.
 */
window.YALLA_LANDING_CONFIG = {
  brandName: "YALLA EAT",
  appVersion: "v2.5.0",
  releaseDate: "2026-12",

  // روابط تحميل التطبيقين (استبدلها بروابط GitHub Releases المباشرة لملفات APK)
  downloads: {
    customerDriverApkUrl:
      "https://github.com/theday01/fooddeliveryApp/releases/latest/download/yalla-eat-customer-driver.apk",
    partnerApkUrl:
      "https://github.com/theday01/fooddeliveryApp/releases/latest/download/yalla-eat-partner.apk",
    githubReleasesPageUrl:
      "https://github.com/theday01/fooddeliveryApp/actions/runs/52653099180",
    // تفعيل فتح واتساب احتياطياً إذا ضغط المستخدم على زر طلب الرابط المباشر
    customerDriverSize: "≈ 34 MB • Android 8.0+",
    partnerSize: "≈ 31 MB • Android 8.0+",
  },

  // القواعد المالية المعروضة في الحاسبة والصفحة (مطابقة لـ platform_settings)
  pricing: {
    commissionPercent: 15,
    minDeliveryFee: 15,
    minTopupAmount: 100,
    lowBalanceAlert: 20,
    freeTrialDays: 7,
    maxCancelsPer30Days: 5,
    refundBusinessDays: "7–14",
  },

  // التواصل والدعم الرسمي
  contact: {
    whatsappNumber: "212623422858",
    whatsappDisplay: "+212 623 422 858",
    githubRepoUrl: "https://github.com/theday01/fooddeliveryApp",
    developerName: "Hamza Saadi",
  },

  // السلوك الافتراضي للواجهة
  defaults: {
    language: "ar", // "ar" | "darija" | "fr"
    winterSnowEnabled: true,
  },
};
