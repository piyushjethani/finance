import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'
import { store } from './store'
import { ThemeProvider } from './context/ThemeContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
        <Toaster 
          position="top-right"
          toastOptions={{
            className: 'dark:bg-surface-card dark:text-white border dark:border-gray-800',
            duration: 3000,
          }}
        />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>,
)
