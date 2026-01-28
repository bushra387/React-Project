import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AIAssistant from './components/AIAssistant';
import VitalSim from './components/VitalSim';
import './App.css';

const App = () => {
  const [field, setField] = useState(null);
  const canvasRef = useRef(null); // Step 1: Create a React Reference

  useEffect(() => {
    // Step 2: This code runs ONLY after the page is ready
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let points = [];

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      points = [];
      for (let i = 0; i < 50; i++) {
        points.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#38bdf8';
      points.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };

    init();
    animate();
    window.addEventListener('resize', init);
    return () => window.removeEventListener('resize', init);
  }, []);

  return (
    <div className="medical-app">
      {/* Step 3: Attach the ref to the canvas */}
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: -1, background: '#0f172a' }} />
      
      <AnimatePresence mode="wait">
        {!field ? (
          <motion.div key="start" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="selection-card">
            <h1 style={{ color: '#38bdf8' }}>MedLearn AI 2026</h1>
            <p>Select your specialized track:</p>
            <div className="btn-row">
              <button onClick={() => setField('MDCAT')} className="btn-mdcat">MDCAT Track</button>
              <button onClick={() => setField('MBBS')} className="btn-mbbs">MBBS Track</button>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="dashboard">
            <header>
              <h2>{field} Academic Portal</h2>
              <button onClick={() => setField(null)} className="btn-back">Change Field</button>
            </header>

            <div className="main-grid">
              <div className="column">
                <section className="card">
                  <h3>Library (Books & Notes)</h3>
                  <ul>
                    {field === 'MDCAT' ? (
                      <><li>Biology: KIPS Series</li><li>Chemistry: Punjab Textbook</li></>
                    ) : (
                      <><li>Anatomy: BD Chaurasia</li><li>Physiology: Guyton & Hall</li></>
                    )}
                  </ul>
                </section>
                {field === 'MBBS' && <VitalSim />}
              </div>

              <div className="column">
                <AIAssistant field={field} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;