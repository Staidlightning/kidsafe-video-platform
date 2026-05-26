import React, { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'upload' | 'parent'>('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-2xl flex items-center justify-center text-3xl">🛡️</div>
            <div>
              <h1 className="text-3xl font-bold text-purple-600">KidSafe TV</h1>
              <p className="text-sm text-gray-500">Safe & Fun Videos for Kids! 🌟</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {activeTab === 'home' && <HomeFeed />}
        {activeTab === 'upload' && <UploadSection />}
        {activeTab === 'parent' && <ParentDashboard />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t md:hidden">
        <div className="max-w-6xl mx-auto flex justify-around py-2">
          {['home', 'upload', 'parent'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab as any)} className={`flex-1 py-3 ${activeTab === tab ? 'text-purple-600' : 'text-gray-500'}`}>{tab}</button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function HomeFeed() {
  return (
    <div>
      <h2 className="text-4xl font-bold text-center mb-8 text-purple-700">🎉 Today's Adventures Await!</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1,2,3].map(i => (
          <div key={i} className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl">
            <div className="h-48 bg-gradient-to-br from-cyan-300 to-purple-300 flex items-center justify-center text-8xl">{['🦒','🚀','🌈'][i-1]}</div>
            <div className="p-5">
              <h3 className="font-bold">Fun Learning Video {i}</h3>
              <button className="mt-4 w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl">Watch</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UploadSection() {
  const [status, setStatus] = useState('idle');
  const handleUpload = () => {
    setStatus('scanning');
    setTimeout(() => setStatus(Math.random() > 0.25 ? 'approved' : 'rejected'), 1500);
  };
  return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl p-10">
      <h2 className="text-3xl font-bold text-center mb-6">Upload Safe Video</h2>
      <button onClick={handleUpload} className="w-full py-6 bg-purple-600 hover:bg-purple-700 text-white rounded-3xl text-xl">📤 Choose Video</button>
      {status === 'scanning' && <p className="text-center mt-6">🧠 AI Safety Check in progress...</p>}
      {status === 'approved' && <p className="text-green-600 text-center mt-6">✅ Approved for kids!</p>}
      {status === 'rejected' && <p className="text-red-600 text-center mt-6">❌ Not suitable (brainrot or unsafe)</p>}
    </div>
  );
}

function ParentDashboard() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-8">
        <h3 className="font-bold text-2xl mb-4">👨‍👩‍👧 Parental Controls</h3>
        <div className="space-y-6">
          <div>Daily limit: <input type="range" className="w-48" defaultValue={45} /> 45 min</div>
          <div>Block keywords: <input className="border rounded px-3 py-1" defaultValue="violence, ads" /></div>
          <button className="bg-red-500 text-white px-6 py-2 rounded-xl">Review All Uploads</button>
        </div>
      </div>
      <div className="bg-white rounded-3xl p-8">
        <h3 className="font-bold text-2xl mb-4">📈 Kid Activity</h3>
        <p>Great job! 3 educational videos watched today.</p>
      </div>
    </div>
  );
}