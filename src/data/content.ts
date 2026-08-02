export const navigation = [
  { label: '特徴', href: '#concept' },
  { label: '仕組み', href: '#execution-loop' },
  { label: '専用アプリ', href: '#app' },
  { label: 'よくある質問', href: '#faq' },
] as const

export const problems = [
  '重要な仕事ほど後回しになる',
  'タスクを書き出しても優先順位が決まらない',
  '計画と現実の予定がつながっていない',
  '未達の原因が分からず、同じ停滞を繰り返す',
] as const

export const conceptSteps = [
  {
    id: '01',
    label: 'Goal',
    title: '目標を定める',
    description: '価値観と事業の現実を踏まえ、本当に取り組むゴールを言語化。',
  },
  {
    id: '02',
    label: 'Design',
    title: '道筋を設計する',
    description: '90日・週次・日次へ分解し、優先順位と完了条件を決定。',
  },
  {
    id: '03',
    label: 'Execute',
    title: '今日、実行する',
    description: '実行時間を確保し、着手を支援。停滞したらその場で再設計。',
  },
  {
    id: '04',
    label: 'Learn',
    title: '行動から学ぶ',
    description: '完了・未達のデータから傾向をつかみ、次の計画と面談を深める。',
  },
] as const

export const roles = {
  human: {
    eyebrow: 'Human coach',
    title: '方向を決める',
    description: '数値だけでは決められないことを、対話で扱う。',
    items: [
      '本当に望むゴールの発見',
      '意味づけ、価値観、葛藤の深掘り',
      '人生・経営に関わる重要判断の支援',
      '大幅な計画変更の承認',
      '信頼関係を通じた変化',
    ],
  },
  ai: {
    eyebrow: 'AI execution partner',
    title: '継続を止めない',
    description: '決めた方向を、現実の一日に接続し続ける。',
    items: [
      'ゴールの構造化とタスク分解',
      '毎日のチェックインと着手支援',
      '優先順位、予定、タスクの再調整',
      '延期理由と行動パターンの分析',
      '週次レポートとコーチ向け要約',
    ],
  },
} as const

export const dailyLoop = [
  {
    time: '07:30',
    label: '朝',
    title: '実行条件を決める',
    body: '最重要タスク、時間、場所、完了条件を確定します。',
  },
  {
    time: '13:00',
    label: '日中',
    title: '停滞を小さくする',
    body: '着手を促し、進まない時はタスクを分解・再配置します。',
  },
  {
    time: '20:30',
    label: '夜',
    title: '結果を次へ渡す',
    body: '完了と未達の理由を記録し、翌日の改善を決めます。',
  },
  {
    time: 'FRI',
    label: '週次',
    title: 'コーチングに接続する',
    body: '行動傾向を分析し、人間コーチの面談で扱う論点を明確にします。',
  },
] as const

export const appFeatures = [
  {
    id: 'today',
    label: 'Today',
    title: '今日の最重要タスク3件',
    body: 'ゴールへの寄与度と予定を踏まえ、今日やる仕事を絞り込みます。',
  },
  {
    id: 'goals',
    label: 'Goals',
    title: '90日ゴールと行動の接続',
    body: '目標・マイルストーン・週次・日次を一つの流れで確認できます。',
  },
  {
    id: 'ai-coach',
    label: 'AI Coach',
    title: '次の一歩が見える対話',
    body: 'タスク分解、完了条件、委任・外注・自動化・削除の判断を支援します。',
  },
  {
    id: 'review',
    label: 'Review',
    title: '先延ばしを、責めずに分析',
    body: '完了率だけでなく、延期理由や行動傾向から次の改善を見つけます。',
  },
  {
    id: 'human-coach',
    label: 'Human Coach',
    title: '行動データで、面談を深く',
    body: 'AIが行動を要約。面談の時間を、大切な判断と軌道修正に使えます。',
  },
] as const

export const comparison = [
  {
    name: '一般的なコーチング',
    human: 'あり',
    execution: '限定的',
    data: '面談中心',
    note: '面談外の実行支援とデータが不足しやすい',
    featured: false,
  },
  {
    name: '一般的なタスク管理',
    human: 'なし',
    execution: '自己管理',
    data: 'タスク中心',
    note: '目標の意味や行動阻害要因までは扱わない',
    featured: false,
  },
  {
    name: '汎用AIチャット',
    human: 'なし',
    execution: '会話時のみ',
    data: '対話中心',
    note: '継続的な行動管理と責任を持つ人間コーチがいない',
    featured: false,
  },
  {
    name: 'S.COMPANY',
    human: 'あり',
    execution: '毎日',
    data: '目標・行動',
    note: '人間の洞察、AIの継続力、行動データを一つに統合',
    featured: true,
  },
] as const

export const scenarios = [
  {
    number: '01',
    title: '経営者',
    body: '経営目標はあるが、緊急業務に流されて重要施策を実行できない。',
  },
  {
    number: '02',
    title: 'ビジネスパーソン',
    body: '次のキャリアや事業に進むための優先順位を整理し、現実の予定に落とし込みたい。',
  },
  {
    number: '03',
    title: '起業準備中の人',
    body: '情報収集と準備だけで止まらず、検証と顧客との対話を具体的な行動へ変えたい。',
  },
] as const

export const programSteps = [
  { number: '01', title: '無料相談・適合確認', body: '目標と現状を伺い、サービスが合うかを相互に確認。' },
  { number: '02', title: '契約・アカウント発行', body: 'ご契約後、専用アプリのアカウントを発行。' },
  { number: '03', title: 'ゴール設計', body: '人間コーチと、価値観・現状・期限から90日のゴールを定義。' },
  { number: '04', title: '90日計画の作成', body: 'AIがマイルストーンと実行タスクへ構造化。' },
  { number: '05', title: '実行とコーチング', body: '毎日のAI実行支援と定期的な人間コーチングを接続。' },
  { number: '06', title: '成果測定・次の90日', body: '行動と成果を振り返り、次の重要ゴールへ更新。' },
] as const

export const trustPoints = [
  {
    title: '最終判断は、あなたに',
    body: 'AIの提案は理由とともに示し、ユーザーが拒否・修正できる設計にします。',
  },
  {
    title: '重要な判断は、人間と',
    body: '大幅なゴール変更や人生・経営に関わる判断は、人間コーチが扱います。',
  },
  {
    title: '対話と行動データを慎重に',
    body: 'サービスで扱う情報を必要な支援のために限定し、慎重に取り扱います。',
  },
] as const

export const faqs = [
  {
    question: '一般的なコーチングと何が違いますか？',
    answer: '人間コーチとの面談だけでなく、契約者専用アプリとAIが日々の実行まで支援します。面談は意味づけや重要判断に集中し、AIはタスク分解・着手・振り返りを継続的に支えます。',
  },
  {
    question: 'ChatGPTやタスク管理アプリとの違いは何ですか？',
    answer: '単発の対話やタスクの保管ではなく、90日ゴールから今日の行動、予定、振り返り、人間コーチの面談までを一つの流れで管理する点です。',
  },
  {
    question: 'AIだけでサービスを利用できますか？',
    answer: '現時点では、人間コーチとAI実行支援を組み合わせた契約者向けサービスとして準備しています。利用形態の詳細は無料相談でご案内します。',
  },
  {
    question: 'どのような目標に対応できますか？',
    answer: '事業成長、売上目標、組織づくり、キャリア、起業準備など、行動と振り返りに分解できる目標を中心に想定しています。医療・心理診断を必要とする支援は対象外です。',
  },
  {
    question: 'アプリは誰でも利用できますか？',
    answer: 'アプリはS.COMPANYのコーチング契約者向けです。一般公開は現在予定していません。',
  },
  {
    question: '入力した情報はどのように扱われますか？',
    answer: '対話と行動データは、目標達成支援とコーチングのために慎重に取り扱います。具体的な保存方法、利用範囲、保持期間は正式提供までにプライバシーポリシーで明示します。',
  },
  {
    question: '料金や提供開始時期はいつ分かりますか？',
    answer: '現在、提供条件を準備中です。最新の料金、募集時期、ご利用開始までの流れは、無料相談または事前登録時にご案内します。',
  },
] as const
