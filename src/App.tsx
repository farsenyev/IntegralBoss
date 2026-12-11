import { useState } from 'react'
import {HomePage} from "./pages/HomePage/HomePage.tsx";
import type {TScreen} from "./types.ts";
import {DefeatPage} from "./pages/DefeatPage/DefeatPage.tsx";
import {YouDiedScreen} from "./components/YouDiedScreen/YouDiedScreen.tsx";

export const App = () => {
  const [screen, setScreen] = useState<TScreen>('home');

  if (screen === 'game') {
    return <h1>Битва началась!</h1>;
  }

  if (screen === 'defeat') {
    return <DefeatPage />
  }
  if (screen === 'deathIntro') {
    return <YouDiedScreen onComplete={() => setScreen('defeat')} />
  }
  return (
    <HomePage onStart={() => setScreen('game')} onSurrender={() => setScreen('deathIntro')}/>
  )
}

