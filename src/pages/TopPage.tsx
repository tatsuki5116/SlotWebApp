import { Link } from 'react-router-dom'
import { getAllMachines } from '../machines/registry'

export function TopPage() {
  const machines = getAllMachines()

  return (
    <div className="page top-page">
      <header className="page-header">
        <h1>機種選択</h1>
        <p className="page-subtitle">記録するスロットを選んでください</p>
      </header>
      <ul className="machine-list">
        {machines.map((m) => (
          <li key={m.id}>
            <Link to={`/play/${m.id}`} className="machine-card">
              <span className="machine-card-name">{m.name}</span>
              {m.shortName ? (
                <span className="machine-card-short">{m.shortName}</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
