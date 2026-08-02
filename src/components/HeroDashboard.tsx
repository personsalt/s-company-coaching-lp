import { Calendar, Check, Clock, Message, Spark } from './Icons'

const tasks = [
  { title: '新サービスの価値仮説を確定', meta: '09:00–10:30', done: true },
  { title: '顧客インタビューを3件設定', meta: '11:00–11:45', done: false },
  { title: '提案資料の初稿を作成', meta: '15:00–16:00', done: false },
]

export function HeroDashboard() {
  return (
    <div className="dashboard-shell" aria-label="契約者専用アプリの画面イメージ">
      <div className="dashboard-topbar">
        <div className="app-mark" aria-hidden="true">
          S
        </div>
        <div className="dashboard-date">
          <span>MONDAY</span>
          <strong>8月3日</strong>
        </div>
        <div className="dashboard-avatar" aria-hidden="true">
          EK
        </div>
      </div>

      <div className="dashboard-body">
        <div className="focus-heading">
          <div>
            <span className="micro-label">TODAY'S FOCUS</span>
            <h2>今日、進める3つ</h2>
          </div>
          <div className="focus-score" aria-label="週間進捗 68パーセント">
            <span>WEEK</span>
            <strong>68%</strong>
          </div>
        </div>

        <div className="goal-strip">
          <div className="goal-strip-icon">
            <Spark />
          </div>
          <div>
            <span>90日ゴール</span>
            <strong>新規事業の検証を完了する</strong>
          </div>
          <div className="goal-progress" aria-hidden="true">
            <span style={{ width: '42%' }} />
          </div>
        </div>

        <div className="task-list">
          {tasks.map((task, index) => (
            <div className={`task-item${task.done ? ' is-done' : ''}`} key={task.title}>
              <span className="task-number">0{index + 1}</span>
              <span className="task-check" aria-hidden="true">
                {task.done && <Check />}
              </span>
              <div className="task-copy">
                <strong>{task.title}</strong>
                <span>
                  <Clock />
                  {task.meta}
                </span>
              </div>
              <button type="button" aria-label={`${task.title}の詳細`} tabIndex={-1}>
                …
              </button>
            </div>
          ))}
        </div>

        <div className="ai-prompt">
          <div className="ai-prompt-icon">
            <Message />
          </div>
          <div>
            <span>AI COACH</span>
            <p>2件目を始めるために、最初の15分でやることを決めましょう。</p>
          </div>
          <span className="status-dot" aria-label="利用可能" />
        </div>
      </div>

      <div className="dashboard-dock" aria-hidden="true">
        <span className="is-active"><Check /></span>
        <span><Calendar /></span>
        <span><Spark /></span>
        <span><Message /></span>
      </div>
    </div>
  )
}
