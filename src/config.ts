/**
 * 公開前に実環境のURLへ差し替えてください。
 * 未設定の間、CTAはページ内の相談フォームへ移動します。
 */
type SiteConfig = {
  consultationUrl: string
  privacyUrl: string
  contactUrl: string
  formEndpoint: string
}

export const siteConfig: SiteConfig = {
  consultationUrl: '#consultation',
  privacyUrl: '#privacy-note',
  contactUrl: '#consultation',
  // 送信先が未設定の間は空文字のままにし、送信成功を表示しません。
  formEndpoint: '',
} as const
