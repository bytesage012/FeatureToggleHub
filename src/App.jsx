import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Zap, Shield, Sparkles } from 'lucide-react';

const App = () => {
  const [features, setFeatures] = useState([
    { id: 1, name: 'Dark Mode', description: 'Enable dark theme across the app', enabled: true, category: 'UI' },
    { id: 2, name: 'Analytics', description: 'Track user behavior and metrics', enabled: true, category: 'Data' },
    { id: 3, name: 'Notifications', description: 'Push notifications for updates', enabled: false, category: 'Communication' },
    { id: 4, name: 'Beta Features', description: 'Access experimental features', enabled: false, category: 'Experimental' },
    { id: 5, name: 'Auto-Save', description: 'Automatically save changes', enabled: true, category: 'Productivity' },
    { id: 6, name: 'AI Assistant', description: 'AI-powered help and suggestions', enabled: false, category: 'AI' }
  ]);

  const toggleFeature = (id) => {
    setFeatures(features.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'AI': return Sparkles;
      case 'Data': return Shield;
      default: return Zap;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Feature Toggle Hub</h1>
              <p className="text-purple-400 text-sm">Manage feature flags and experiments</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Total Features', value: features.length, color: 'purple' },
            { label: 'Enabled', value: features.filter(f => f.enabled).length, color: 'green' },
            { label: 'Disabled', value: features.filter(f => !f.enabled).length, color: 'gray' }
          ].map((stat, i) => (
            <div key={i} className={`bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-${stat.color}-500/30`}>
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden">
          <div className="p-6 border-b border-gray-700/50">
            <h2 className="text-xl font-bold text-white">Feature Flags</h2>
          </div>
          <div className="divide-y divide-gray-700/30">
            {features.map(feature => {
              const Icon = getCategoryIcon(feature.category);
              return (
                <div key={feature.id} className="p-6 hover:bg-gray-700/20 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-xl ${feature.enabled ? 'bg-purple-500/20' : 'bg-gray-700/30'}`}>
                        <Icon className={`w-6 h-6 ${feature.enabled ? 'text-purple-400' : 'text-gray-500'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-white font-semibold">{feature.name}</h4>
                          <span className="px-2 py-1 bg-gray-700/50 text-gray-400 rounded text-xs">
                            {feature.category}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm">{feature.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleFeature(feature.id)}
                      className="ml-4"
                    >
                      {feature.enabled ? (
                        <ToggleRight className="w-12 h-12 text-purple-500" />
                      ) : (
                        <ToggleLeft className="w-12 h-12 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
