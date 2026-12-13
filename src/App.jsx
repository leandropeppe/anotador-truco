import { useState } from 'react'
import GameSetup from './components/GameSetup.jsx'
import MatchResult from './components/MatchResult.jsx'
import NewMatchModal from './components/NewMatchModal.jsx'
import PreviousResults from './components/PreviousResults.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { useMatch } from './hooks/useMatch.js'
import './styles/app.css'

function App() {
    const { match, previousResults, message, start, score, undo, newMatch } = useMatch()
    const [confirming, setConfirming] = useState(false)
    const [selectedObjective, setSelectedObjective] = useState(15)
    const [showHistory, setShowHistory] = useState(false)
    const openNewMatch = () => {
        setSelectedObjective(match?.objective ?? 15)
        setConfirming(true)
    }
    const hasPoints = Boolean(match?.scores?.nosotros || match?.scores?.ellos)
    return (
        <main className="app-shell">
            {!match ? (
                <GameSetup onStart={start} />
            ) : (
                <>
                    <Scoreboard
                        match={match}
                        onScore={score}
                        onUndo={undo}
                        onHistory={() => setShowHistory((value) => !value)}
                        onNewMatch={openNewMatch}
                        message={message}
                    />
                    {showHistory && <PreviousResults results={previousResults} />}
                    <MatchResult match={match} onNewMatch={openNewMatch} />
                    {confirming && (
                        <NewMatchModal
                            selectedObjective={selectedObjective}
                            onSelect={setSelectedObjective}
                            hasPoints={hasPoints && match.status !== 'finalizada'}
                            onClose={() => setConfirming(false)}
                            onConfirm={() => {
                                newMatch(selectedObjective)
                                setConfirming(false)
                            }}
                        />
                    )}
                </>
            )}
            {!match && <PreviousResults results={previousResults} />}
        </main>
    )
}

export default App
