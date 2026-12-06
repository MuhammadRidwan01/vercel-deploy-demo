import React from 'react'
import confetti from 'canvas-confetti' // Error: missing dependency in package.json
import { AlertTriangle, CheckCircle2, Globe, Lock, Server, Terminal } from 'lucide-react'

confetti()

export default function App() {
  const appTitle = import.meta.env.VITE_APP_TITLE
  const host = typeof window !== 'undefined' ? window.location.host : 'vercel.app'

  if (!appTitle) {
    return (
      <main className="shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark">
              <Server size={18} />
            </span>
            <span>Vercel Production Runtime · {host}</span>
          </div>
          <span className="badge badge-error">
            <AlertTriangle size={16} />
            ENV_CONFIG_ERROR
          </span>
        </header>

        <section className="card-error">
          <div className="error-kicker">
            <AlertTriangle size={18} />
            Runtime Configuration Failure
          </div>
          <h1 className="error-title">Error: Missing Environment Variable</h1>
          <p className="error-desc">
            Application booted without required production environment configuration. Dashboard data cannot initialize.
          </p>

          <div className="code-panel">
            <div>&gt; Checking runtime env: <strong>import.meta.env.VITE_APP_TITLE</strong></div>
            <div style={{ marginTop: '8px' }}>&gt; Value received: <strong>undefined</strong> (Error: Missing Environment Variable / API Key)</div>
          </div>

          <div className="fix-hint">
            <Terminal size={18} />
            <span>Action Required: Add VITE_APP_TITLE in Vercel Project Settings → Environment Variables, then Redeploy.</span>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">
            <Globe size={18} />
          </span>
          <span>https://{host}</span>
        </div>
        <span className="badge badge-ok">
          <CheckCircle2 size={16} />
          HTTPS Ready · Production Live
        </span>
      </header>

      <section className="card-ready">
        <div className="ready-kicker">
          <CheckCircle2 size={18} />
          Deployment Verified · Group 11 Hestia
        </div>
        <h1 className="ready-title">{appTitle}</h1>
        <p className="ready-sub">
          Muhammad Ridwan — CCIT 1B · Deployed on Vercel Global Edge Network
        </p>

        <div className="metrics-grid">
          <div className="metric-box">
            <div className="metric-label">Deployment Status</div>
            <div className="metric-value green">
              <CheckCircle2 size={22} />
              Ready (200 OK)
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-label">SSL / HTTPS</div>
            <div className="metric-value">
              <Lock size={20} color="#059669" />
              TLS 1.3 Active
            </div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Root Directory</div>
            <div className="metric-value">./app (Vite)</div>
          </div>
        </div>

        <div className="env-banner">
          <span>VITE_APP_TITLE = &quot;{appTitle}&quot;</span>
          <span>ENV LOADED ✓</span>
        </div>
      </section>
    </main>
  )
}
