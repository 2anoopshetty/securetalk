import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import ChatInterface from './components/ChatInterface';
// FIX: Updated Firebase import to use centralized types from lib/firebase.ts for v8 compatibility.
import { onAuthChange, FirebaseUser, missingFirebaseConfigKeys } from './lib/firebase';


const App: React.FC = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Do not try to authenticate if config is missing
    if (missingFirebaseConfigKeys.length > 0) {
        setLoading(false);
        return;
    }

    const unsubscribe = onAuthChange((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  if (missingFirebaseConfigKeys.length > 0) {
    return (
        <div className="flex items-center justify-center h-screen bg-dark-bg text-red-400">
            <div className="text-center p-8 bg-dark-surface rounded-lg shadow-lg">
                <h1 className="text-2xl font-bold mb-4">Configuration Error</h1>
                <p className="text-text-light">The application is not configured correctly for deployment.</p>
                <p className="text-sm mt-4 text-text-dark">Please provide the following configuration values in index.html:</p>
                <pre className="mt-2 text-left bg-dark-primary p-4 rounded text-xs text-yellow-300">
                    {missingFirebaseConfigKeys.join('\n')}
                </pre>
            </div>
        </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-dark-bg text-text-light">
        Loading...
      </div>
    );
  }

  return (
    <div className="font-sans antialiased text-text-light">
      {user ? <ChatInterface user={user} /> : <Auth />}
    </div>
  );
};

export default App;