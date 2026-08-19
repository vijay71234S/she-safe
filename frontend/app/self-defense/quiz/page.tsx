"use client";

import { useState } from "react";
import { HelpCircle, CheckCircle2, Award, RefreshCw } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "If you suspect someone is following you on a quiet street, what is the best immediate action?",
    options: [
      "Walk faster directly towards your private residence.",
      "Cross the street and head toward a well-lit open store or public cafe immediately.",
      "Confront the individual alone in the dark alley.",
      "Put on headphones to ignore them.",
    ],
    correctIndex: 1,
    explanation: "Heading to a well-lit public space with people ensures immediate access to assistance and deters potential stalkers.",
  },
  {
    id: 2,
    question: "Which high-impact target area is recommended for emergency self-defense escape strikes?",
    options: [
      "Shoulder blade",
      "Vulnerable areas (eyes, throat, groin) to break leverage and break away",
      "Upper arm bicep",
      "Back of the knee",
    ],
    correctIndex: 1,
    explanation: "Striking vulnerable soft targets forces a rapid reflex reaction, giving you crucial seconds to escape.",
  },
  {
    id: 3,
    question: "What is the primary rule when escaping a wrist grip?",
    options: [
      "Pull directly backward against their fingers",
      "Rotate your wrist towards the attacker's thumb gap where their grip is weakest",
      "Freeze in place",
      "Try to twist their arm",
    ],
    correctIndex: 1,
    explanation: "Pulling towards the gap between thumb and fingers uses leverage to break the grip regardless of physical strength.",
  },
];

export default function SelfDefenseQuizPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === QUIZ_QUESTIONS[currentIdx].correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setIsFinished(false);
  };

  const q = QUIZ_QUESTIONS[currentIdx];

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 border border-purple-800/40">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-fuchsia-400" />
          <span>Interactive Self-Defense & Readiness Quiz</span>
        </h1>
        <p className="text-xs text-purple-300/80 mt-1">
          Test your situational awareness response and earn a digital completion badge.
        </p>
      </div>

      {!isFinished ? (
        <div className="glass-panel rounded-3xl p-6 border border-purple-800/30 space-y-6">
          <div className="flex items-center justify-between text-xs font-bold text-purple-300">
            <span>Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}</span>
            <span>Current Score: {score}</span>
          </div>

          <h3 className="text-lg font-bold text-white leading-relaxed">{q.question}</h3>

          <div className="space-y-3">
            {q.options.map((opt, i) => {
              let optStyle = "border-purple-800/40 bg-slate-900/60 text-purple-200 hover:bg-purple-900/40";
              if (selectedOpt !== null) {
                if (i === q.correctIndex) {
                  optStyle = "border-emerald-500 bg-emerald-950/40 text-emerald-300 font-bold";
                } else if (i === selectedOpt) {
                  optStyle = "border-rose-500 bg-rose-950/40 text-rose-300";
                }
              }

              return (
                <button
                  key={i}
                  disabled={selectedOpt !== null}
                  onClick={() => handleSelectOption(i)}
                  className={`w-full p-4 rounded-xl border text-xs text-left transition-all ${optStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedOpt !== null && (
            <div className="rounded-xl bg-purple-950/60 p-4 border border-purple-700/40 space-y-3">
              <p className="text-xs text-purple-200/90 leading-relaxed">
                💡 <span className="font-bold text-fuchsia-300">Explanation:</span> {q.explanation}
              </p>
              <button
                onClick={handleNext}
                className="w-full rounded-xl bg-fuchsia-600 py-2.5 text-xs font-bold text-white hover:bg-fuchsia-500 shadow-md"
              >
                {currentIdx + 1 === QUIZ_QUESTIONS.length ? "View Certificate & Results" : "Next Question →"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-8 border border-purple-800/40 text-center space-y-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-rose-500 text-white shadow-xl">
            <Award className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">Quiz Completed!</h2>
            <p className="text-sm text-purple-200/80 mt-1">
              You scored <strong className="text-fuchsia-400">{score} out of {QUIZ_QUESTIONS.length}</strong> on situational awareness readiness.
            </p>
          </div>

          <div className="max-w-sm mx-auto rounded-2xl bg-slate-900/80 p-5 border border-purple-700/40 text-xs text-purple-300 space-y-2">
            <span className="text-[10px] uppercase font-bold text-fuchsia-400 block">Certificate Preview</span>
            <p className="font-bold text-white text-sm">SHE-SAFE Safety Readiness Badge</p>
            <p className="text-purple-300/70">Issued for completing situational awareness & self-defense training module.</p>
          </div>

          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-800/40 px-6 py-3 text-xs font-bold text-purple-200 border border-purple-600/30 hover:bg-purple-800"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Retake Quiz</span>
          </button>
        </div>
      )}
    </div>
  );
}
