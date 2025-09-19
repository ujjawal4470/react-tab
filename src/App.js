import React from 'react';
import logo from './logo.svg';
import './App.css';
import CBC from './CBC';
import FBC from './FBC';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Hello All ... Welcome to React</p>
      </header>

      {/* These two should appear only once below the header */}
      <div style={{ marginTop: "20px" }}>
        <CBC value="S-110" />
        <FBC topis="react" />
      </div>
    </div>
  );
}

export default App;