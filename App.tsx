import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { InputForm } from './components/InputForm';
import { Dashboard } from './components/Dashboard';
import { AuthPage } from './components/AuthPage';
import { AssessmentForm } from './components/AssessmentForm';
import { auth } from './lib/auth';
import type { UserInput, AgentOutput } from './types';
import { generateCareerRoadmap } from './lib/agent';

function App() {
  const [view, setView] = useState<'login' | 'input' | 'assessment' | 'dashboard'>('login');
  const [result, setResult] = useState<AgentOutput | null>(null);
  const [userInput, setUserInput] = useState<UserInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check for existing session
    if (auth.isAuthenticated()) {
      setView('input'); // Or dashboard if we had persistent state
    }
  }, []);

  const handleLoginSuccess = () => {
    setView('input');
  };

  const handleInputSubmit = (data: UserInput) => {
    setUserInput(data);
    setView('assessment');
  };

  const handleAssessmentComplete = async (assessmentData: any) => {
    if (!userInput) return;

    setIsLoading(true);
    // Combine data handled here in real app
    console.log("Assessment Data", assessmentData);

    try {
      const output = await generateCareerRoadmap(userInput);
      setResult(output);
      setView('dashboard');
    } catch (error) {
      console.error("Failed to generate", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setView('login');
  };

  const handleLogout = () => {
    auth.logout();
    setView('login');
    setResult(null);
    setUserInput(null);
  };

  return (
    <Layout onLogout={view !== 'login' ? handleLogout : undefined}>
      {view === 'login' && (
        <AuthPage onLoginSuccess={handleLoginSuccess} />
      )}

      {view === 'input' && (
        <div className="py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <InputForm onSubmit={handleInputSubmit} isLoading={false} />
        </div>
      )}

      {view === 'assessment' && (
        <AssessmentForm onComplete={handleAssessmentComplete} />
      )}

      {view === 'dashboard' && result && (
        <Dashboard data={result} onReset={handleReset} />
      )}

      {/* Global Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-[#4285F4] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-xl font-medium text-neutral-600 animate-pulse">Analyzing your profile...</p>
        </div>
      )}
    </Layout>
  );
}

export default App;
