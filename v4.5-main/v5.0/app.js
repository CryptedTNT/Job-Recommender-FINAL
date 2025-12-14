/**
 * app.js - Cleaned & Safer Version
 * - Uses small optimizations (useCallback)
 * - Adds safety checks, comments and prepares for ML integration
 * - Maintains compatibility with Babel standalone / <script type="text/babel">
 */

const { useState, useCallback } = React;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo && errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry — an unexpected error occurred.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  // Views: 'form' | 'about' | 'disclaimer' | 'loading' | 'results'
  const [formKey, setFormKey] = useState(0); // To reset form
  const [currentView, setCurrentView] = useState('form');
  const [userData, setUserData] = useState(null);
  const [jobResults, setJobResults] = useState([]);
  const [mlError, setMlError] = useState(null);
  

  const handleFormSubmit = useCallback(async (formData) => {
    if (!formData || typeof formData !== 'object') {
      console.warn('Invalid formData supplied to handleFormSubmit', formData);
      return;
    }

    setUserData(formData);
    setCurrentView('loading');
    setMlError(null);

    try {
      // Call ML predictor and prefer its results; do not use rule-based fallback.
      // Request more than 3 predictions from the ML model (if possible)
      const results = typeof predictJobMatches === 'function'
        ? await predictJobMatches({ ...formData, topN: 5 }) // pass topN hint if supported
        : null;



      // Always show up to top 3 jobs, after filtering out former job if provided
      let filteredResults = results;
      if (formData.formerJob && typeof formData.formerJob === 'string' && formData.formerJob.trim().length > 0) {
        const former = formData.formerJob.trim().toLowerCase();
        filteredResults = results.filter(r =>
          r.title && String(r.title).toLowerCase() !== former
        );
      }
      // Always show up to top 3 after filtering (or not filtering)
      filteredResults = filteredResults.slice(0, 3).map((job, idx) => ({
        ...job,
        description: job.description ? job.description.replace(/rank \d+/i, `rank ${idx + 1}`) : `Predicted by ML model (rank ${idx + 1})`
      }));

      if (Array.isArray(filteredResults) && filteredResults.length > 0) {
        setJobResults(filteredResults);
      } else {
        setJobResults([]);
        setMlError('ML model did not return predictions (or all were excluded by former job). Please ensure the Flask API is running.');
      }

      setCurrentView('results');
    } catch (error) {
      console.error('handleFormSubmit error:', error);
      setJobResults([]);
      setMlError('An error occurred while calling the ML model.');
      setCurrentView('results');
    }
  }, []);

  // const handleTryAgain = useCallback(() => {
  //   setCurrentView('form');
  //   setUserData(null);
  //   setJobResults([]);
  // }, []);

    const handleTryAgain = () => {
    setFormKey(prev => prev + 1);
    setCurrentView('form');
    setUserData(null);
    setJobResults([]);
  };



  const handleShowAbout = useCallback(() => setCurrentView('about'), []);
  const handleShowDisclaimer = useCallback(() => setCurrentView('disclaimer'), []);
  const handleCloseInfo = useCallback(() => setCurrentView('form'), []);

  return (
    <div className="min-h-screen" data-name="app" data-file="app.js">
      <Header 
        onShowAbout={handleShowAbout}
        onShowDisclaimer={handleShowDisclaimer}
      />

      {currentView === 'form' && (
        <InputForm key={formKey} onSubmit={handleFormSubmit} />
      )}

      {currentView === 'about' && (
        <AboutSection onClose={handleCloseInfo} />
      )}

      {currentView === 'disclaimer' && (
        <DisclaimerSection onClose={handleCloseInfo} />
      )}

      {currentView === 'loading' && (
        <LoadingScreen />
      )}

      {currentView === 'results' && (
        <ResultsPage 
          results={jobResults} 
          userData={userData}
          onTryAgain={handleTryAgain} 
          mlError={mlError}
        />
      )}
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
} else {
  console.error("Root element (#root) not found — cannot mount React application.");
}
