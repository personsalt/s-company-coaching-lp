import { useState } from 'react'
import { appFeatures } from '../data/content'
import { Calendar, Chart, Check, Clock, Message, Spark, User } from './Icons'

const iconMap = {
  today: Check,
  goals: Chart,
  'ai-coach': Spark,
  review: Calendar,
  'human-coach': User,
}

function ScreenContent({ screenId }: { screenId: string }) {
  if (screenId === 'goals') {
    return (
      <div className="goal-screen">
        <div className="goal-ring"><strong>42</strong><span>%</span></div>
        <div className="goal-screen-copy">
          <span>90 DAY GOAL</span>
          <h4>新規事業の価値検証</h4>
          <div className="milestone"><i className="is-complete" /><span>価値仮説の明確化</span><strong>完了</strong></div>
          <div className="milestone"><i /><span>顧客対話0→10件</span><strong>6 / 10</strong></div>
          <div className="milestone"><i /><span>有償検証プラン作成</span><strong>未着手</strong></div>
        </div>
      </div>
    )
  }

  if (screenId === 'ai-coach') {
    return (
      <div className="chat-screen">
        <div className="chat-bubble is-ai"><span>AI COACH</span><p>「提案資料を作る」を、30分で始められる単位に分けますか？</p></div>
        <div className="chat-bubble is-user"><p>最初に構成だけ決めたい</p></div>
        <div className="chat-bubble is-ai"><span>AI COACH</span><p>では「相手・目的・伝えたい3点」を各10分で書き出しましょう。</p></div>
        <div className="chat-input"><span>メッセージを入力</span><Message /></div>
      </div>
    )
  }

  if (screenId === 'review') {
    return (
      <div className="review-screen">
        <div className="review-chart" aria-hidden="true">
          {[52, 78, 60, 86, 48, 92, 72].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
        </div>
        <div className="review-insight"><Spark /><div><span>WEEKLY INSIGHT</span><p>午前に予定した重要タスクは、完了率が高い傾向です。</p></div></div>
      </div>
    )
  }

  if (screenId === 'human-coach') {
    return (
      <div className="coach-screen">
        <div className="coach-profile"><div>SK</div><span><strong>次回コーチング</strong><small>8月7日（金）10:00–</small></span></div>
        <div className="coach-summary"><span>AI SUMMARY / 7 DAYS</span><h4>面談で扱う候補</h4><ul><li>重要タスクを着手直前に後回しする傾向</li><li>新規顧客への連絡に心理的な負荷</li></ul></div>
      </div>
    )
  }

  return (
    <div className="today-screen">
      {['価値仮説を確定する', '顧客対話を3件設定', '提案資料の初稿'].map((task, index) => (
        <div className="preview-task" key={task}>
          <span className={index === 0 ? 'is-checked' : ''}>{index === 0 && <Check />}</span>
          <div><strong>{task}</strong><small><Clock /> {['09:00', '11:00', '15:00'][index]}</small></div>
          <em>0{index + 1}</em>
        </div>
      ))}
      <div className="preview-calendar"><Calendar /><span><strong>CALENDAR</strong>今日のフォーカス時間：3時間15分</span></div>
    </div>
  )
}

export function AppPreview() {
  const [activeId, setActiveId] = useState<string>(appFeatures[0].id)
  const active = appFeatures.find((feature) => feature.id === activeId) ?? appFeatures[0]

  return (
    <div className="app-preview">
      <div className="app-tabs" role="tablist" aria-label="専用アプリの主要画面">
        {appFeatures.map((feature) => {
          const Icon = iconMap[feature.id]
          return (
            <button
              key={feature.id}
              id={`tab-${feature.id}`}
              className={feature.id === activeId ? 'is-active' : ''}
              type="button"
              role="tab"
              aria-selected={feature.id === activeId}
              aria-controls={`panel-${feature.id}`}
              onClick={() => setActiveId(feature.id)}
            >
              <Icon />
              <span>{feature.label}</span>
            </button>
          )
        })}
      </div>
      <div
        className="app-screen"
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
      >
        <div className="app-screen-top">
          <span>S.COMPANY / {active.label.toUpperCase()}</span>
          <i aria-hidden="true">EK</i>
        </div>
        <div className="app-screen-heading">
          <span className="micro-label">MEMBER APP</span>
          <h3>{active.title}</h3>
          <p>{active.body}</p>
        </div>
        <ScreenContent screenId={active.id} />
      </div>
    </div>
  )
}
