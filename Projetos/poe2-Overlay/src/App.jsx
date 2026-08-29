import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const translate = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5678/webhook/3fa3f953-737c-470f-b285-0709f10f8ba4', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texto: input }),
      });
      const data = await response.json();
      setOutput(data.output || "Erro na tradução");
    } catch (err) {
      setOutput("Erro ao conectar no n8n");
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    // Sem alert, cópia silenciosa!
  };

  const resetApp = () => {
    setInput('');
    setOutput('');
  };

  const closeApp = () => {
    window.close();
  };

  return (
    <div className="overlay-container">
      {/* Header com o título arrastável e o botão de fechar */}
      <div className="header">
        <div className="drag-handle">PoE2 Translator Agent</div>
        <button className="close-btn" onClick={closeApp}>X</button>
      </div>
      
      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && translate()}
        placeholder="O que quer dizer? (Enter)"
      />

      <div className="result-area">
        {loading ? <span className="loading">Pensando...</span> : <span>{output}</span>}
      </div>

      {/* Mostra os botões de ação apenas se tiver alguma tradução pronta */}
      {output && (
        <div className="action-buttons">
          <button onClick={copyToClipboard} className="btn copy">Copiar</button>
          <button onClick={resetApp} className="btn reset">Nova Frase</button>
        </div>
      )}
    </div>
  );
}

export default App;