"use client";
import { useState } from 'react';

export default function AIToolsPage() {
  const [activeTab, setActiveTab] = useState('roadmap');
  const [skillInput, setSkillInput] = useState('');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [aiOutput, setAiOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAIRequest = async (e) => {
    e.preventDefault();
    if (!skillInput) return alert("Please enter a skill name!");
    
    setLoading(true);
    setAiOutput('');
    
    const endpoint = activeTab === 'roadmap' ? '/api/ai/roadmap' : '/api/ai/interview';
    const bodyData = activeTab === 'roadmap' 
      ? { skillName: skillInput } 
      : { skillName: skillInput, difficulty };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData)
      });
      const data = await res.json();
      setAiOutput(data.result || 'No response from AI.');
    } catch (err) {
      alert("AI Service error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-white my-10">
      <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
        Synapse AI Exchange Hub
      </h2>
      <p className="text-center text-gray-400 text-sm mb-8">Accelerate your skill-sharing experience using Gemini AI integrations.</p>

      {/* Tab Selectors */}
      <div className="flex justify-center space-x-4 mb-8">
        <button 
          onClick={() => { setActiveTab('roadmap'); setAiOutput(''); }}
          className={`px-5 py-2 rounded-full font-medium transition-colors ${activeTab === 'roadmap' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
        >
          🗺️ AI Roadmap Generator
        </button>
        <button 
          onClick={() => { setActiveTab('interview'); setAiOutput(''); }}
          className={`px-5 py-2 rounded-full font-medium transition-colors ${activeTab === 'interview' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
        >
          📝 AI Interview Prep Builder
        </button>
      </div>

      {/* AI Tool Controller Input Form */}
      <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl shadow-lg mb-8">
        <form onSubmit={handleAIRequest} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              {activeTab === 'roadmap' ? 'Enter the skill you want to master:' : 'Enter the skill you want to test someone on:'}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text"
                placeholder="e.g., Tailwind CSS, TypeScript, Public Speaking"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                className="flex-1 bg-gray-800 border border-gray-700 p-3 rounded text-white focus:outline-none focus:border-cyan-500"
              />
              
              {activeTab === 'interview' && (
                <select 
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="bg-gray-800 border border-gray-700 p-3 rounded text-white"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              )}

              <button 
                type="submit" disabled={loading}
                className={`px-6 py-3 rounded font-bold transition-all ${activeTab === 'roadmap' ? 'bg-cyan-600 hover:bg-cyan-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
              >
                {loading ? 'Generating...' : 'Generate with AI'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* AI Output Display Panel */}
      {aiOutput && (
        <div className="bg-gray-950 border border-gray-800 p-6 rounded-xl animate-fadeIn">
          <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
            <span>✨</span> AI Response:
          </h3>
          <div className="text-gray-300 whitespace-pre-line leading-relaxed text-sm bg-gray-900/50 p-4 rounded border border-gray-800/60">
            {aiOutput}
          </div>
        </div>
      )}
    </div>
  );
}