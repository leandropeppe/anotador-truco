const OBJECTIVES = [15, 30]

export default function ObjectiveSelector({ selectedObjective, onSelect, name = 'objective' }) {
    return (
        <div className="objective-options" role="radiogroup" aria-label="Objetivo de la partida">
            {OBJECTIVES.map((objective) => (
                <label
                    key={objective}
                    className={`objective-card${selectedObjective === objective ? ' is-selected' : ''}`}
                >
                    <input
                        className="objective-input"
                        type="radio"
                        name={name}
                        value={objective}
                        checked={selectedObjective === objective}
                        onChange={() => onSelect(objective)}
                    />
                    <span className="objective-number">{objective}</span>{' '}
                    <span className="objective-label">puntos</span>
                    <span className="objective-check" aria-hidden="true">
                        {selectedObjective === objective ? '✓' : ''}
                    </span>
                </label>
            ))}
        </div>
    )
}
