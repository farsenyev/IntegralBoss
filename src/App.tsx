import { useState } from 'react'
import {HomePage} from "./pages/HomePage/HomePage.tsx";
import type {TScreen} from "./types.ts";

export const App = () => {
  const [screen, setScreen] = useState<TScreen>('home');

  if (screen === 'game') {
    return <h1>Битва началась!</h1>;
  }

  if (screen === 'defeat') {
    return <h1>Вы сдались! Босс победил 😈</h1>;
  }
  return (
    <HomePage onStart={() => setScreen('game')} onSurrender={() => setScreen('defeat')}/>
  )
}

