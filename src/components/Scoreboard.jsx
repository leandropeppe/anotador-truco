import TeamScore from './TeamScore.jsx'
import MatchstickTray from './MatchstickTray.jsx'
import { useState } from 'react'
import { canUndo } from '../domain/match.js'

export default function Scoreboard({ match, onScore, onUndo, onHistory, onNewMatch, message }) {
    const [dragTeam, setDragTeam] = useState(null)
    return (
        <section aria-labelledby="scoreboard-title" className="scoreboard">
            <header className="scoreboard-header">
                <div>
                    <p className="eyebrow">Mesa de truco · a {match.objective}</p>
                    <h1 id="scoreboard-title">A jugar!</h1>
                </div>
                {match.status === 'finalizada' && (
                    <p className="winner" role="status">
                        Ganó {match.winner === 'nosotros' ? 'Nosotros' : 'Ellos'}
                    </p>
                )}
            </header>
            {message && (
                <p className="message storage-message" role="alert">
                    {message}
                </p>
            )}
            <div className="teams-grid">
                {['nosotros', 'ellos'].map((team) => (
                    <TeamScore
                        key={team}
                        team={team}
                        score={match.scores[team]}
                        objective={match.objective}
                        onScore={onScore}
                        finished={match.status === 'finalizada'}
                        dragActive={dragTeam === team}
                    />
                ))}
            </div>
            <MatchstickTray match={match} onScore={onScore} onDragTeamChange={setDragTeam} />
            <nav className="bottom-controls" aria-label="Controles de partida">
                <button
                    type="button"
                    aria-label="Deshacer"
                    onClick={onUndo}
                    disabled={!canUndo(match)}
                >
                    ↶ <span aria-hidden="true">Deshacer</span>
                </button>
                <button type="button" onClick={onHistory}>
                    ◷ <span>Historial</span>
                </button>
                <button type="button" onClick={onNewMatch}>
                    ＋ <span>Nueva partida</span>
                </button>
            </nav>
        </section>
    )
}
