import { useState } from 'react'
import {HomePage} from "./pages/HomePage/HomePage.tsx";
import type {TScreen} from "./types.ts";
import {DefeatPage} from "./pages/DefeatPage/DefeatPage.tsx";
import {YouDiedScreen} from "./components/YouDiedScreen/YouDiedScreen.tsx";
import {GamePage} from "./pages/GamePage/GamePage.tsx";
import {VictoryIntro} from "./components/VictoryScene/VictoryIntro.tsx";
import {VictoryPage} from "./pages/VictoryPage/VictoryPage.tsx";

export const App = () => {
  const [screen, setScreen] = useState<TScreen>('home');

  if (screen === 'game') {
    return <GamePage
        onDefeat={() => setScreen('deathIntro')}
        onVictory={() => setScreen('victoryIntro')}
    />
  }

  if (screen === 'defeat') {
    return <DefeatPage />
  }
  if (screen === 'deathIntro') {
    return <YouDiedScreen onComplete={() => setScreen('defeat')} />
  }
  if(screen === 'victoryIntro') {
      return <VictoryIntro
          onComplete={() => setScreen('victory')}
      />
  }
  if(screen === 'victory') {
      return <VictoryPage/>
  }

  return (
      <GamePage
          onDefeat={() => setScreen('deathIntro')}
          onVictory={() => setScreen('victoryIntro')}
      />
    // <HomePage onStart={() => setScreen('game')} onSurrender={() => setScreen('deathIntro')}/>
  )
}

