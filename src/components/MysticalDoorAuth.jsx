import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import OrbitalRings from './OrbitalRings';
import Door from './Door';
import Lighting from './Lighting';
import Background from './Background';
import './MysticalDoorAuth.css';

export default function MysticalDoorAuth() {
  const [ringRotations, setRingRotations] = useState([0, 0, 0, 0]);
  const [targetCombination, setTargetCombination] = useState([90, 180, 270, 0]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [isSettingMode, setIsSettingMode] = useState(false);

  const updateRingRotation = (ringIndex, rotation) => {
    const newRotations = [...ringRotations];
    newRotations[ringIndex] = rotation;
    setRingRotations(newRotations);
  };

  const handleAction = () => {
    if (isSettingMode) {
      // Save the current combination as the new password
      setTargetCombination([...ringRotations]);
      setIsSettingMode(false);
      // Visual feedback for save
      const btn = document.activeElement;
      if (btn) {
        btn.innerText = "Saved!";
        setTimeout(() => btn.innerText = "Set New Password", 1000);
      }
    } else {
      // Verify combination
      checkCombination();
    }
  };

  const checkCombination = () => {
    const tolerance = 10; // Allow 10 degrees tolerance
    const isCorrect = targetCombination.every((angle, index) => {
      const diff = Math.abs(ringRotations[index] - angle);
      return diff <= tolerance || diff >= (360 - tolerance);
    });

    if (isCorrect) {
      setIsUnlocked(true);
    } else {
      // Trigger shake animation
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  return (
    <div className="mystical-door-container">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }} // Zoomed out slightly per user request
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <Lighting isUnlocked={isUnlocked} />
        <Background />
        <Door isUnlocked={isUnlocked} isShaking={isShaking} />
        <OrbitalRings
          rotations={ringRotations}
          onRotationChange={updateRingRotation}
          isUnlocked={isUnlocked}
        />
      </Canvas>

      {/* UI Overlay */}
      <div className="ui-overlay">
        <button
          className="mode-toggle-btn"
          onClick={() => {
            setIsSettingMode(!isSettingMode);
            setIsUnlocked(false);
          }}
        >
          {isSettingMode ? "Cancel" : "Create Password"}
        </button>

        {!isUnlocked && (
          <>
            <h1 className="instruction-text">
              {isSettingMode ? "Set your combination" : "Rotate the rings to unlock"}
            </h1>
            <div className="controls-container">
              <button className="check-button" onClick={handleAction}>
                {isSettingMode ? "Save Password" : "Unlock"}
              </button>
              <div className="ring-angles">
                {ringRotations.map((angle, i) => (
                  <div key={i} className="angle-display">
                    Ring {i + 1}: {Math.round(angle)}°
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        {isUnlocked && (
          <h1 className="unlock-text">Access Granted</h1>
        )}
      </div>
    </div>
  );
}
