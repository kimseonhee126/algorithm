import React from 'react';
import Login from './components/Login';
import './App.css';

function App() {
  const handleLogin = (email: string, password: string) => {
    console.log('로그인 시도:', { email, password });
    // 여기에 실제 로그인 API 호출 로직을 추가할 수 있습니다
  };

  return (
    <div className="App">
      <Login onLogin={handleLogin} />
    </div>
  );
}

export default App;
