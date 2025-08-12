import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ThemeProvider } from './contexts/Theme'
import { useEffect } from 'react'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'

function App() {
  const [themeMode, setThemeMode] = useState("light");

  const lightTheme = () => {
    console.log("Switching to light theme");
    setThemeMode("light");
  };
  const darkTheme = () => {
    console.log("Switching to dark theme");
    setThemeMode("dark");
  };
  //actual theme switcher logic
  useEffect(()=> {
    console.log("Theme changing to:", themeMode);
    const html = document.querySelector('html');
    html.classList.remove('dark', 'light');
    html.classList.add(themeMode);
    console.log("HTML classes after change:", html.className);
  }, [themeMode])

  return (
    <>
      <ThemeProvider
        value={{theme: themeMode, lightTheme, darkTheme}}
      >
        <div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn />
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       <Card />
                       
                    </div>
                </div>
      </div>
      </ThemeProvider>
    </>
  )
}

export default App
