import React, { useState } from "react";
import { Briefcase, Play, RefreshCw, Users, Cpu, Activity } from "lucide-react";

export default function ProjectsSection({ projects }) {
  // Use first project or a fallback if array is empty
  const [selectedProject, setSelectedProject] = useState(projects[0] || {
    id: "fallback",
    title: "Loading...",
    subtitle: "Loading...",
    description: "Loading...",
    details: "Loading...",
    tags: [],
    metrics: []
  });
  
  // Update selected project if projects prop changes and we're on the fallback
  React.useEffect(() => {
    if (projects.length > 0 && selectedProject.id === "fallback") {
      setSelectedProject(projects[0]);
    }
  }, [projects, selectedProject.id]);

  // Interactive Simulator States
  const [epochs, setEpochs] = useState(30);
  const [learningRate, setLearningRate] = useState(0.05);
  const [layerCount, setLayerCount] = useState(3);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [lossData, setLossData] = useState([]);

  // Calculate coordinates for loss curve SVG rendering
  const runSimulation = () => {
    setIsSimulating(true);
    setSimStep(0);
    const data = [];
    
    let currentLoss = 1.25;
    let currentAcc = 35.0;
    
    const factor = learningRate * (layerCount * 0.4);

    for (let e = 1; e <= epochs; e++) {
      const drop = Math.max(0.01, (currentLoss * (1 - factor)) + (Math.sin(e) * 0.02 * (1 / e)));
      currentLoss = drop;
      currentAcc = Math.min(99.4, currentAcc + (factor * 15 * (1.1 - currentLoss)) + (Math.random() * 0.5));
      data.push({
        epoch: e,
        loss: parseFloat(currentLoss.toFixed(4)),
        accuracy: parseFloat(currentAcc.toFixed(2))
      });
    }

    setLossData(data);

    let currentEpoch = 0;
    const interval = setInterval(() => {
      if (currentEpoch < epochs) {
        setSimStep(currentEpoch + 1);
        currentEpoch++;
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 100);
  };

  const getLossSvgPath = () => {
    if (lossData.length === 0) return "";
    const width = 450;
    const height = 140;
    const padding = 15;
    
    const maxVal = 1.3;
    const points = lossData.slice(0, simStep).map((d, index) => {
      const x = padding + (index / (epochs - 1)) * (width - padding * 2);
      const y = height - padding - (d.loss / maxVal) * (height - padding * 2);
      return `${x},${y}`;
    });
    
    return `M ${points.join(" L ")}`;
  };

  const getAccSvgPath = () => {
    if (lossData.length === 0) return "";
    const width = 450;
    const height = 140;
    const padding = 15;
    
    const maxVal = 100;
    const minVal = 30;
    const points = lossData.slice(0, simStep).map((d, index) => {
      const x = padding + (index / (epochs - 1)) * (width - padding * 2);
      const relativeVal = (d.accuracy - minVal) / (maxVal - minVal);
      const y = height - padding - relativeVal * (height - padding * 2);
      return `${x},${y}`;
    });
    
    return `M ${points.join(" L ")}`;
  };

  return (
    <div className="projects" id="projects-section-container">
      {/* section Header */}
      <div className="projects__header">
        <h2 className="projects__title">
          <Briefcase style={{ width: '2rem', height: '2rem', color: 'var(--blue-500)' }} />
          <span>Interactive Project Portfolio</span>
        </h2>
        <p className="projects__subtitle">
          Showcasing high-fidelity full-stack web architectures coupled with raw mathematics engines.
        </p>
      </div>

      {/* Main Grid: Projects cards on left, detail panel + live simulation on right */}
      <div className="projects__grid">
        {/* Left Column: Stacked Bento cards */}
        <div className="projects__list" id="project-list-stack">
          {projects.map((proj) => {
            const isSelected = selectedProject.projectId === proj.projectId;
            return (
              <div
                key={proj.projectId}
                onClick={() => setSelectedProject(proj)}
                className={`project-card ${isSelected ? "project-card--active" : ""}`}
                id={`project-clickable-${proj.projectId}`}
              >
                <div className="project-card__top">
                  <div className="project-card__emoji">
                    {proj.classEmoji}
                  </div>
                  <div className="project-card__info">
                    <div className="project-card__title-row">
                      <h3 className="project-card__title">
                        {proj.title}
                      </h3>
                      <span className="project-card__tag-mini">{proj.tags?.[0]}</span>
                    </div>
                    <p className="project-card__subtitle">{proj.subtitle}</p>
                    <p className="project-card__desc">{proj.description}</p>
                  </div>
                </div>
                
                {/* Tech Tags */}
                <div className="project-card__tags">
                  {proj.tags?.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="tag">
                      {tag}
                    </span>
                  ))}
                  {proj.tags?.length > 3 && (
                    <span className="tag">
                      +{proj.tags.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Deep-dive view panel with code analytics */}
        <div className="project-detail" id="project-deep-dive-panel">
          {/* Header detail */}
          <div className="project-detail__header">
            <div>
              <span className="project-detail__label">{selectedProject.subtitle}</span>
              <h3 className="project-detail__title">{selectedProject.title}</h3>
            </div>
            <div className="project-detail__emoji">{selectedProject.classEmoji}</div>
          </div>

          <div className="project-detail__body">
            {/* Description Details */}
            <div className="project-detail__section">
              <h4 className="project-detail__section-title">Project Objective & Execution</h4>
              <p className="project-detail__text">{selectedProject.details}</p>
              <p className="project-detail__quote">
                {selectedProject.description}
              </p>
            </div>

            {/* Validation Metrics Grid */}
            <div className="project-detail__section">
              <h4 className="project-detail__section-title">Dynamic Performance Statistics</h4>
              <div className="metrics-grid">
                {selectedProject.metrics?.map((m, idx) => (
                  <div key={idx} className="metric-card">
                    <div className="metric-card__label">{m.label}</div>
                    <div className="metric-card__value">{m.value}</div>
                    <div className="metric-card__desc">{m.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sub-Widget: AI Model Simulator Playground */}
            {selectedProject.projectId === "aiml-platform" && (
              <div className="sub-widget" id="interactive-model-playground">
                <div className="sub-widget__header">
                  <div className="sub-widget__title">
                    <Activity className="animate-pulse" style={{ width: '1.125rem', height: '1.125rem', color: 'var(--blue-400)' }} />
                    <span>Loss Convergence Playground</span>
                  </div>
                  <span className="sub-widget__badge sub-widget__badge--indigo">Interactive logic</span>
                </div>

                <div className="slider-controls">
                  <div className="slider-group">
                    <label className="slider-label">
                      <span>Epochs:</span>
                      <span className="slider-value">{epochs}</span>
                    </label>
                    <input
                      type="range"
                      min={10}
                      max={60}
                      step={5}
                      value={epochs}
                      onChange={(e) => setEpochs(parseInt(e.target.value))}
                    />
                  </div>

                  <div className="slider-group">
                    <label className="slider-label">
                      <span>Learning Rate:</span>
                      <span className="slider-value">{learningRate}</span>
                    </label>
                    <input
                      type="range"
                      min={0.01}
                      max={0.2}
                      step={0.01}
                      value={learningRate}
                      onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                    />
                  </div>

                  <div className="slider-group">
                    <label className="slider-label">
                      <span>Hidden Layers:</span>
                      <span className="slider-value">{layerCount} L</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={layerCount}
                      onChange={(e) => setLayerCount(parseInt(e.target.value))}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={runSimulation}
                    disabled={isSimulating}
                    className="sim-btn"
                  >
                    {isSimulating ? <RefreshCw className="animate-spin" style={{ width: '1rem', height: '1rem' }} /> : <Play style={{ width: '1rem', height: '1rem' }} />}
                    <span>{isSimulating ? "Training Matrix..." : "Execute Backprop Simulation"}</span>
                  </button>
                </div>

                {lossData.length > 0 && (
                  <div className="chart-container">
                    {/* SVG Loss Curve Canvas */}
                    <div className="chart-box">
                      <div className="chart-box__header">
                        <span>LOSS CURVE (MINIMIZE)</span>
                        <span className="chart-box__value--red">Cur: {lossData[simStep - 1]?.loss ?? 1.25}</span>
                      </div>
                      <svg className="chart-svg" viewBox="0 0 450 140">
                        <path
                          d={getLossSvgPath()}
                          fill="none"
                          stroke="#ef4444"
                          strokeWidth="2"
                          style={{ transition: 'all 0.1s' }}
                        />
                        <line x1="15" y1="125" x2="435" y2="125" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                      </svg>
                    </div>

                    {/* SVG Accuracy Curve Canvas */}
                    <div className="chart-box">
                      <div className="chart-box__header">
                        <span>ACCURACY TRAJECTORY</span>
                        <span className="chart-box__value--green">Cur: {lossData[simStep - 1]?.accuracy ?? 35}%</span>
                      </div>
                      <svg className="chart-svg" viewBox="0 0 450 140">
                        <path
                          d={getAccSvgPath()}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2"
                          style={{ transition: 'all 0.1s' }}
                        />
                        <line x1="15" y1="125" x2="435" y2="125" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Sub-Widget: Bus route simulation */}
            {selectedProject.projectId === "bus-detect" && (
              <div className="sub-widget" id="transit-tracker-preview">
                <div className="sub-widget__header">
                  <div className="sub-widget__title">
                    <Users style={{ width: '1.125rem', height: '1.125rem', color: 'var(--blue-400)' }} />
                    <span>Live Route Telemetry Visualizer</span>
                  </div>
                  <span className="sub-widget__badge sub-widget__badge--sky">Telemetry Stream</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--slate-400)' }}>
                    This simulator runs occupancy model projections based on simulated transit feeds representing live public transit buses on route segments:
                  </p>
                  
                  {/* Visual simulated road nodes track layout */}
                  <div className="transit-track">
                    <div className="transit-track__line"></div>
                    
                    {[
                      { name: "Node A: Depo", cap: "8%" },
                      { name: "Node B: Sector 4", cap: "45%" },
                      { name: "Node C: IT Park", cap: "92%" },
                      { name: "Node D: Terminal", cap: "12%" }
                    ].map((n, idx) => (
                      <div key={idx} className="transit-node">
                        <div className={`transit-node__dot ${idx === 2 ? 'transit-node__dot--alert' : 'transit-node__dot--ok'}`}></div>
                        <span className="transit-node__name">{n.name}</span>
                        <span className={`transit-node__cap ${idx === 2 ? 'transit-node__cap--alert' : 'transit-node__cap--ok'}`}>{n.cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="transit-alert">
                    <span className="transit-alert__dot"></span>
                    <span>High Occupancy threshold alert detected at IT Park Node. Suggested fleet route rerouting payload prepared.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-Widget: Hair Detect */}
            {selectedProject.projectId === "hair-detect" && (
              <div className="sub-widget" id="haircv-preview">
                <div className="sub-widget__header">
                  <div className="sub-widget__title">
                    <Cpu style={{ width: '1.125rem', height: '1.125rem', color: 'var(--blue-400)' }} />
                    <span>Interactive Follicle Scanner Simulation</span>
                  </div>
                  <span className="sub-widget__badge sub-widget__badge--blue">Computer Vision</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <p className="hair-grid__desc">
                      The computer vision engine segments input follicle images, computes coordinate structures, and feeds dimensions directly to Navin's numpy equations layer. Try analyzing the matrix input.
                    </p>
                    <div className="hair-code">
                      <div className="comment">// Follicle coordinate arrays:</div>
                      <div>x_input = np.array([[0.12, 0.45], [0.34, 0.78]])</div>
                      <div>W1 = np.array([[0.85, -0.21], [0.44, 0.93]])</div>
                      <div>h1 = ReLU_activation(np.dot(x_input, W1) + b1)</div>
                      <div className="result"># Result shape: (2, 2) parsed</div>
                    </div>
                  </div>

                  <div className="hair-grid-visual group">
                    <div className="hair-grid-visual__overlay"></div>
                    
                    {/* Simulated skin scalp grid */}
                    <div className="scalp-grid">
                      <div className="scalp-grid__cross-h"></div>
                      <div className="scalp-grid__cross-v"></div>
                      
                      {[...Array(16)].map((_, idx) => (
                        <div key={idx} className={`scalp-dot ${idx === 5 || idx === 10 ? "scalp-dot--active" : ""}`}></div>
                      ))}
                    </div>
                    <span style={{ fontSize: '0.625rem', fontFamily: 'var(--font-mono)', color: 'var(--slate-400)', marginTop: '0.75rem' }}>
                      Simulated Scalp Follicle Grid Mapping
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* List of general tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '0.5rem' }}>
              {selectedProject.tags?.map((tag, idx) => (
                <span key={idx} className="tag--border">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
