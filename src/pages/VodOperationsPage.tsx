import { Activity, AlertTriangle, Gauge, LockKeyhole, RadioTower, ShieldAlert, Users } from 'lucide-react'
import { PageHeading } from '../components/ui'

const unavailable = 'Not implemented in the current backend'

function Metric({ label, value, detail, icon: Icon }: { label: string; value: string; detail: string; icon: typeof Activity }) {
  return <article className="panel vod-metric"><div className="vod-metric-top"><span>{label}</span><span className="vod-metric-icon"><Icon size={17} /></span></div><strong>{value}</strong><small>{detail}</small></article>
}

export default function VodOperationsPage() {
  return (
    <>
      <PageHeading eyebrow="TRIBAL TV / OPERATIONS" title="VOD management" subtitle="Movies access, session-pool visibility and privileged operations." action={<span className="vod-status-chip"><i /> OPERATIONS API NOT CONNECTED</span>} />
      <section className="vod-emergency panel">
        <div className="vod-emergency-copy">
          <span className="vod-alert-icon"><AlertTriangle size={20} /></span>
          <div><p className="panel-kicker">PRIORITY CONTROL</p><h2>Movies availability</h2><p>The emergency stop and resume controls are not enabled because the protected VOD admin functions and MFA role checks have not been verified as deployed.</p></div>
        </div>
        <div className="vod-emergency-state"><span className="vod-state-dot" /> <strong>State unavailable</strong><button type="button" disabled title={unavailable}>Control unavailable</button></div>
      </section>
      <section className="vod-section">
        <div className="vod-section-heading"><div><p className="panel-kicker">LIVE TELEMETRY</p><h2>Service metrics</h2><p>Counts only. Session tokens and device profiles are never displayed.</p></div><span className="vod-not-probed">NOT PROBED</span></div>
        <div className="vod-metrics-grid">
          <Metric label="Active session pool" value="—" detail="Awaiting protected status function" icon={Gauge} />
          <Metric label="Mints · last hour" value="—" detail="Awaiting protected status function" icon={Activity} />
          <Metric label="Fingerprint collisions" value="—" detail="Awaiting protected status function" icon={ShieldAlert} />
          <Metric label="Quota consumers" value="—" detail="No consumer data endpoint verified" icon={Users} />
        </div>
      </section>
      <section className="vod-two-column">
        <article className="panel vod-info-panel"><div className="panel-heading"><div><p className="panel-kicker">ACCESS MANAGEMENT</p><h2>Movie access accounts</h2></div><Users size={19} /></div><div className="vod-empty"><LockKeyhole size={22} /><strong>Account lookup unavailable</strong><span>The protected exact-email lookup and entitlement functions are not present in the verified frontend integration.</span></div><div className="vod-footnote">No account listing, revoke or restore action is simulated.</div></article>
        <article className="panel vod-info-panel"><div className="panel-heading"><div><p className="panel-kicker">RUNTIME CONFIGURATION</p><h2>Session pool</h2></div><Gauge size={19} /></div><div className="vod-config-row"><span>pool_size</span><strong>—</strong></div><div className="vod-config-row"><span>session_rotation_days</span><strong>—</strong></div><div className="vod-config-row"><span>device_stale_days</span><strong>—</strong></div><div className="vod-footnote">Changes require the role-checked configuration function and an audit record.</div></article>
      </section>
      <section className="panel vod-audit-panel"><div className="panel-heading"><div><p className="panel-kicker">ACCOUNTABILITY</p><h2>VOD administrative audit</h2></div><RadioTower size={19} /></div><div className="vod-empty"><Activity size={22} /><strong>Audit feed not connected</strong><span>The append-only vod_admin_audit table and paged audit function must be deployed before events can be shown.</span></div></section>
      <section className="vod-security-note"><LockKeyhole size={17} /><div><strong>Privileged operations are locked by design</strong><p>The architecture requires Supabase Auth at MFA assurance level aal2 and a role in vod_admin_roles. Catalogue administrators, VOD operators and owners have different permissions. This interface does not write vod_access, vod_sessions or sensitive app_config keys directly.</p></div></section>
    </>
  )
}
