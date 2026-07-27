import { Routes, Route } from 'react-router-dom'

// Placeholder pages — will be replaced as modules are built
function ComingSoon({ name }: { name: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg-primary)' }}>
      <div className="text-center space-y-3">
        <div className="text-4xl font-bold" style={{ color: 'var(--color-accent-teal)' }}>
          EchoAI Enterprise
        </div>
        <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
          {name} — Coming Soon
        </p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ComingSoon name="Home" />} />
      <Route path="*" element={<ComingSoon name="404 — Not Found" />} />
    </Routes>
  )
}
