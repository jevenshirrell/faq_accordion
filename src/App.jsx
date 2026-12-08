import { useState } from 'react';
import questions from './data';
import Question from './components/Question';
import Toggle from './components/Toggle';


const App = () => {
  const [activeId, setActiveId] = useState(null);
  const [query, setQuery] = useState('');
  
  const visible = questions.filter((q) => 
    q.title.toLowerCase().includes(query.toLowerCase()),
  );

  function handleToggle(id) {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <main className="container">
      <Toggle></Toggle>
      <h2>React FAQ</h2>
      {/* input is controlled */}
      <input placeholder='Search questions' value={query} onChange={(e) => setQuery(e.target.value)} />
      {visible.map((q) => (
        <Question 
          key={q.id}
          // passes only needed props, others are ignored
          {...q}
          isOpen={q.id === activeId}
          onToggle={handleToggle}
        />
      ))}
      {visible.length === 0 && <p>No matches</p>}
    </main>
  )
}

export default App