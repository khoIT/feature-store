import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Database, Server, Zap, Cloud, Users, TrendingDown, 
  ArrowRight, Play, Pause, RotateCcw, ChevronDown, ChevronUp,
  Activity, Clock, DollarSign, Gamepad2, AlertTriangle, Target
} from 'lucide-react'

const stages = [
  { id: 'problem', label: 'Problem Definition', icon: Target },
  { id: 'sources', label: 'Data Sources', icon: Cloud },
  { id: 'ingestion', label: 'Ingestion', icon: Zap },
  { id: 'transform', label: 'Transformation', icon: Activity },
  { id: 'storage', label: 'Feature Store', icon: Database },
  { id: 'serving', label: 'Serving API', icon: Server },
  { id: 'model', label: 'Churn Model', icon: TrendingDown },
]

const sampleEvent = {
  event_name: "session_end",
  event_time: "2026-01-19T10:15:02Z",
  player_id: "P123",
  game_id: "PlayTogether",
  platform: "android",
  session_seconds: 920,
  levels_gained: 2,
  purchases_in_session: 0
}

const sampleFeatures = {
  time_since_last_session_min: 43,
  sessions_last_24h: 2,
  playtime_last_24h_min: 18,
  days_since_last_spend: 9,
  spend_30d_net_usd: 4.99,
  checkout_starts_last_24h: 1,
  offer_views_last_24h: 6,
  crash_rate_last_24h: 0.05,
  days_since_install: 28,
  payer_type: "dolphin"
}

const samplePrediction = {
  player_id: "P123",
  churn_prob_7d: 0.78,
  risk_band: "high",
  recommended_action: "Show retention bundle",
  top_drivers: [
    "days_since_last_spend",
    "checkout_starts_without_purchase",
    "offer_views_last_24h"
  ]
}

function App() {
  const [activeStage, setActiveStage] = useState('problem')
  const [isAnimating, setIsAnimating] = useState(false)
  const [expandedSection, setExpandedSection] = useState(null)
  const [dataFlowStep, setDataFlowStep] = useState(0)

  const runAnimation = () => {
    setIsAnimating(true)
    setDataFlowStep(0)
    const stageOrder = stages.map(s => s.id)
    let step = 0
    const interval = setInterval(() => {
      if (step < stageOrder.length) {
        setActiveStage(stageOrder[step])
        setDataFlowStep(step)
        step++
      } else {
        clearInterval(interval)
        setIsAnimating(false)
      }
    }, 1500)
  }

  const resetAnimation = () => {
    setActiveStage('problem')
    setDataFlowStep(0)
    setIsAnimating(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Feature Store for Churn Prediction</h1>
                <p className="text-sm text-slate-400">Play Together - Spend Churn 7-Day Model</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={isAnimating ? null : runAnimation}
                disabled={isAnimating}
                className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-600 rounded-lg transition-colors"
              >
                {isAnimating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isAnimating ? 'Running...' : 'Animate Flow'}
              </button>
              <button
                onClick={resetAnimation}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Key Message Banner */}
      <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <p className="text-amber-200 text-sm">
              <strong>Key Insight:</strong> A feature store should only be built once you specify the problem to solve. 
              Here: <em>predicting users who will stop spending in Play Together within 7 days</em>.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Pipeline Stages Navigation */}
        <div className="mb-10">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-4">
            {stages.map((stage, idx) => {
              const Icon = stage.icon
              const isActive = activeStage === stage.id
              const isPassed = stages.findIndex(s => s.id === activeStage) > idx
              
              return (
                <div key={stage.id} className="flex items-center">
                  <motion.button
                    onClick={() => setActiveStage(stage.id)}
                    className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl transition-all min-w-[100px] ${
                      isActive 
                        ? 'bg-violet-600 shadow-lg shadow-violet-500/30' 
                        : isPassed 
                          ? 'bg-slate-700/50 text-slate-300'
                          : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                    }`}
                    animate={isActive ? { scale: 1.05 } : { scale: 1 }}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                    <span className="text-xs font-medium whitespace-nowrap">{stage.label}</span>
                  </motion.button>
                  {idx < stages.length - 1 && (
                    <motion.div 
                      className="mx-2"
                      animate={{ 
                        opacity: isPassed || isActive ? 1 : 0.3,
                        scale: dataFlowStep === idx + 1 && isAnimating ? [1, 1.5, 1] : 1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className={`w-5 h-5 ${isPassed ? 'text-violet-400' : 'text-slate-600'}`} />
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Stage Content */}
        <div className="min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeStage === 'problem' && <ProblemDefinition />}
            {activeStage === 'sources' && <DataSources />}
            {activeStage === 'ingestion' && <IngestionLayer />}
            {activeStage === 'transform' && <TransformLayer />}
            {activeStage === 'storage' && <StorageLayer />}
            {activeStage === 'serving' && <ServingLayer />}
            {activeStage === 'model' && <ModelOutput />}
          </motion.div>
        </AnimatePresence>
        </div>

        {/* Data Flow Visualization */}
        <div className="mt-16 pt-8 border-t border-slate-700/50">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-violet-400" />
            Live Data Flow Example
          </h2>
          <DataFlowDiagram activeStage={activeStage} />
        </div>

        {/* Full Architecture Diagram */}
        <div className="mt-16 pt-8 border-t border-slate-700/50">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-violet-400" />
            Complete Feature Store Architecture
          </h2>
          <ArchitectureDiagram />
        </div>

        {/* Timeline Example */}
        <div className="mt-16 pt-8 border-t border-slate-700/50">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-violet-400" />
            Player Journey Timeline (P123)
          </h2>
          <PlayerTimeline />
        </div>

        {/* Key Takeaways */}
        <div className="mt-16 pt-8 border-t border-slate-700/50 mb-8">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-violet-400" />
            Key Takeaways
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-2xl p-6 border border-violet-500/30">
              <h3 className="font-semibold mb-2">1. Problem First</h3>
              <p className="text-sm text-slate-300">
                Define churn (spend-based, 7-day window) before building any infrastructure. 
                The problem drives feature selection, windows, and serving requirements.
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl p-6 border border-emerald-500/30">
              <h3 className="font-semibold mb-2">2. Dual Path Design</h3>
              <p className="text-sm text-slate-300">
                Stream for real-time scoring (seconds latency), batch for training correctness 
                (point-in-time, finance-accurate). Same definitions, different compute.
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl p-6 border border-amber-500/30">
              <h3 className="font-semibold mb-2">3. Training/Serving Parity</h3>
              <p className="text-sm text-slate-300">
                Feature registry ensures identical feature definitions across offline training 
                and online serving. Version everything. Monitor for drift.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-slate-400">
            Feature Store Visualization for <strong className="text-violet-400">Play Together</strong> Churn Prediction
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Spend-Churn 7-Day Model • Real-time + Batch Architecture • Point-in-time Correctness
          </p>
        </div>
      </footer>
    </div>
  )
}

function ProblemDefinition() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-violet-400" />
          Churn Definition
        </h3>
        <div className="space-y-4">
          <div className="bg-slate-900/50 rounded-xl p-4">
            <p className="text-sm text-slate-400 mb-2">Spend-Churn 7-Day</p>
            <p className="text-lg font-mono text-amber-400">
              label = 1 if NO purchase in (t₀, t₀ + 7 days]
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <p><strong className="text-violet-400">Why spend-based?</strong></p>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li>Revenue impact is direct and measurable</li>
              <li>Enables targeted retention offers</li>
              <li>Clear ROI on intervention costs</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-violet-400" />
          Entity Design
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 bg-slate-900/50 rounded-lg p-3">
            <span className="text-xs bg-violet-500/20 text-violet-300 px-2 py-1 rounded">Primary Key</span>
            <code className="text-sm text-emerald-400">player_id</code>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/50 rounded-lg p-3">
            <span className="text-xs bg-slate-600 text-slate-300 px-2 py-1 rounded">Secondary</span>
            <code className="text-sm text-slate-300">game_id, platform, region</code>
          </div>
          <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <p className="text-xs text-amber-300">
              <strong>Important:</strong> The problem definition drives ALL downstream design decisions - 
              what features to compute, what windows to use, and how to serve predictions.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataSources() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-emerald-400" />
          Streaming Sources (Real-time)
        </h3>
        <div className="space-y-3">
          {[
            { topic: 'game.events.session', events: ['session_start', 'session_end'] },
            { topic: 'game.events.purchase', events: ['purchase_intent', 'purchase_success'] },
            { topic: 'game.events.economy', events: ['currency_change', 'offer_view'] },
            { topic: 'game.events.engagement', events: ['level_up', 'quest_complete'] },
          ].map((source, idx) => (
            <div key={idx} className="bg-slate-900/50 rounded-lg p-3">
              <code className="text-xs text-emerald-400">{source.topic}</code>
              <div className="flex flex-wrap gap-1 mt-2">
                {source.events.map((e, i) => (
                  <span key={i} className="text-xs bg-slate-700 px-2 py-1 rounded">{e}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-400" />
          Batch Sources (Daily/Hourly)
        </h3>
        <div className="space-y-3">
          {[
            { name: 'Finance Ledger', desc: 'Net revenue, refunds, chargebacks' },
            { name: 'UA Attribution', desc: 'Campaign, channel, install source' },
            { name: 'Player Profiles', desc: 'Country, device, install date' },
            { name: 'Support Tickets', desc: 'Complaints, bans, issues' },
          ].map((source, idx) => (
            <div key={idx} className="bg-slate-900/50 rounded-lg p-3 flex items-start gap-3">
              <Database className="w-4 h-4 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium">{source.name}</p>
                <p className="text-xs text-slate-400">{source.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function IngestionLayer() {
  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4">Sample Raw Event</h3>
        <pre className="bg-slate-900 rounded-xl p-4 text-sm overflow-x-auto">
          <code className="text-emerald-400">{JSON.stringify(sampleEvent, null, 2)}</code>
        </pre>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="font-medium mb-2 text-violet-400">Kafka Topics</h4>
          <p className="text-sm text-slate-300">Partitioned by player_id for ordering</p>
          <p className="text-xs text-slate-500 mt-2">Retention: 3-7 days</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="font-medium mb-2 text-violet-400">Schema Registry</h4>
          <p className="text-sm text-slate-300">Avro/Protobuf validation</p>
          <p className="text-xs text-slate-500 mt-2">Prevents breaking changes</p>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="font-medium mb-2 text-violet-400">Dead Letter Queue</h4>
          <p className="text-sm text-slate-300">Malformed event handling</p>
          <p className="text-xs text-slate-500 mt-2">Debugging & recovery</p>
        </div>
      </div>
    </div>
  )
}

function TransformLayer() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-emerald-500/30">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-semibold">Stream Transforms</h3>
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded">~seconds latency</span>
        </div>
        <p className="text-sm text-slate-400 mb-4">Flink / Spark Streaming - Real-time aggregates for scoring</p>
        <div className="space-y-2">
          {[
            { name: 'sessions_last_24h', type: 'counter' },
            { name: 'playtime_last_24h_min', type: 'sum' },
            { name: 'time_since_last_session_min', type: 'timestamp' },
            { name: 'offer_views_last_24h', type: 'counter' },
            { name: 'checkout_starts_last_24h', type: 'counter' },
            { name: 'crash_rate_last_24h', type: 'ratio' },
          ].map((f, idx) => (
            <div key={idx} className="flex items-center justify-between bg-slate-900/50 rounded-lg px-3 py-2">
              <code className="text-sm text-emerald-400">{f.name}</code>
              <span className="text-xs text-slate-500">{f.type}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-blue-500/30">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold">Batch Transforms</h3>
          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">daily/hourly</span>
        </div>
        <p className="text-sm text-slate-400 mb-4">Spark / dbt - Point-in-time correct for training</p>
        <div className="space-y-2">
          {[
            { name: 'days_since_last_spend', type: 'recency' },
            { name: 'spend_30d_net_usd', type: 'monetary' },
            { name: 'purchase_count_30d', type: 'frequency' },
            { name: 'lifetime_spend_net_usd', type: 'lifetime' },
            { name: 'avg_basket_size_30d', type: 'avg' },
            { name: 'payer_type', type: 'segment' },
          ].map((f, idx) => (
            <div key={idx} className="flex items-center justify-between bg-slate-900/50 rounded-lg px-3 py-2">
              <code className="text-sm text-blue-400">{f.name}</code>
              <span className="text-xs text-slate-500">{f.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StorageLayer() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-400" />
          Offline Store
        </h3>
        <p className="text-sm text-slate-400 mb-4">Delta Lake / Iceberg on S3 - Training & Analytics</p>
        <div className="space-y-3">
          <div className="bg-slate-900/50 rounded-lg p-3">
            <code className="text-xs text-blue-400">feature_player_daily</code>
            <p className="text-xs text-slate-500 mt-1">Partitioned by feature_date</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3">
            <code className="text-xs text-blue-400">labels_spend_churn_7d</code>
            <p className="text-xs text-slate-500 mt-1">player_id, t0, label, window_end</p>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3">
            <code className="text-xs text-blue-400">raw_events_*</code>
            <p className="text-xs text-slate-500 mt-1">Immutable event lake (backfill source)</p>
          </div>
        </div>
      </div>
      
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-emerald-400" />
          Online Store
        </h3>
        <p className="text-sm text-slate-400 mb-4">Redis / DynamoDB - Low-latency serving</p>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-slate-500">Key:</span>
            <code className="text-xs text-amber-400">player_features:PlayTogether:P123</code>
          </div>
          <pre className="text-xs text-emerald-400 overflow-x-auto">
{`{
  "time_since_last_session_min": 43,
  "sessions_last_24h": 2,
  "days_since_last_spend": 9,
  "offer_views_last_24h": 6,
  "feature_version": "v12",
  "updated_at": "2026-01-19T10:15:05Z"
}`}
          </pre>
        </div>
        <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <p className="text-xs text-amber-300">TTL: Short windows expire (5m, 1h). Timestamps for freshness checks.</p>
        </div>
      </div>
    </div>
  )
}

function ServingLayer() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">API Request</h3>
          <pre className="bg-slate-900 rounded-xl p-4 text-xs overflow-x-auto">
            <code className="text-amber-400">{`GET /features/spend_churn

{
  "player_id": "P123",
  "game_id": "PlayTogether",
  "request_time": "2026-01-19T11:00:00Z"
}`}</code>
          </pre>
        </div>
        
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">API Response</h3>
          <pre className="bg-slate-900 rounded-xl p-4 text-xs overflow-x-auto">
            <code className="text-emerald-400">{JSON.stringify({
              entity: { player_id: "P123", game_id: "PlayTogether" },
              as_of_time: "2026-01-19T11:00:00Z",
              features: sampleFeatures,
              meta: { feature_set_version: "spend_churn_v12" }
            }, null, 2)}</code>
          </pre>
        </div>
      </div>
      
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-violet-500/30">
        <h3 className="text-lg font-semibold mb-4">Serving Flow</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { step: 1, title: 'Fetch Online', desc: 'Get features from Redis by key' },
            { step: 2, title: 'On-Demand', desc: 'Compute request-time features' },
            { step: 3, title: 'Validate', desc: 'Check freshness, fill defaults' },
            { step: 4, title: 'Return', desc: 'Send feature vector to model' },
          ].map((item) => (
            <div key={item.step} className="bg-slate-900/50 rounded-xl p-4 text-center">
              <div className="w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center mx-auto mb-2 font-bold">
                {item.step}
              </div>
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ModelOutput() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-red-400" />
          Churn Prediction Output
        </h3>
        <pre className="bg-slate-900 rounded-xl p-4 text-sm overflow-x-auto">
          <code className="text-emerald-400">{JSON.stringify(samplePrediction, null, 2)}</code>
        </pre>
      </div>
      
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold mb-4">Intervention Actions</h3>
        <div className="space-y-3">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs bg-red-500 text-white px-2 py-1 rounded font-bold">HIGH RISK</span>
              <span className="text-sm">78% churn probability</span>
            </div>
            <p className="text-sm text-slate-300">Player P123 in Play Together</p>
          </div>
          
          <div className="bg-slate-900/50 rounded-xl p-4">
            <p className="text-sm font-medium text-violet-400 mb-2">Recommended Actions:</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Show discounted retention bundle
              </li>
              <li className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" />
                Trigger re-engagement push notification
              </li>
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                Invite to limited-time event
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataFlowDiagram({ activeStage }) {
  const steps = [
    { id: 'event', label: 'Raw Event', bgClass: 'bg-emerald-500/20', borderClass: 'border-emerald-500/30', dotClass: 'bg-emerald-400' },
    { id: 'kafka', label: 'Kafka', bgClass: 'bg-amber-500/20', borderClass: 'border-amber-500/30', dotClass: 'bg-amber-400' },
    { id: 'flink', label: 'Flink', bgClass: 'bg-violet-500/20', borderClass: 'border-violet-500/30', dotClass: 'bg-violet-400' },
    { id: 'redis', label: 'Redis', bgClass: 'bg-red-500/20', borderClass: 'border-red-500/30', dotClass: 'bg-red-400' },
    { id: 'api', label: 'Feature API', bgClass: 'bg-blue-500/20', borderClass: 'border-blue-500/30', dotClass: 'bg-blue-400' },
    { id: 'model', label: 'ML Model', bgClass: 'bg-fuchsia-500/20', borderClass: 'border-fuchsia-500/30', dotClass: 'bg-fuchsia-400' },
  ]

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
      <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex items-center">
            <motion.div 
              className={`flex flex-col items-center gap-2 p-4 rounded-xl ${step.bgClass} border ${step.borderClass} min-w-[100px]`}
              animate={{ 
                scale: activeStage === stages[idx]?.id ? 1.1 : 1,
                opacity: 1
              }}
            >
              <div className={`w-3 h-3 rounded-full ${step.dotClass}`} />
              <span className="text-xs font-medium">{step.label}</span>
            </motion.div>
            {idx < steps.length - 1 && (
              <motion.div 
                className="mx-3"
                animate={{ opacity: 0.7 }}
              >
                <ArrowRight className="w-5 h-5 text-slate-500" />
              </motion.div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 grid md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-emerald-400 font-medium mb-1">Stream Path (Real-time)</p>
          <p className="text-slate-400">Event → Kafka → Flink → Redis → API → Model</p>
          <p className="text-slate-500">Latency: ~seconds</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-blue-400 font-medium mb-1">Batch Path (Training)</p>
          <p className="text-slate-400">Event Lake → Spark → Delta Lake → Training Pipeline</p>
          <p className="text-slate-500">Latency: hours/daily</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-amber-400 font-medium mb-1">Key Principle</p>
          <p className="text-slate-400">Same feature definitions for both paths ensures training/serving parity</p>
        </div>
      </div>
    </div>
  )
}

function ArchitectureDiagram() {
  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Data Sources Column */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-sm font-semibold text-slate-400 mb-3">DATA SOURCES</h4>
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium">Game Client</span>
            </div>
            <p className="text-xs text-slate-500">Events, sessions, purchases</p>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-medium">Data Warehouse</span>
            </div>
            <p className="text-xs text-slate-500">Finance, UA, profiles</p>
          </div>
        </div>

        {/* Arrow */}
        <div className="lg:col-span-1 flex items-center justify-center">
          <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 lg:rotate-0" />
        </div>

        {/* Ingestion + Transform Column */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-sm font-semibold text-slate-400 mb-3">INGESTION & TRANSFORM</h4>
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-medium">Kafka</span>
            </div>
            <p className="text-xs text-slate-500">Event streaming, partitioned by player_id</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-violet-500/10 border border-violet-500/30 rounded-lg p-3">
              <span className="text-xs font-medium text-violet-400">Flink</span>
              <p className="text-xs text-slate-500 mt-1">Stream</p>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
              <span className="text-xs font-medium text-blue-400">Spark</span>
              <p className="text-xs text-slate-500 mt-1">Batch</p>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="lg:col-span-1 flex items-center justify-center">
          <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 lg:rotate-0" />
        </div>

        {/* Feature Store Column */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-sm font-semibold text-slate-400 mb-3">FEATURE STORE</h4>
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-red-400" />
              <span className="text-xs font-medium">Online Store</span>
            </div>
            <p className="text-xs text-slate-500">Redis - low latency</p>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-medium">Offline Store</span>
            </div>
            <p className="text-xs text-slate-500">Delta Lake - training</p>
          </div>
          <div className="bg-slate-700/50 rounded-lg p-2 text-center">
            <span className="text-xs text-slate-400">Feature Registry</span>
          </div>
        </div>

        {/* Arrow */}
        <div className="lg:col-span-1 flex items-center justify-center">
          <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 lg:rotate-0" />
        </div>

        {/* Serving + Model Column */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-sm font-semibold text-slate-400 mb-3">SERVING & MODEL</h4>
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-medium">Feature API</span>
            </div>
            <p className="text-xs text-slate-500">GET /features/spend_churn</p>
          </div>
          <div className="bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-fuchsia-400" />
              <span className="text-xs font-medium">Churn Model</span>
            </div>
            <p className="text-xs text-slate-500">Predict → Intervene</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-slate-700 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="text-slate-400">Real-time path (~seconds)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-400" />
          <span className="text-slate-400">Batch path (hourly/daily)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="text-slate-400">Shared infrastructure</span>
        </div>
      </div>
    </div>
  )
}

function PlayerTimeline() {
  const events = [
    { time: 'Jan 10', event: 'Last Purchase', detail: '$4.99 gem pack', type: 'purchase', icon: DollarSign },
    { time: 'Jan 17', event: 'Session Start', detail: '45 min playtime', type: 'session', icon: Gamepad2 },
    { time: 'Jan 18', event: 'Offer Views', detail: '3 store opens, no buy', type: 'intent', icon: Activity },
    { time: 'Jan 19 10:00', event: 'Session End', detail: 'Offer viewed, checkout started', type: 'session', icon: Gamepad2 },
    { time: 'Jan 19 10:15', event: 'Flink Update', detail: 'Features updated in Redis', type: 'system', icon: Zap },
    { time: 'Jan 19 11:00', event: 'Churn Score', detail: '78% risk - HIGH', type: 'prediction', icon: AlertTriangle },
    { time: 'Jan 19 11:01', event: 'Intervention', detail: 'Retention bundle shown', type: 'action', icon: Target },
  ]

  const typeColors = {
    purchase: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400',
    session: 'bg-blue-500/20 border-blue-500/30 text-blue-400',
    intent: 'bg-amber-500/20 border-amber-500/30 text-amber-400',
    system: 'bg-violet-500/20 border-violet-500/30 text-violet-400',
    prediction: 'bg-red-500/20 border-red-500/30 text-red-400',
    action: 'bg-fuchsia-500/20 border-fuchsia-500/30 text-fuchsia-400',
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700" />
        
        <div className="space-y-6">
          {events.map((item, idx) => {
            const Icon = item.icon
            const colorClass = typeColors[item.type]
            return (
              <motion.div 
                key={idx}
                className="relative pl-12"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                {/* Timeline dot */}
                <div className={`absolute left-2 w-5 h-5 rounded-full ${colorClass} border flex items-center justify-center`}>
                  <Icon className="w-3 h-3" />
                </div>
                
                {/* Event card */}
                <div className={`${colorClass} border rounded-lg p-3`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-500">{item.time}</span>
                    <span className="text-xs font-medium">{item.event}</span>
                  </div>
                  <p className="text-sm">{item.detail}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="mt-6 p-4 bg-slate-900/50 rounded-xl">
        <p className="text-sm text-slate-300">
          <strong className="text-violet-400">Summary:</strong> Player P123's journey shows declining engagement signals. 
          The feature store captured intent signals (offer views without purchase) in real-time, 
          enabling the model to predict high churn risk and trigger an immediate retention intervention.
        </p>
      </div>
    </div>
  )
}

export default App
