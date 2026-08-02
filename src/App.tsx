import { AppPreview } from './components/AppPreview'
import { ContactForm } from './components/ContactForm'
import { Header } from './components/Header'
import { HeroDashboard } from './components/HeroDashboard'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Compass,
  Shield,
  Spark,
} from './components/Icons'
import { siteConfig } from './config'
import {
  comparison,
  conceptSteps,
  dailyLoop,
  faqs,
  problems,
  programSteps,
  roles,
  scenarios,
  trustPoints,
} from './data/content'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  light?: boolean
}

function SectionHeader({ eyebrow, title, description, align = 'left', light = false }: SectionHeaderProps) {
  return (
    <div className={`section-header section-header-${align}${light ? ' is-light' : ''}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-lead">{description}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">本文へスキップ</a>
      <Header />

      <main id="main-content">
        <section className="hero section-dark" id="top">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span />AI EXECUTION PARTNER</p>
              <h1>人が方向を決め、<br /><em>AIが実行を止めない。</em></h1>
              <p className="hero-lead">目標設定、タスク設計、毎日の実行、振り返りまで。人間のコーチとAI実行支援システムが、あなたの重要な一歩を止めない。</p>
              <div className="hero-actions">
                <a className="button" href={siteConfig.consultationUrl}>
                  無料相談を予約する
                  <ArrowUpRight />
                </a>
                <a className="text-link text-link-light" href="#concept">
                  仕組みを見る
                  <ArrowDown />
                </a>
              </div>
              <div className="hero-meta" aria-label="サービスの特徴">
                <span><Check />人間コーチによる重要判断支援</span>
                <span><Check />契約者専用アプリ</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
              <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
              <HeroDashboard />
              <div className="visual-note visual-note-top" aria-hidden="true">
                <span>01</span>
                <strong>GOAL</strong>
                <i />
              </div>
              <div className="visual-note visual-note-bottom" aria-hidden="true">
                <i />
                <span>04</span>
                <strong>LEARN</strong>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>HUMAN COACH</span><i />
            <span>AI EXECUTION</span><i />
            <span>90-DAY GOAL</span>
          </div>
        </section>

        <section className="problem-section" aria-labelledby="problem-title">
          <div className="container problem-layout">
            <div className="problem-copy">
              <p className="eyebrow"><span />THE EXECUTION GAP</p>
              <h2 id="problem-title">目標はある。<br />だが、<span>実行が続かない。</span></h2>
              <p>足りないのは、意志の強さとは限りません。目標と今日の行動の間に、設計と改善のしくみがないことが原因です。</p>
            </div>
            <ol className="problem-list">
              {problems.map((problem, index) => (
                <li key={problem}>
                  <span>0{index + 1}</span>
                  <p>{problem}</p>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="concept-section section-dark" id="concept">
          <div className="container">
            <SectionHeader
              eyebrow="THE GOAL ACHIEVEMENT OS"
              title="目標達成を、偶然からシステムへ。"
              description="面談だけでも、タスク管理だけでもない。ゴールと行動、学習を一つのループにします。"
              align="center"
              light
            />
            <div className="concept-loop" aria-label="目標達成の4ステップ">
              {conceptSteps.map((step, index) => (
                <article className="concept-step" key={step.label}>
                  <div className="concept-node">
                    <span>{step.id}</span>
                    {index === 0 && <Compass />}
                    {index === 1 && <span className="node-grid" aria-hidden="true" />}
                    {index === 2 && <ArrowUpRight />}
                    {index === 3 && <Spark />}
                  </div>
                  <div className="concept-copy">
                    <p>{step.label}</p>
                    <h3>{step.title}</h3>
                    <span>{step.description}</span>
                  </div>
                  {index < conceptSteps.length - 1 && <i className="concept-line" aria-hidden="true"><b /></i>}
                </article>
              ))}
            </div>
            <div className="concept-statement">
              <span>01</span>
              <p>「何を目指すか」から「明日どう改善するか」まで、分断させない。</p>
              <strong>ONE CONTINUOUS SYSTEM</strong>
            </div>
          </div>
        </section>

        <section className="roles-section">
          <div className="container">
            <SectionHeader
              eyebrow="HUMAN × AI"
              title="方向は人、継続はAI。"
              description="人とAIが、同じことをするのではありません。それぞれの強みが活きる境界を明確にします。"
              align="center"
            />
            <div className="roles-grid">
              <article className="role-panel human-panel">
                <div className="role-index">H<span>01</span></div>
                <div className="role-icon"><Compass /></div>
                <p className="role-eyebrow">{roles.human.eyebrow}</p>
                <h3>{roles.human.title}</h3>
                <p className="role-description">{roles.human.description}</p>
                <ul>
                  {roles.human.items.map((item) => <li key={item}><Check />{item}</li>)}
                </ul>
              </article>
              <div className="roles-connector" aria-hidden="true">
                <span>対話</span><i /><b>+</b><i /><span>行動</span>
              </div>
              <article className="role-panel ai-panel">
                <div className="role-index">A<span>02</span></div>
                <div className="role-icon"><Spark /></div>
                <p className="role-eyebrow">{roles.ai.eyebrow}</p>
                <h3>{roles.ai.title}</h3>
                <p className="role-description">{roles.ai.description}</p>
                <ul>
                  {roles.ai.items.map((item) => <li key={item}><Check />{item}</li>)}
                </ul>
              </article>
            </div>
            <p className="roles-principle"><span>PRINCIPLE</span>AIは重要判断を代行せず、提案の理由を示します。決めるのは、あくまであなたです。</p>
          </div>
        </section>

        <section className="loop-section section-dark" id="execution-loop">
          <div className="loop-glow" aria-hidden="true" />
          <div className="container loop-layout">
            <div className="loop-intro">
              <SectionHeader
                eyebrow="DAILY EXECUTION LOOP"
                title="AIが、毎日の実行に伴走する。"
                description="計画した時だけでなく、実際に動く時間へ。一日のリズムに沿って、着手と改善を支えます。"
                light
              />
              <div className="loop-orbit" aria-hidden="true">
                <div><span>GOAL</span><b>90</b><small>DAYS</small></div>
                <i className="orbit-ring-one" />
                <i className="orbit-ring-two" />
              </div>
            </div>
            <ol className="daily-timeline">
              {dailyLoop.map((item, index) => (
                <li key={item.label}>
                  <div className="timeline-time"><span>{item.time}</span><i className={index === dailyLoop.length - 1 ? 'is-square' : ''} /></div>
                  <div className="timeline-copy">
                    <p>{item.label}</p>
                    <h3>{item.title}</h3>
                    <span>{item.body}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="app-section" id="app">
          <div className="container">
            <SectionHeader
              eyebrow="MEMBER-ONLY APP"
              title={'ToDoを増やさない。\n成果に直結する仕事を選ぶ。'}
              description="90日のゴールと今日の仕事が、いつでもつながって見える。契約者の実行のために設計された専用アプリです。"
              align="center"
            />
            <AppPreview />
            <p className="mock-caption">※ 画面は現在開発中のイメージです。機能・デザインは変更になる場合があります。</p>
          </div>
        </section>

        <section className="difference-section">
          <div className="container">
            <SectionHeader
              eyebrow="WHY S.COMPANY"
              title={'コーチングでも、ToDoアプリでも、\n汎用AIでもない。'}
              description="理解する、整理する、実行する、学ぶ。途中で分断されがちな支援を、一つに。"
            />
            <div className="comparison-wrap">
              <table>
                <caption className="sr-only">一般的なサービスとS.COMPANYの比較</caption>
                <thead>
                  <tr>
                    <th scope="col">サービス</th>
                    <th scope="col">人間コーチ</th>
                    <th scope="col">日々の実行</th>
                    <th scope="col">扱うデータ</th>
                    <th scope="col">特徴</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((item) => (
                    <tr key={item.name} className={item.featured ? 'is-featured' : ''}>
                      <th scope="row">{item.featured && <span>S.</span>}{item.name}</th>
                      <td data-label="人間コーチ">{item.human}</td>
                      <td data-label="日々の実行">{item.execution}</td>
                      <td data-label="扱うデータ">{item.data}</td>
                      <td data-label="特徴">{item.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="scenarios-section section-dark">
          <div className="container scenarios-layout">
            <div className="scenarios-heading">
              <SectionHeader
                eyebrow="WHO IT'S FOR"
                title={'こんな人の、\n重要な90日を変える。'}
                description="目標がないのではない。でも、今日の行動と結びついていない人へ。"
                light
              />
              <a className="text-link text-link-light" href={siteConfig.consultationUrl}>自分に合うか相談する<ArrowUpRight /></a>
            </div>
            <div className="scenario-list">
              {scenarios.map((scenario) => (
                <article key={scenario.number}>
                  <span>{scenario.number}</span>
                  <div><h3>{scenario.title}</h3><p>{scenario.body}</p></div>
                  <ArrowUpRight />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="program-section">
          <div className="container">
            <SectionHeader
              eyebrow="90-DAY PROGRAM"
              title="契約から90日間の変化まで。"
              description="最初からタスクを渡すのではなく、あなたにとって意味のあるゴールを定めるところから始めます。"
              align="center"
            />
            <ol className="program-flow">
              {programSteps.map((step, index) => (
                <li key={step.number}>
                  <div className="program-number"><span>{step.number}</span>{index < programSteps.length - 1 && <i />}</div>
                  <div><h3>{step.title}</h3><p>{step.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="trust-section">
          <div className="container trust-layout">
            <div className="trust-heading">
              <div className="trust-icon"><Shield /></div>
              <SectionHeader
                eyebrow="RESPONSIBLE AI"
                title={'AIに、人生の\n重要判断を任せない。'}
                description="AIは、あなたの行動を支える道具です。意志の代わりにはなりません。"
              />
            </div>
            <div className="trust-points">
              {trustPoints.map((point, index) => (
                <article key={point.title}>
                  <span>0{index + 1}</span>
                  <div><h3>{point.title}</h3><p>{point.body}</p></div>
                </article>
              ))}
              <p className="medical-note">※ AIおよび本サービスは、医療行為・心理診断を行いません。</p>
            </div>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-heading">
              <SectionHeader
                eyebrow="FAQ"
                title="よくある質問"
                description="サービスについて気になることをまとめました。"
              />
              <p>ここにないご質問は、無料相談でお聞きください。</p>
              <a className="text-link" href={siteConfig.consultationUrl}>無料相談へ<ArrowUpRight /></a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question}>
                  <summary>
                    <span>Q{String(index + 1).padStart(2, '0')}</span>
                    <strong>{faq.question}</strong>
                    <i aria-hidden="true" />
                  </summary>
                  <div className="faq-answer"><span>A</span><p>{faq.answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="consultation-section section-dark" id="consultation">
          <div className="consultation-grid" aria-hidden="true" />
          <div className="container consultation-layout">
            <div className="consultation-copy">
              <p className="eyebrow"><span />START WITH A CONVERSATION</p>
              <h2>目標を、<br /><em>今日の実行に変える。</em></h2>
              <p>AIと人間の伴走で、次の90日を設計しませんか。まずは実現したいことと、今止まっている理由をお聞きします。</p>
              <div className="consultation-facts">
                <span><Check />ご相談内容を踏まえて適合を確認</span>
                <span><Check />料金・提供時期は決定後にご案内</span>
                <span><Check />強引な勧誘は行いません</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <div>
            <a className="wordmark footer-wordmark" href="#top">S<span>.</span>COMPANY</a>
            <p>人が方向を決め、AIが実行を止めない。</p>
          </div>
          <nav aria-label="フッターナビゲーション">
            <a href="#concept">サービス概要</a>
            <a href={siteConfig.privacyUrl}>プライバシーポリシー（準備中）</a>
            <a href={siteConfig.contactUrl}>お問い合わせ</a>
          </nav>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} S.COMPANY</p>
          <a href="#top">ページ上部へ<ArrowUpRight /></a>
        </div>
      </footer>
    </>
  )
}

export default App
