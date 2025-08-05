import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        {/* 요소를 추가하고 확인하기 - 리액트는 hot reload 기능이 있어서 파일을 저장하여 자동 브라우저가 새로고침됨. */}
        <p>
          리액트의 프로젝트 구조 및 파일들에 대해 알아봅시다.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
