// src/App.jsx
import { useState } from 'react';
import './App.css';
import ProjectCard from './components/ProjectCard';

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Навигация слева */}
      <nav className="w-40 bg-black text-white p-4 fixed h-full">
        <ul className="space-y-4">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
        </ul>
      </nav>

      {/* Контент */}
      <main className="ml-40 w-full p-10 space-y-24">
        <section id="about" className="min-h-screen">About Section</section>
        <section id="experience" className="min-h-screen">Experience Section</section>

        <section id="projects" className="min-h-screen">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          <div className="flex flex-wrap gap-6">
            <ProjectCard
              title="Сделано с использованием FastAPI + React"
              frontContent="calculator"
              backContent={<CalculatorProject />}
            />
          </div>
        </section>

        <section id="skills" className="min-h-screen">Skills Section</section>
      </main>
    </div>
  );
}

function CalculatorProject() {
  return (
    <div className="p-4">
      <h3 className="font-bold text-lg mb-2">Калькулятор</h3>
      <p>React + FastAPI калькулятор с арифметическими действиями.</p>
    </div>
  );
}

export default App;

