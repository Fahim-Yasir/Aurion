import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// --- COMPONENT: Sparkline Graph ---
const SparklineGraph = ({ data, color = "#35d7f3" }) => {
    if (!data || data.length === 0) return <div className="h-24 flex items-center justify-center text-xs text-gray-600 font-mono">NO SIGNAL</div>;

    const height = 80;
    const width = 200;
    const maxVal = 100; 
    
    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - (val / maxVal) * height; 
        return `${x},${y}`;
    }).join(" ");

    return (
        <div className="w-full h-24 relative overflow-hidden group">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible preserve-3d">
                <defs>
                    <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.4" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={`M 0,${height} ${points} L ${width},${height} Z`} fill="url(#gradient)" className="opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <polyline fill="none" stroke={color} strokeWidth="2" points={points} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-[0_0_8px_rgba(53,215,243,0.6)]" />
            </svg>
            <div className="absolute inset-0 border-t border-b border-white/5 flex flex-col justify-between pointer-events-none">
                <div className="border-b border-dashed border-white/5 h-1/4 w-full"></div>
                <div className="border-b border-dashed border-white/5 h-1/4 w-full"></div>
            </div>
        </div>
    );
};

// --- MAIN DASHBOARD ---
const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  
  const data = location.state?.conversationData;

  // Defaults
  const stats = data?.stats || { open_ended_questions: 0, closed_ended_questions: 0 };
  const audioStats = data?.audio_stats || { volume_series: [], stress_score: 2.5, max_volume: 0, min_volume: 0 };
  
  // Safe Summary Access
  const summaryText = data?.summary || "No summary available.";

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [data]);

  if (!data) return <div className="bg-black text-white h-screen flex items-center justify-center">No Session Data Found</div>;

  // Calculations
  const totalQuestions = (stats.open_ended_questions || 0) + (stats.closed_ended_questions || 0);
  const openPercentage = totalQuestions > 0 ? (stats.open_ended_questions / totalQuestions) * 100 : 0;
  
  // Biometric Logic
  const isHighStress = audioStats.stress_score > 6;
  const stressColor = isHighStress ? "text-red-400" : "text-green-400";
  const stressBg = isHighStress ? "bg-red-500" : "bg-green-500";

  return (
    <div className="min-h-screen w-full bg-black text-gray-200 font-sans selection:bg-[#e087ff] selection:text-white relative overflow-y-auto">
      <div className="fixed inset-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900/40 via-black to-black pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 pb-24 flex flex-col gap-6">
        
        {/* HEADER */}
        <div className="flex justify-between items-end border-b border-gray-800 pb-6 animate-fade-in-up">
          <div>
            <h1 className="text-5xl font-light tracking-[0.3em] text-gray-500">A U R I O N</h1>
            <p className="text-[#35d7f3] font-mono text-xs tracking-widest mt-2">MEDICAL INTELLIGENCE DASHBOARD</p>
          </div>
          <button onClick={() => navigate('/')} className="text-gray-500 hover:text-[#e087ff] transition text-sm font-mono uppercase tracking-wider">
             ← New Session
          </button>
        </div>

        {/* --- EXECUTIVE SUMMARY (Detailed) --- */}
        <div className="bg-gray-900/40 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg relative overflow-hidden animate-fade-in-up">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#e087ff] to-transparent opacity-80" />
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span className="text-[#e087ff]">///</span> Clinical Assessment Summary
            </h2>
            <p className="text-gray-300 leading-relaxed font-light text-sm md:text-base border-l-2 border-gray-700 pl-4">
                {summaryText}
            </p>
        </div>

        {/* --- ANALYTICS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-fade-in-up delay-100">
            
            {/* 1. QUESTION STRATEGY */}
            <div className="md:col-span-1 bg-gray-900/40 border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:border-white/20 transition-colors">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">CHW Strategy</h3>
                <div className="flex flex-col items-center gap-4 mt-4">
                    <div className="relative w-24 h-24 rounded-full flex items-center justify-center bg-gray-800 shadow-xl"
                         style={{ background: `conic-gradient(#35d7f3 ${openPercentage}%, #222 ${openPercentage}% 100%)` }}>
                         <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center">
                            <span className="text-xl font-bold text-white">{Math.round(openPercentage)}%</span>
                         </div>
                    </div>
                    <div className="w-full flex justify-between text-xs px-1 font-mono">
                         <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-[#35d7f3] rounded-full"></div>
                            <span className="text-[#35d7f3]">Open ({stats.open_ended_questions})</span>
                         </div>
                         <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 bg-[#222] border border-gray-600 rounded-full"></div>
                            <span className="text-gray-500">Closed ({stats.closed_ended_questions})</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* 2. VOLUME GRAPH */}
            <div className="md:col-span-2 bg-gray-900/40 border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:border-white/20 transition-colors">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Voice Energy / Amplitude</h3>
                    <div className="flex gap-2">
                        <span className="text-[10px] text-gray-600 bg-gray-800 px-2 py-0.5 rounded font-mono">Peak: {audioStats.max_volume || 0} dB</span>
                    </div>
                </div>
                <SparklineGraph data={audioStats.volume_series} />
            </div>

            {/* 3. BIOMETRIC STRESS */}
            <div className="bg-gray-900/40 border border-white/10 rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group hover:border-white/20 transition-colors">
                <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-20 transition-colors duration-500 ${stressBg}`} />
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Biometric Stress</h3>
                <div className="flex items-end gap-2 mt-4">
                    <span className={`text-5xl font-light tracking-tighter transition-colors duration-500 ${stressColor}`}>
                        {audioStats.stress_score || 0}
                    </span>
                    <span className="text-sm text-gray-500 mb-2 font-mono">/ 10</span>
                </div>
                <div className="mt-4 border-t border-white/5 pt-3">
                    <p className="text-xs text-gray-400 leading-tight">
                        {isHighStress 
                            ? "Elevated vocal tension detected." 
                            : "Vocal prosody within normal baseline."}
                    </p>
                </div>
            </div>
        </div>

        {/* --- DIALOGUE TRANSCRIPT --- */}
        <div className="bg-gray-900/30 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden flex flex-col h-[600px] shadow-2xl relative animate-fade-in-up delay-200">
            <div className="bg-black/40 border-b border-white/5 p-4 flex justify-between items-center shrink-0">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Dialogue Transcript</span>
                <span className="text-[10px] text-gray-600 uppercase tracking-wider">AI Diarization & Tagging Active</span>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar scroll-smooth">
                {data.conversation && data.conversation.length > 0 ? (
                    data.conversation.map((turn, index) => {
                        // Normalize speaker name for comparison (case-insensitive)
                        const speakerName = turn.speaker ? turn.speaker.toUpperCase() : "UNKNOWN";
                        const isCHW = speakerName.includes("CHW") || speakerName.includes("WORKER");
                        
                        const hasCues = turn.cues && turn.cues.length > 0;
                        const isLie = turn.is_hesitation; 
                        const isMaskedDistress = turn.is_masked_distress;

                        return (
                            <div key={index} className={`flex w-full ${isCHW ? 'justify-start' : 'justify-end'}`}>
                                <div className={`max-w-[85%] flex flex-col ${isCHW ? 'items-start' : 'items-end'}`}>
                                    
                                    {/* Labels */}
                                    <div className="flex gap-2 mb-1.5 items-center flex-wrap justify-end">
                                        <span className={`text-[10px] font-bold tracking-widest uppercase ${isCHW ? 'text-gray-500 pl-1' : 'text-[#35d7f3] pr-1'}`}>
                                            {isCHW ? "Community Health Worker" : "Patient"}
                                        </span>
                                        
                                        {/* Tags */}
                                        {hasCues && turn.cues.map((c, i) => (
                                            <span key={i} className="px-1.5 py-0.5 rounded-[2px] bg-[#e087ff]/10 border border-[#e087ff]/40 text-[#e087ff] text-[8px] uppercase tracking-wider font-bold">
                                                {c}
                                            </span>
                                        ))}
                                        {isLie && (
                                            <span className="px-1.5 py-0.5 rounded-[2px] bg-orange-500/10 border border-orange-500/40 text-orange-400 text-[8px] uppercase tracking-wider font-bold">
                                                Hesitation
                                            </span>
                                        )}
                                        {isMaskedDistress && (
                                             <span className="px-1.5 py-0.5 rounded-[2px] bg-purple-500/10 border border-purple-500/40 text-purple-300 text-[8px] uppercase tracking-wider font-bold animate-pulse flex items-center gap-1">
                                                <span>⚠</span> Masked Distress
                                            </span>
                                        )}
                                    </div>
                                    
                                    {/* Bubble */}
                                    <div className={`p-4 rounded-2xl text-sm leading-relaxed backdrop-blur-md border transition-all duration-300
                                        ${isCHW 
                                            ? 'bg-gray-800/60 border-gray-700 text-gray-300 rounded-tl-none' 
                                            : `rounded-tr-none ${
                                                isMaskedDistress 
                                                ? 'bg-purple-900/20 border-purple-500/50 shadow-[0_0_15px_#a855f730]' 
                                                : isLie
                                                    ? 'bg-orange-900/10 border-orange-500/40'
                                                    : hasCues 
                                                        ? 'bg-[#e087ff]/10 border-[#e087ff]/50 shadow-[0_0_10px_#e087ff20]'
                                                        : 'bg-[#35d7f3]/10 border-[#35d7f3]/30 text-cyan-100'
                                              }`
                                        }`}
                                    >
                                        {turn.text}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-600 font-mono text-sm">
                        Waiting for Conversation Data...
                    </div>
                )}
            </div>
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.02); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
};

export default Dashboard;