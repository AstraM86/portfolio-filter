import React from 'react';
import Portfolio from './components/Portfolio';
import { projects } from './data/projects';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Портфолио</h1>
      <Portfolio projects={projects} />
    </div>
  );
}

export default App;
