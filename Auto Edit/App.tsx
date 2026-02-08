import React, { useState } from 'react';
import { AppView, EditStyle, VideoFile } from './types';
import { Navbar } from './components/Navbar';
import { Landing } from './views/Landing';
import { Upload } from './views/Upload';
import { StyleSelection } from './views/StyleSelection';
import { Processing } from './views/Processing';
import { Result } from './views/Result';
import { Dashboard } from './views/Dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [file, setFile] = useState<VideoFile | null>(null);
  const [style, setStyle] = useState<EditStyle>(EditStyle.SIMPLE);

  const handleUploadNext = (uploadedFile: VideoFile) => {
    setFile(uploadedFile);
    setCurrentView(AppView.STYLE_SELECTION);
  };

  const handleStyleNext = (selectedStyle: EditStyle) => {
    setStyle(selectedStyle);
    setCurrentView(AppView.PROCESSING);
  };

  const handleProcessingComplete = () => {
    setCurrentView(AppView.RESULT);
  };

  const handleReset = () => {
    setFile(null);
    setCurrentView(AppView.UPLOAD);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.LANDING:
        return <Landing onNavigate={setCurrentView} />;
      case AppView.UPLOAD:
        return <Upload onNext={handleUploadNext} />;
      case AppView.STYLE_SELECTION:
        return (
          <StyleSelection 
            onNext={handleStyleNext} 
            onBack={() => setCurrentView(AppView.UPLOAD)} 
          />
        );
      case AppView.PROCESSING:
        return <Processing onComplete={handleProcessingComplete} />;
      case AppView.RESULT:
        return (
          <Result 
            originalFile={file} 
            style={style} 
            onReset={handleReset} 
          />
        );
      case AppView.DASHBOARD:
        return <Dashboard onNavigate={setCurrentView} />;
      default:
        return <Landing onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand-500/20 selection:text-brand-900">
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      <main className="pt-16">
        {renderView()}
      </main>
      
      {/* Minimal Footer */}
      {currentView === AppView.LANDING && (
        <footer className="border-t border-slate-100 py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 text-center">
             <p className="text-slate-400 text-sm">© 2024 AutoEdit. All rights reserved.</p>
             <div className="flex justify-center gap-6 mt-4 text-sm text-slate-500">
                <a href="#" className="hover:text-brand-600">Privacy</a>
                <a href="#" className="hover:text-brand-600">Terms</a>
                <a href="#" className="hover:text-brand-600">Twitter</a>
             </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;