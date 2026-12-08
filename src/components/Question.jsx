import React from 'react'

// no useState, parent controls if its open
const Question = ({ id, title, info, isOpen, onToggle }) => {
    return (
        <article className="question">
            <header>
                <h4>{title}</h4>
                {/* passes its own id back up */}
                <button onClick={() => onToggle(id)}>{isOpen ? '-' : '+'}</button>
            </header>
            {isOpen && <p>{info}</p>}
        </article>
    )
}

export default Question