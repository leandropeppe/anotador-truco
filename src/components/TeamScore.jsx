import { projectScore } from '../domain/scoring.js'
import ScoreActions from './ScoreActions.jsx'

function Matchsticks({ score, label, objective }) {
    const projection = projectScore(score, objective)
    const represented =
        objective === 30 && projection.buenas > 0 ? projection.buenas : projection.malas
    const completeGroups = Math.floor(represented / 5)
    const remainingSticks = represented % 5
    const groupCount = Math.min(completeGroups + (remainingSticks > 0 ? 1 : 0), 3)
    const groupSticks = Array.from({ length: groupCount }, (_, index) =>
        index < completeGroups ? 5 : remainingSticks,
    )
    const lines = [
        ['12', '12', '102', '12'],
        ['102', '12', '102', '82'],
        ['102', '82', '12', '82'],
        ['12', '82', '12', '12'],
        ['17', '77', '97', '17'],
    ]
    return (
        <div className="matchsticks" aria-label={`${label}: ${represented} fósforos`} role="img">
            {groupSticks.map((sticks, groupIndex) => (
                <svg
                    key={groupIndex}
                    className="match-group"
                    viewBox="0 0 124 94"
                    aria-hidden="true"
                >
                    <title>{`Grupo de cinco fósforos ${groupIndex + 1}`}</title>
                    <g className="stick-lines">
                        {lines.slice(0, sticks).map(([x1, y1, x2, y2], lineIndex) => (
                            <line key={lineIndex} x1={x1} y1={y1} x2={x2} y2={y2} />
                        ))}
                    </g>
                    <g className="stick-heads">
                        {lines
                            .slice(0, sticks)
                            .flatMap(([x1, y1, x2, y2], lineIndex) => [
                                <circle key={`${lineIndex}-start`} cx={x1} cy={y1} r="5" />,
                                <circle key={`${lineIndex}-end`} cx={x2} cy={y2} r="5" />,
                            ])}
                    </g>
                </svg>
            ))}
            {represented === 0 && <span className="empty-sticks">Todavía sin puntos</span>}
        </div>
    )
}

export default function TeamScore({ team, score, objective, onScore, finished, dragActive }) {
    const projection = projectScore(score, objective)
    const stage = objective === 30 && projection.buenas > 0 ? 'Buenas' : 'Malas'
    const stageClass =
        stage === 'Buenas' ? 'stage-label stage-label-buenas' : 'stage-label stage-label-malas'
    const stageCardClass =
        objective === 30
            ? stage === 'Buenas'
                ? 'team-stage-buenas'
                : 'team-stage-malas'
            : 'team-stage-neutral'
    return (
        <article
            data-drop-team={team}
            className={`team-card team-${team} ${stageCardClass}${dragActive ? ' is-drop-target' : ''}`}
            aria-labelledby={`${team}-title`}
        >
            <div className="team-heading">
                <h2 id={`${team}-title`}>{team === 'nosotros' ? 'Nosotros' : 'Ellos'}</h2>
                {objective === 30 && <span className={stageClass}>{stage}</span>}
            </div>
            {dragActive && (
                <p className="drop-hint" role="status">
                    Soltar para sumar 1
                </p>
            )}
            <p className="score-number" aria-label={`${team}: ${projection.total} puntos`}>
                {projection.total}
            </p>
            {objective === 30 && (
                <div className="score-breakdown">
                    <span className="stage-malas">Malas: {projection.malas}</span>
                    <span className="stage-buenas">Buenas: {projection.buenas}</span>
                </div>
            )}
            <Matchsticks score={score} objective={objective} label={team} />
            <ScoreActions team={team} onScore={onScore} disabledAdd={finished} />
        </article>
    )
}
