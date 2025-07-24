import React from 'react';
import tree from './tree.json';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h2>Campaign Evaluation Tree</h2>
      </header>
      <main className="App-main">
        <h1>Campaign Evaluation Tree Assignment</h1>
        <p>
          For detailed information about the task, see <code>README.md</code> file.
        </p>
        <p>
          You can find the required tree structure in the <code>tree.json</code> file:
        </p>
        <pre className="nodes">
          <code>{JSON.stringify(tree, null, 2)}</code>
        </pre>

        <p>
          Good luck and please don't hesitate to ask if anything is unclear!
        </p>
      </main>
    </div>
  );
};

export default App;
