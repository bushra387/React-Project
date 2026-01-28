import React, { useState } from 'react';

const VitalSim = () => {
  const [bp, setBp] = useState({ sys: 120, dia: 80 });

  const getHealthStatus = () => {
    if (bp.sys > 140 || bp.dia > 90) return { label: "Hypertensive", color: "#ff4d4d" };
    if (bp.sys < 90 || bp.dia < 60) return { label: "Hypotensive", color: "#3498db" };
    return { label: "Normal", color: "#2ecc71" };
  };

  const status = getHealthStatus();

  return (
    <section className="card vital-machine">
      <h3>Vitals Simulator</h3>
      <div className="display-panel" style={{ backgroundColor: status.color }}>
        <h4>{bp.sys} / {bp.dia} mmHg</h4>
        <small>{status.label}</small>
      </div>
      <div className="controls">
        <input type="range" min="70" max="200" value={bp.sys} 
          onChange={(e) => setBp({...bp, sys: e.target.value})} />
        <label>Adjust Systolic</label>
      </div>
    </section>
  );
};

export default VitalSim;