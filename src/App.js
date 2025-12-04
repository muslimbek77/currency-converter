import React from 'react';
import './App.css';
import CurrencyConverter from './components/CurrencyConverter';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <p className="author-info">503-Guruh: Xatamova Feruzaxon Qaxramonjon qizi</p>
        <h1>💱 Valyuta Konvertori</h1>
        <p>O'zbekistondagi Banklarning O'zaro Kurslar</p>
        <p className="api-source">📊 Ma'lumot Manbasi: O'zbekiston Milliy Banki (NBU)</p>
      </header>
      <main className="app-main">
        <CurrencyConverter />
      </main>
      <footer className="app-footer">
        <p>© 2025 Valyuta Konvertori</p>
      </footer>
    </div>
  );
}

export default App;
