import { useState, type FormEvent } from 'react'
import { siteConfig } from '../config'
import { ArrowUpRight } from './Icons'

type FormErrors = Partial<Record<'name' | 'email' | 'role' | 'message' | 'consent', string>>

function validate(form: HTMLFormElement) {
  const values = new FormData(form)
  const errors: FormErrors = {}
  const name = String(values.get('name') ?? '').trim()
  const email = String(values.get('email') ?? '').trim()
  const role = String(values.get('role') ?? '')
  const message = String(values.get('message') ?? '').trim()

  if (!name) errors.name = 'お名前を入力してください。'
  if (!email) errors.email = 'メールアドレスを入力してください。'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = '正しい形式のメールアドレスを入力してください。'
  if (!role) errors.role = 'ご属性を選択してください。'
  if (!message) errors.message = 'ご相談内容を入力してください。'
  if (!values.get('consent')) errors.consent = 'プライバシーに関する注記の確認が必要です。'

  return errors
}

export function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState(() => {
    if (typeof window === 'undefined') return ''
    const submitted = new URLSearchParams(window.location.search).get('submitted')
    return submitted === '1'
      ? '送信を受け付けました。内容を確認のうえ、担当者からご連絡します。'
      : ''
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('')
    const nextErrors = validate(event.currentTarget)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      const field = event.currentTarget.elements.namedItem(firstError)
      if (field instanceof HTMLElement) field.focus()
      return
    }

    if (!siteConfig.formEndpoint) {
      setStatus('現在は送信先の設定前です。公開時に予約システムまたは問い合わせ先と接続します。')
      return
    }

    event.currentTarget.submit()
  }

  return (
    <form
      className="contact-form"
      action={siteConfig.formEndpoint || undefined}
      method="post"
      noValidate
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="_subject" value="S.COMPANY LPから無料相談のお申し込み" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={siteConfig.formSuccessUrl} />
      <input
        className="honeypot-field"
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">お名前 <span>必須</span></label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="email">メールアドレス <span>必須</span></label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="role">ご属性 <span>必須</span></label>
        <select
          id="role"
          name="role"
          defaultValue=""
          aria-invalid={Boolean(errors.role)}
          aria-describedby={errors.role ? 'role-error' : undefined}
        >
          <option value="" disabled>選択してください</option>
          <option value="経営者・役員">経営者・役員</option>
          <option value="会社員・ビジネスパーソン">会社員・ビジネスパーソン</option>
          <option value="起業準備中">起業準備中</option>
          <option value="その他">その他</option>
        </select>
        {errors.role && <p className="field-error" id="role-error">{errors.role}</p>}
      </div>
      <div className="field">
        <label htmlFor="message">ご相談内容 <span>必須</span></label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="実現したい目標や、現在止まっていることを教えてください。"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>
      <div className="consent-field">
        <label>
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : 'privacy-note'}
          />
          <span aria-hidden="true"><span /></span>
          <em id="privacy-note">プライバシーに関する注記を確認し、情報の送信に同意する。</em>
        </label>
        {errors.consent && <p className="field-error" id="consent-error">{errors.consent}</p>}
      </div>
      <button className="button button-submit" type="submit">
        無料相談を申し込む
        <ArrowUpRight />
      </button>
      <p className="form-note">送信後の営業電話や、同意のないメール配信は行いません。フォーム送信にFormSubmitを利用します。</p>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  )
}
