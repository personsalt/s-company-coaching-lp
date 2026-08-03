/**
 * 公開前に実環境のURLへ差し替えてください。
 * 未設定の間、CTAはページ内の相談フォームへ移動します。
 */
type SiteConfig = {
  consultationUrl: string
  privacyUrl: string
  contactUrl: string
  formEndpoint: string
  formSuccessUrl: string
}

export const siteConfig: SiteConfig = {
  consultationUrl: '#consultation',
  privacyUrl: '#privacy-note',
  contactUrl: '#consultation',
  formEndpoint: 'https://formsubmit.co/scompany@scompany2027.com',
  formSuccessUrl: 'https://personsalt.github.io/s-company-coaching-lp/?submitted=1#consultation',
} as const
