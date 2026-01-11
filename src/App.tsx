import { TreeView } from './components/tree-view/TreeView';
import { mockTreeData } from './data/treeData';
import './styles/tree-view.css';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Tree View Demo</h1>
      </header>

      <main className="app-main">
        <div className="tree-wrapper">
          <TreeView data={mockTreeData} />
        </div>
      </main>
    </div>
  );
}

export default App;
