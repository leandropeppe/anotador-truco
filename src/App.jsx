import { useState } from 'react'
import GameSetup from './components/GameSetup.jsx'
import MatchResult from './components/MatchResult.jsx'
import PreviousResults from './components/PreviousResults.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { useMatch } from './hooks/useMatch.js'
import './styles/app.css'

function App() {
  const { match, previousResults, message, start, score, undo, newMatch } = useMatch()
  const [confirming, setConfirming] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const objective = match?.objective ?? 15
  return <main className="app-shell">{!match ? <GameSetup onStart={start} /> : <><Scoreboard match={match} onScore={score} onUndo={undo} onHistory={() => setShowHistory((value) => !value)} onNewMatch={() => setConfirming(true)} message={message} />{showHistory && <PreviousResults results={previousResults} />}<MatchResult match={match} onNewMatch={() => setConfirming(true)} />{confirming && <section className="confirm-card" role="dialog" aria-labelledby="confirm-title"><h2 id="confirm-title">¿Comenzar una nueva partida?</h2><p>El resultado final se conservará para consultarlo después.</p><button type="button" onClick={() => { newMatch(objective); setConfirming(false) }}>Confirmar</button><button type="button" onClick={() => setConfirming(false)}>Cancelar</button></section>}</>}{!match && <PreviousResults results={previousResults} />}</main>
}

export default App
