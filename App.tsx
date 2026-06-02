import React, { useEffect, useRef } from 'react';
import { SafeAreaView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { ErrorBoundary } from './src/components/ErrorBoundary';
import { useGameController } from './src/hooks/useGameController';
import { BoardScreen } from './src/screens/BoardScreen';
import { CimaCastigoScreen } from './src/screens/CimaCastigoScreen';
import { CimaVenganzaScreen } from './src/screens/CimaVenganzaScreen';
import { ConfigScreen } from './src/screens/ConfigScreen';
import { InstructionsScreen } from './src/screens/InstructionsScreen';
import { IntroScreen } from './src/screens/IntroScreen';
import { PresentationScreen } from './src/screens/PresentationScreen';
import { QuestionScreen } from './src/screens/QuestionScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import { VictoryScreen } from './src/screens/VictoryScreen';
import { styles } from './src/styles/gameStyles';

SplashScreen.preventAutoHideAsync();

const SPLASH_TIMEOUT_MS = 3000;

export default function App() {
  return (
    <ErrorBoundary>
      <GameContent />
    </ErrorBoundary>
  );
}

function useHideSplash() {
  const hiddenRef = useRef(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!hiddenRef.current) {
        hiddenRef.current = true;
        void SplashScreen.hideAsync();
      }
    }, SPLASH_TIMEOUT_MS);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!hiddenRef.current) {
      hiddenRef.current = true;
      void SplashScreen.hideAsync();
    }
  }, []);
}

function GameContent() {
  useHideSplash();
  const game = useGameController();

  function renderScreen() {
    switch (game.state.phase) {
      case 'presentation':
        return <PresentationScreen onComplete={() => game.updateState({ phase: 'intro' })} />;
      case 'intro':
        return <IntroScreen updateState={game.updateState} />;
      case 'instructions':
        return <InstructionsScreen updateState={game.updateState} />;
      case 'config':
        return <ConfigScreen state={game.state} updateState={game.updateState} />;
      case 'board':
        return (
          <BoardScreen
            state={game.state}
            pulseAnim={game.pulseAnim}
            onSelectLevel={game.handleSelectLevel}
            onResetGame={game.handleResetGame}
          />
        );
      case 'cima_castigo':
        return <CimaCastigoScreen state={game.state} onSelectCastigo={game.handleSelectCastigo} />;
      case 'question':
        return (
          <QuestionScreen
            state={game.state}
            timeLeft={game.timeLeft}
            timerAnim={game.timerAnim}
            onOptionSelect={game.handleOptionSelect}
          />
        );
      case 'result':
        return <ResultScreen state={game.state} onNextTurn={game.handleNextTurn} />;
      case 'cima_venganza':
        return <CimaVenganzaScreen state={game.state} onApplyVenganza={game.handleApplyVenganza} />;
      case 'victory':
        return <VictoryScreen state={game.state} updateState={game.updateState} onRevancha={game.handleRevancha} />;
      default:
        return null;
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.innerContainer}>{renderScreen()}</View>
    </SafeAreaView>
  );
}
