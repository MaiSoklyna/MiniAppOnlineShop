import React, { useEffect, useState } from 'react';
import { initTelegramApp, tg } from './services/telegram';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import './App.css';

function App() {
  const [telegramUser, setTelegramUser] = useState(null);

  useEffect(() => {
    const appData = initTelegramApp();
    setTelegramUser(appData.user);
    
    // Apply Telegram theme colors
    document.body.style.backgroundColor = tg.themeParams.bg_color || '#ffffff';
    document.body.style.color = tg.themeParams.text_color || '#000000';
  }, []);

  return (
    <CartProvider>
      <div className="App">
        {telegramUser && (
          <div className="welcome">
            Welcome, {telegramUser.first_name}!
          </div>
        )}
        <Home />
      </div>
    </CartProvider>
  );
}

export default App;
