export const defaultLocale = 'zh';
export const locales = ['en', 'zh', 'yue'] as const;
export type Locale = typeof locales[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  zh: '普通话',
  yue: '粵語'
};

// 语言检测配置
export const localeDetection = {
  cookieName: 'NEXT_LOCALE',
  defaultLocale,
  locales,
  localeDetection: true
};

// 宣传册 PDF：中文 / 粤语使用中文版，英文使用英文版
export const brochureUrls: Record<Locale, string> = {
  en: 'https://dimsum-utils.oss-cn-guangzhou.aliyuncs.com/12182026_aidimsum_deck.pdf',
  zh: 'https://dimsum-utils.oss-cn-guangzhou.aliyuncs.com/07152026_aidimsum%E5%AE%A3%E4%BC%A0%E5%86%8C_2.0_v20.pdf',
  yue: 'https://dimsum-utils.oss-cn-guangzhou.aliyuncs.com/07152026_aidimsum%E5%AE%A3%E4%BC%A0%E5%86%8C_2.0_v20.pdf',
}; 