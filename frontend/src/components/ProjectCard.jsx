// src/components/ProjectCard.jsx
import { useState } from 'react';

export default function ProjectCard({ title, frontContent, backContent }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="w-80 h-60 perspective cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full duration-700 transform-style-preserve-3d transition-transform ${flipped ? 'rotate-y-180' : ''}`}
      >
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-r from-blue-500 to-cyan-400 text-white p-4 rounded-xl shadow-xl">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p>{frontContent}</p>
        </div>
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-white text-gray-900 p-4 rounded-xl shadow-xl overflow-auto">
          {backContent}
        </div>
      </div>
    </div>
  );
}
