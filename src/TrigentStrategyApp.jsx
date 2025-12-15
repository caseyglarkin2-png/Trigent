import React, { useState, useEffect } from 'react';
import { Terminal, Shield, TrendingUp, Activity, Users, Database, Zap, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

const TrigentStrategyApp = () => {
  const [activeSection, setActiveSection] = useState('executive');
  const [bootSequence, setBootSequence] = useState(true);

  // Boot sequence effect
  useEffect(() => {
    const timer = setTimeout(() => setBootSequence(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full relative bg-black text-green-500 font-mono flex flex-col overflow-hidden shadow-2xl rounded-lg border border-green-900/50">
      
      {/* CSS Styles - Moved here to fix syntax highlighting errors */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
          
          .font-mono { 
            font-family: 'Space Mono', monospace; 
          }
          
          /* Custom Grid Background */
          .bg-grid-pattern {
            background-image: linear-gradient(rgba(18, 18, 18, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
                              linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
            background-size: 100% 2px, 3px 100%;
          }

          /* Noise Texture */
          .bg-noise {
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E");
          }

          /* Text Glow Effect */
          .text-shadow-glow {
            text-shadow: 0 0 10px rgba(34, 197, 94, 0.5);
          }

          /* Animations */
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          
          .animate-shimmer {
            animation: shimmer 2s infinite linear;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out forwards;
          }
        `}
      </style>

      {/* Boot Screen Overlay */}
      {bootSequence && <BootScreen />}

      {/* Navigation Bar */}
      <nav className="border-b border-green-800 bg-black/95 sticky top-0 z-40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Terminal className="h-6 w-6 animate-pulse text-green-500" />
              <span className="font-bold text-xl tracking-tighter text-white">TRIGENT_OS <span className="text-xs text-green-600">v2.0.26</span></span>
            </div>
            {/* Desktop Nav */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-2">
                <NavLink id="executive" active={activeSection} set={setActiveSection}>EXEC_SUMMARY</NavLink>
                <NavLink id="problem" active={activeSection} set={setActiveSection}>THE_GAP</NavLink>
                <NavLink id="strategy" active={activeSection} set={setActiveSection}>STRATEGY_MAP</NavLink>
                <NavLink id="calculator" active={activeSection} set={setActiveSection}>ROI_CALC</NavLink>
                <NavLink id="proposal" active={activeSection} set={setActiveSection}>PROPOSAL</NavLink>
              </div>
            </div>
            {/* Mobile Nav Placeholder */}
            <div className="md:hidden">
              <span className="text-xs text-green-800">[MENU]</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow min-h-[600px] relative">
        <div className="absolute inset-0 bg-grid-pattern z-0 pointer-events-none"></div>
        <div className="relative z-10">
          {activeSection === 'executive' && <ExecutiveSummary setActiveSection={setActiveSection} />}
          {activeSection === 'problem' && <ProblemLandscape />}
          {activeSection === 'strategy' && <StrategyMap />}
          {activeSection === 'calculator' && <ROICalculator />}
          {activeSection === 'proposal' && <ProposalTiers />}
        </div>
      </main>

      <Footer />
    </div>
  );
};

/* --- Sub-Components --- */

const NavLink = ({ id, children, active, set }) => (
  <button
    onClick={() => set(id)}
    className={`px-3 py-2 rounded-md text-xs lg:text-sm font-bold transition-all duration-200 border ${
      active === id
        ? 'bg-green-900/40 text-green-400 border-green-500/50 shadow-lg'
        : 'border-transparent text-green-700 hover:text-green-400 hover:border-green-800 hover:bg-green-900/10'
    }`}
  >
    {children}
  </button>
);

const BootScreen = () => {
  const [lines, setLines] = useState([]);
  
  useEffect(() => {
    const bootText = [
      "INITIALIZING TRIGENT KERNEL...",
      "LOADING NORTH_AMERICAN_STRATEGY.MODULE...",
      "DETECTING LEGACY INFRASTRUCTURE...",
      "ANALYZING MARKET_GAP [61% FOUND]...",
      "ESTABLISHING SECURE CONNECTION...",
      "ACCESS GRANTED."
    ];
    
    let delay = 0;
    bootText.forEach((text, index) => {
      delay += Math.random() * 400 + 100;
      setTimeout(() => {
        setLines(prev => [...prev, text]);
      }, delay);
    });
  }, []);

  return (
    <div className="absolute inset-0 z-50 bg-black text-green-600 font-mono p-10 flex flex-col justify-end pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-20"></div>
      {lines.map((line, i) => (
        <div key={i} className="mb-2 text-sm md:text-base relative z-10">
          <span className="opacity-50 mr-4">{`[${(Math.random() * 1000).toFixed(4)}]`}</span>
          {line}
        </div>
      ))}
      <div className="animate-pulse relative z-10">_</div>
    </div>
  );
};

const ExecutiveSummary = ({ setActiveSection }) => (
  <div className="max-w-5xl mx-auto px-4 py-12 md:py-20 animate-fadeIn">
    <div className="border border-green-800 bg-green-900/10 p-6 md:p-10 rounded-lg relative overflow-hidden backdrop-blur-sm">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-900 via-green-500 to-green-900 opacity-50"></div>
      
      <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
        <div className="flex-1">
          <div className="inline-block px-2 py-1 bg-green-900/30 text-[10px] md:text-xs mb-4 border border-green-700 text-green-300 font-bold tracking-widest">CONFIDENTIAL // STRATEGIC BLUEPRINT</div>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight leading-tight">
            THE NORTH AMERICAN <br/>
            <span className="text-green-500 text-shadow-glow">BROWNFIELD IMPERATIVE</span>
          </h1>
          <p className="text-base md:text-lg text-green-400/80 mb-8 leading-relaxed">
            We are pivoting from "Futuristic Visions" to "Paramedic Services." 
            The opportunity isn't building new cities; it's fixing the 61% of the market suffocating under 
            <span className="text-green-300 font-bold mx-1 border-b border-green-500/50">Workflow Debt</span>.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setActiveSection('strategy')}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-black font-bold px-6 py-3 rounded transition-all shadow-lg"
            >
              INITIATE PROTOCOL <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => setActiveSection('problem')}
              className="flex items-center gap-2 border border-green-600 hover:bg-green-900/30 text-green-500 px-6 py-3 rounded transition-all"
            >
              VIEW INTEL <Activity size={18} />
            </button>
          </div>
        </div>
        
        <div className="w-full md:w-1/3 grid grid-cols-1 gap-3">
          <MetricCard label="MARKET TARGET" value="$250M - $1B" sub="Mid-Market Logistics" icon={<Users className="w-4 h-4" />} />
          <MetricCard label="MODERNIZATION GAP" value="61%" sub="Rely on Legacy Systems" icon={<AlertTriangle className="w-4 h-4" />} />
          <MetricCard label="EXECUTION TIMELINE" value="90 DAYS" sub="Crawl / Walk / Run" icon={<TrendingUp className="w-4 h-4" />} />
        </div>
      </div>
    </div>
  </div>
);

const MetricCard = ({ label, value, sub, icon }) => (
  <div className="bg-black/60 border border-green-800 p-4 rounded hover:border-green-500 transition-all hover:bg-green-900/10 group cursor-default">
    <div className="flex justify-between items-start mb-2">
      <span className="text-[10px] text-green-700 font-bold tracking-widest">{label}</span>
      <span className="text-green-800 group-hover:text-green-500 transition-colors">{icon}</span>
    </div>
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-green-600/70 group-hover:text-green-500/70 transition-colors">{sub}</div>
  </div>
);

const ProblemLandscape = () => (
  <div className="max-w-6xl mx-auto px-4 py-12 animate-fadeIn">
    <SectionHeader title="THE_BATTLEFIELD" subtitle="ANALYZING THE TECHNICAL DEBT ARBITRAGE" />

    <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-8">
      {/* Left: The Reality */}
      <div className="border border-green-800/50 bg-black/80 p-6 relative rounded-sm">
        <div className="absolute -top-3 -left-1 bg-black border border-green-800 px-2 text-[10px] font-bold text-red-500 tracking-wider">CURRENT_STATE: CRITICAL</div>
        
        <div className="space-y-6 mt-2">
          <div className="bg-zinc-900 p-4 rounded border border-zinc-800 font-mono text-sm text-zinc-400">
            <div className="flex items-center gap-2 mb-2 border-b border-zinc-700 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50 animate-pulse"></div>
              <span className="text-xs">AS/400 TERMINAL - SESSION 1</span>
            </div>
            <div className="text-green-800 opacity-60 text-xs md:text-sm">
              {`> LOAD SHIPMENT_DATA`}
              <br/>
              {`> ERROR: RECORD LOCKED BY USER 'DEBBIE'`}
              <br/>
              {`> RETRYING...`}
              <br/>
              {`> CONNECTION TIMEOUT`}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="h-12 w-0.5 bg-red-900/50"></div>
          </div>

          <div className="bg-zinc-900 p-4 rounded border border-zinc-800 font-mono text-sm text-zinc-400">
            <div className="flex items-center gap-2 mb-2 border-b border-zinc-700 pb-2">
              <div className="w-3 h-3 rounded-full bg-green-700/50"></div>
              <span className="text-xs">EXCEL: "Final_v3_UPDATED.xlsx"</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-[10px] opacity-60">
              <div className="border border-zinc-700 p-1 text-red-400">#REF!</div>
              <div className="border border-zinc-700 p-1">12:00</div>
              <div className="border border-zinc-700 p-1 text-yellow-600">LATE</div>
              <div className="border border-zinc-700 p-1">MANUAL</div>
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-bold text-red-400 mb-2">The "Spreadsheet Spiral"</h3>
          <p className="text-sm text-green-700/80 leading-relaxed">
            59.8% of supply chains rely on static spreadsheets. Data latency means missed loads. 
            Manual entry takes 3-5 mins per transaction.
          </p>
        </div>
      </div>

      {/* Right: The Solution */}
      <div className="border border-green-500/30 bg-green-900/5 p-6 relative rounded-sm">
         <div className="absolute -top-3 -right-1 bg-black border border-green-500 px-2 text-[10px] font-bold text-green-400 tracking-wider">TARGET_STATE: VELOCITY</div>
         
         <div className="h-full flex flex-col justify-between mt-2">
            <div className="space-y-4">
               <h3 className="text-xl md:text-2xl font-bold text-white">The "Paramedic" Approach</h3>
               <p className="text-green-300/80 text-sm leading-relaxed">
                 We don't sell futuristic visions to companies that are bleeding. We sell 
                 <span className="font-bold text-white bg-green-900/50 px-1 mx-1">immediate relief</span>.
               </p>
               <ul className="space-y-3 mt-4">
                 <li className="flex items-start gap-3">
                   <CheckCircle className="text-green-500 mt-1 shrink-0" size={16} />
                   <span className="text-sm text-green-100/70">"API Wrappers" for AS/400</span>
                 </li>
                 <li className="flex items-start gap-3">
                   <CheckCircle className="text-green-500 mt-1 shrink-0" size={16} />
                   <span className="text-sm text-green-100/70">Automated ingestion of "dirty" data</span>
                 </li>
                 <li className="flex items-start gap-3">
                   <CheckCircle className="text-green-500 mt-1 shrink-0" size={16} />
                   <span className="text-sm text-green-100/70">Eliminate the "Swivel Chair Tax"</span>
                 </li>
               </ul>
            </div>

            <div className="mt-8 p-4 bg-black border border-green-500/50 rounded flex items-center justify-between">
               <div className="text-[10px]">
                 <div className="text-green-600 mb-1">INPUT</div>
                 <div className="text-white font-bold">CHAOS</div>
               </div>
               <div className="flex-1 px-4 flex justify-center">
                 <div className="h-1 w-full bg-green-900 relative overflow-hidden rounded">
                    <div className="absolute top-0 left-0 h-full w-1/3 bg-green-500 animate-shimmer"></div>
                 </div>
               </div>
               <div className="text-[10px] text-right">
                 <div className="text-green-600 mb-1">OUTPUT</div>
                 <div className="text-white font-bold">ORDER</div>
               </div>
            </div>
         </div>
      </div>
    </div>
  </div>
);

const StrategyMap = () => {
  const [phase, setPhase] = useState(1);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fadeIn">
       <SectionHeader title="EXECUTION_ROADMAP" subtitle="CRAWL. WALK. RUN." />

       <div className="mt-8 flex flex-col lg:flex-row gap-8">
         <div className="lg:w-1/4 space-y-2">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                onClick={() => setPhase(p)}
                className={`w-full text-left p-4 border rounded transition-all ${
                  phase === p 
                    ? 'bg-green-900/40 border-green-400 text-white shadow-lg' 
                    : 'bg-transparent border-green-900 text-green-800 hover:border-green-600 hover:text-green-500'
                }`}
              >
                <div className="text-[10px] font-bold mb-1 opacity-70 tracking-widest">PHASE 0{p}</div>
                <div className="font-bold text-base md:text-lg">
                  {p === 1 ? 'THE "WAR ROOM"' : p === 2 ? 'ENGINEERING TRUTH' : 'INTEGRATED DOMINANCE'}
                </div>
              </button>
            ))}
         </div>

         <div className="lg:w-3/4 border border-green-800 bg-black/50 p-6 md:p-8 min-h-[400px] relative rounded-r-lg">
            {phase === 1 && (
              <div className="animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-2">
                   <h3 className="text-2xl md:text-3xl font-bold text-white">CRAWL: The "War Room"</h3>
                   <span className="bg-red-900/30 text-red-400 px-3 py-1 text-[10px] font-bold border border-red-900 rounded tracking-wider uppercase">PHYSICAL ACTIVATION</span>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-base md:text-lg text-green-300 mb-4">
                    Target: Manifest 2026. Venue: Smith & Wollensky (Private Room).
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-zinc-900/50 p-4 border-l-2 border-green-500">
                      <h4 className="font-bold text-white mb-2 text-sm">The Hook: "The 12:30 Anomaly"</h4>
                      <p className="text-xs md:text-sm text-gray-400">
                        A crisis simulation where executives must handle a sudden supply chain blackout using their current systems.
                      </p>
                    </div>
                    <div className="bg-zinc-900/50 p-4 border-l-2 border-green-500">
                      <h4 className="font-bold text-white mb-2 text-sm">The Moderator: Casey Larkin</h4>
                      <p className="text-xs md:text-sm text-gray-400">
                        Industry insider. Drives "radical candor" under the Chatham House Rule.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {phase === 2 && (
              <div className="animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-2">
                   <h3 className="text-2xl md:text-3xl font-bold text-white">WALK: Digital Re-Engineering</h3>
                   <span className="bg-blue-900/30 text-blue-400 px-3 py-1 text-[10px] font-bold border border-blue-900 rounded tracking-wider uppercase">DIGITAL INFRASTRUCTURE</span>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-base md:text-lg text-green-300 mb-4">
                    Validating the narrative with a "Retro-Futurist" web presence.
                  </p>
                  
                  <div className="my-6 p-6 border border-green-500/30 bg-black rounded-lg relative overflow-hidden">
                     <div className="text-center mb-4 text-[10px] tracking-widest text-green-600 font-bold">VISUALIZER CONCEPT PREVIEW</div>
                     <div className="flex items-center justify-center gap-4 text-sm font-mono relative z-10">
                        <div className="w-1/3 bg-green-900/20 p-2 text-green-800 h-20 overflow-hidden text-xs">
                           0101010010<br/>EDI_856_FAIL
                        </div>
                        <ArrowRight className="text-white animate-pulse" />
                        <div className="w-1/3 bg-green-500/20 p-2 text-white h-20 flex items-center justify-center border border-green-500 text-xs text-center">
                           JSON OBJECT<br/>STATUS: OK
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {phase === 3 && (
              <div className="animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-2">
                   <h3 className="text-2xl md:text-3xl font-bold text-white">RUN: Integrated Dominance</h3>
                   <span className="bg-purple-900/30 text-purple-400 px-3 py-1 text-[10px] font-bold border border-purple-900 rounded tracking-wider uppercase">FULL SCALE</span>
                </div>
                <div className="prose prose-invert max-w-none">
                  <p className="text-base md:text-lg text-green-300 mb-4">
                    The "Flywheel Effect": Using War Room data to fuel ABM campaigns.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 border border-green-900 bg-green-900/10 rounded">
                      <Database className="text-green-500" size={24} />
                      <div>
                        <h4 className="font-bold text-white text-sm">Account-Based Marketing (ABM)</h4>
                        <p className="text-xs md:text-sm text-gray-400">Retargeting dinner attendees and lookalikes.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
         </div>
       </div>
    </div>
  );
};

const ROICalculator = () => {
  const [entries, setEntries] = useState(500);
  const [timePerEntry, setTimePerEntry] = useState(5);
  const [wage, setWage] = useState(25);
  const [errorRate, setErrorRate] = useState(3);
  const [errorCost, setErrorCost] = useState(150);

  const calculateCost = () => {
    const laborCostMonthly = (entries * timePerEntry / 60) * wage;
    const errorCount = entries * (errorRate / 100);
    const errorCostMonthly = errorCount * errorCost;
    return (laborCostMonthly + errorCostMonthly) * 12;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fadeIn">
      <SectionHeader title="WORKFLOW_DEBT_CALCULATOR" subtitle="CALCULATE THE COST OF THE 'SWIVEL CHAIR' TAX" />
      
      <div className="mt-8 grid md:grid-cols-2 gap-8 bg-zinc-900/50 p-6 md:p-8 rounded-xl border border-green-800">
        <div className="space-y-6">
          <InputGroup label="Monthly Manual Entries" value={entries} set={setEntries} min={100} max={10000} step={100} />
          <InputGroup label="Mins per Entry (Avg)" value={timePerEntry} set={setTimePerEntry} min={1} max={30} />
          <InputGroup label="Hourly Wage ($)" value={wage} set={setWage} min={15} max={100} />
          <div className="pt-4 border-t border-zinc-700 space-y-6">
            <InputGroup label="Error Rate (%)" value={errorRate} set={setErrorRate} min={0} max={10} step={0.5} />
            <InputGroup label="Cost per Error ($)" value={errorCost} set={setErrorCost} min={50} max={500} step={10} />
          </div>
        </div>

        <div className="flex flex-col justify-center items-center bg-black border border-green-500/30 rounded-lg p-6 text-center relative overflow-hidden shadow-inner">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500 animate-pulse"></div>
          <h3 className="text-green-600 text-[10px] font-bold tracking-widest mb-2 uppercase">Annual Waste Detected</h3>
          <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono tracking-tight">
            ${calculateCost().toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
          <p className="text-[10px] md:text-xs text-gray-500 mb-6 max-w-[80%]">Combined labor inefficiency + error remediation costs</p>
          
          <button className="bg-green-600 hover:bg-green-500 text-black font-bold py-3 px-8 rounded w-full transition-all flex items-center justify-center gap-2 text-sm shadow-lg">
            ELIMINATE THIS DEBT <Zap size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const InputGroup = ({ label, value, set, min, max, step = 1 }) => (
  <div className="flex flex-col">
    <div className="flex justify-between text-xs text-green-600 mb-2 font-bold tracking-wide">
      <label>{label}</label>
      <span className="font-mono text-white">{value}</span>
    </div>
    <input 
      type="range" 
      min={min} 
      max={max} 
      step={step}
      value={value} 
      onChange={(e) => set(Number(e.target.value))}
      className="w-full h-2 bg-green-900/30 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400"
    />
  </div>
);

const ProposalTiers = () => (
  <div className="max-w-7xl mx-auto px-4 py-12 animate-fadeIn">
    <SectionHeader title="PROPOSAL_TIERS" subtitle="SELECT ENGAGEMENT LEVEL" />
    
    <div className="grid md:grid-cols-3 gap-6 mt-10">
      <TierCard 
        title="TIER 1: CRAWL"
        price="$15k - $20k"
        subtitle="The War Room Pilot"
        items={[
          "Smith & Wollensky Private Event",
          "'12:30 Anomaly' Simulation",
          "Target List Curation",
          "Casey Larkin Moderation"
        ]}
      />
      <TierCard 
        title="TIER 2: WALK"
        price="$35k - $50k"
        subtitle="Brand & Creative"
        items={[
          "Engineering Truth Identity",
          "WebGL Translation Layer",
          "Custom ROI Calculator",
          "PR 'Launch' Package"
        ]}
      />
      <TierCard 
        title="TIER 3: RUN"
        price="$60k - $75k"
        subtitle="Total Dominance"
        highlight={true}
        items={[
          "EVERYTHING in Tier 1 & 2",
          "3-Month ABM Campaign",
          "Sales Coaching",
          "Content Flywheel Strategy"
        ]}
      />
    </div>
  </div>
);

const TierCard = ({ title, price, subtitle, items, highlight }) => (
  <div className={`relative p-6 rounded-lg transition-all duration-300 flex flex-col h-full group ${
    highlight 
      ? 'bg-green-900/20 border-2 border-green-500 shadow-lg transform md:-translate-y-4' 
      : 'bg-black border border-green-900 hover:border-green-600 hover:bg-green-900/5'
  }`}>
    {highlight && (
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-black text-[10px] font-bold px-3 py-1 rounded shadow-lg uppercase tracking-wider">
        Recommended Strategy
      </div>
    )}
    <div className="mb-4 pb-4 border-b border-green-900/50">
      <h3 className="text-lg font-bold text-green-400 group-hover:text-green-300 transition-colors">{title}</h3>
      <div className="text-2xl md:text-3xl font-bold text-white mt-2">{price}</div>
      <div className="text-xs md:text-sm text-gray-500 mt-1">{subtitle}</div>
    </div>
    <ul className="space-y-3 flex-grow">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-gray-300">
          <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={14} />
          {item}
        </li>
      ))}
    </ul>
    <button className={`mt-8 w-full py-3 rounded font-bold text-xs md:text-sm transition-all ${
      highlight 
        ? 'bg-green-500 text-black hover:bg-green-400 shadow-lg' 
        : 'border border-green-700 text-green-500 hover:bg-green-900/30'
    }`}>
      SELECT PROTOCOL
    </button>
  </div>
);

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-8">
    <div className="flex items-center gap-2 mb-2">
      <div className="h-1.5 w-1.5 bg-green-500 animate-pulse"></div>
      <h2 className="text-[10px] font-bold text-green-600 tracking-[0.2em] uppercase">{title}</h2>
    </div>
    <div className="text-2xl md:text-3xl font-bold text-white">{subtitle}</div>
  </div>
);

const Footer = () => (
  <footer className="border-t border-green-900 bg-black py-8 mt-12 text-center text-[10px] text-green-800 tracking-wider">
    <div className="flex justify-center items-center gap-4 mb-4">
      <Terminal size={14} />
      <span>TRIGENT SYSTEMS // CONFIDENTIAL</span>
    </div>
    <p>© 2026 TRIGENT. ALL SYSTEMS OPERATIONAL.</p>
  </footer>
);

export default TrigentStrategyApp;