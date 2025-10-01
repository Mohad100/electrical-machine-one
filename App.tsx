import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import TopicSelector from './components/TopicSelector';
import ExplanationView from './components/ExplanationView';
import QuizView from './components/QuizView';
import ProblemSolverView from './components/ProblemSolverView';
import ApiKeyModal from './components/ApiKeyModal';
import { initializeAi } from './services/geminiService';
import type { ViewState, Topic } from './types';

type Theme = 'light' | 'dark';
const API_KEY_SESSION_STORAGE = 'gemini-api-key';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>({ view: 'topicSelector', topic: null });
  const [theme, setTheme] = useState<Theme>('dark');
  const [isApiKeyModalOpen, setApiKeyModalOpen] = useState(false);
  const [isAiReady, setIsAiReady] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    // For backend approach, we assume the API key is configured on the server
    // We just initialize with a dummy value to indicate the service is ready
    if (initializeAi('backend-configured')) {
      setIsAiReady(true);
    } else {
      setApiKeyModalOpen(true);
    }
  }, []);

  const handleSaveApiKey = useCallback((apiKey: string) => {
    if (initializeAi(apiKey)) {
      sessionStorage.setItem(API_KEY_SESSION_STORAGE, apiKey);
      setIsAiReady(true);
      setApiKeyModalOpen(false);
    } else {
      alert("Failed to initialize with the provided API Key. Please check the key and try again.");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);
  
  const handleOpenApiKeyModal = useCallback(() => {
    setApiKeyModalOpen(true);
  }, []);

  const handleSelectTopic = useCallback((topic: Topic, mode: 'explain' | 'quiz') => {
    if (mode === 'explain') {
      setViewState({ view: 'explanation', topic });
    } else {
      setViewState({ view: 'quiz', topic });
    }
  }, []);
  
  const handleGoToProblemSolver = useCallback(() => {
    if (isAiReady) {
      setViewState({ view: 'problemSolver', topic: null });
    } else {
      setApiKeyModalOpen(true);
    }
  }, [isAiReady]);

  const handleBack = useCallback(() => {
    setViewState({ view: 'topicSelector', topic: null });
  }, []);

  const renderContent = () => {
    const { view, topic } = viewState;
    switch (view) {
      case 'explanation':
        return <ExplanationView topic={topic!} onBack={handleBack} />;
      case 'quiz':
        return <QuizView topic={topic!} questions={topic!.quizContent} onBack={handleBack} />;
      case 'problemSolver':
        return <ProblemSolverView onBack={handleBack} />;
      case 'topicSelector':
      default:
        return <TopicSelector onSelectTopic={handleSelectTopic} onGoToProblemSolver={handleGoToProblemSolver} isAiReady={isAiReady} />;
    }
  };

  return (
    <div className="min-h-screen font-sans">
      <ApiKeyModal isOpen={isApiKeyModalOpen} onSave={handleSaveApiKey} onClose={() => setApiKeyModalOpen(false)} />
      <Header onToggleTheme={toggleTheme} theme={theme} onManageApiKey={handleOpenApiKeyModal} />
      <main className="container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-slate-600 dark:text-slate-400 text-sm">
        <p>An Interactive Learning Tool for Electrical Machines</p>
      </footer>
    </div>
  );
};

export default App;
