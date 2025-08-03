import './FlippableCard.css';
import { useState } from "react";
import ProjectCard from "./ProjectCard";
import Calculator from "./Calculator";


function FlippableCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="card-container" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`card ${isFlipped ? "is-flipped" : ""}`}>
        <div className="card-face card-front">
          <ProjectCard
            title="Калькулятор"
            description="React + FastAPI калькулятор с арифметическими действиями."
            hint="Нажмите, чтобы открыть"
          />
        </div>
        <div className="card-face card-back">
          <Calculator />
        </div>
      </div>
    </div>
  );
}

export default FlippableCard;
