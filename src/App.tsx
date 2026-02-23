/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  BookOpen, 
  Trophy,
  Info,
  ExternalLink,
  GraduationCap
} from "lucide-react";
import { Question, Difficulty, Category } from "./types";
import { QUESTIONS } from "./constants";

const DifficultyBadge = ({ difficulty }: { difficulty: Difficulty }) => {
  const colors = {
    [Difficulty.Junior]: "bg-emerald-100 text-emerald-700 border-emerald-200",
    [Difficulty.Intermediate]: "bg-amber-100 text-amber-700 border-amber-200",
    [Difficulty.Senior]: "bg-rose-100 text-rose-700 border-rose-200",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${colors[difficulty]}`}>
      {difficulty}
    </span>
  );
};

const CategoryBadge = ({ category }: { category: Category }) => (
  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border bg-blue-50 text-blue-700 border-blue-200">
    {category}
  </span>
);

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = QUESTIONS[currentIdx];
  const isCorrect = selectedAnswers[currentQuestion.id] === currentQuestion.correctOptionId;

  const handleSelect = (optionId: string) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleSubmit = () => {
    if (!selectedAnswers[currentQuestion.id]) return;
    setIsSubmitted(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setIsSubmitted(false);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
      setIsSubmitted(false);
      setShowExplanation(false);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setShowExplanation(false);
    setQuizFinished(false);
  };

  const score = useMemo(() => {
    return Object.entries(selectedAnswers).reduce((acc, [id, ans]) => {
      const q = QUESTIONS.find(q => q.id === parseInt(id));
      return q?.correctOptionId === ans ? acc + 1 : acc;
    }, 0);
  }, [selectedAnswers]);

  const getEncouragement = (score: number) => {
    const ratio = score / QUESTIONS.length;
    if (ratio === 1) return "太棒了！你是语法大师！";
    if (ratio >= 0.8) return "非常出色！继续保持！";
    if (ratio >= 0.6) return "不错哦，再接再厉！";
    return "加油！多练习一定会进步的！";
  };

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100"
        >
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-yellow-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">测试完成！</h2>
          <p className="text-gray-500 mb-8">{getEncouragement(score)}</p>
          
          <div className="flex justify-center items-baseline gap-2 mb-8">
            <span className="text-6xl font-black text-blue-600">{score}</span>
            <span className="text-2xl text-gray-300 font-medium">/ {QUESTIONS.length}</span>
          </div>

          <div className="space-y-3">
            <button 
              onClick={resetQuiz}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              重新开始
            </button>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 mb-3 uppercase tracking-widest font-bold">推荐复习资源</p>
              <div className="grid grid-cols-1 gap-2">
                <a href="#" className="text-sm text-blue-500 hover:underline flex items-center justify-center gap-1">
                  <ExternalLink className="w-3 h-3" /> 非谓语动词深度解析
                </a>
                <a href="#" className="text-sm text-blue-500 hover:underline flex items-center justify-center gap-1">
                  <ExternalLink className="w-3 h-3" /> 定语从句引导词辨析
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">MaxGrammar</h1>
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">英语语法互动练习</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">进度</span>
              <span className="text-sm font-bold text-blue-600">{currentIdx + 1} / {QUESTIONS.length}</span>
            </div>
            <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Question Card */}
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 opacity-10" />
              
              <div className="flex items-center gap-3 mb-6">
                <DifficultyBadge difficulty={currentQuestion.difficulty} />
                <CategoryBadge category={currentQuestion.category} />
              </div>

              <h2 className="text-2xl sm:text-3xl font-medium leading-relaxed text-gray-800">
                {currentQuestion.sentence.split("______").map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className={`inline-block min-w-[120px] border-b-2 mx-2 text-center transition-all duration-300 ${
                        isSubmitted 
                          ? isCorrect ? "text-emerald-600 border-emerald-600" : "text-rose-600 border-rose-600"
                          : selectedAnswers[currentQuestion.id] ? "text-blue-600 border-blue-600" : "text-gray-300 border-gray-300"
                      }`}>
                        {selectedAnswers[currentQuestion.id] 
                          ? currentQuestion.options.find(o => o.id === selectedAnswers[currentQuestion.id])?.text 
                          : "____"}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </h2>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedAnswers[currentQuestion.id] === option.id;
                const isCorrectOption = option.id === currentQuestion.correctOptionId;
                
                let buttonClass = "p-5 rounded-2xl border-2 text-left transition-all duration-200 flex items-center justify-between group ";
                
                if (isSubmitted) {
                  if (isCorrectOption) {
                    buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                  } else if (isSelected && !isCorrectOption) {
                    buttonClass += "bg-rose-50 border-rose-500 text-rose-700";
                  } else {
                    buttonClass += "bg-white border-gray-100 text-gray-400 opacity-50";
                  }
                } else {
                  buttonClass += isSelected 
                    ? "bg-blue-50 border-blue-500 text-blue-700 shadow-md" 
                    : "bg-white border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 text-gray-700";
                }

                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelect(option.id)}
                    disabled={isSubmitted}
                    className={buttonClass}
                  >
                    <span className="font-bold text-lg">{option.text}</span>
                    {isSubmitted && isCorrectOption && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                    {isSubmitted && isSelected && !isCorrectOption && <XCircle className="w-6 h-6 text-rose-500" />}
                    {!isSubmitted && <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? "border-blue-500 bg-blue-500" : "border-gray-200 group-hover:border-blue-300"}`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>}
                  </button>
                );
              })}
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-4">
              <button
                onClick={handlePrev}
                disabled={currentIdx === 0}
                className="p-4 rounded-2xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswers[currentQuestion.id]}
                  className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95"
                >
                  提交答案
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-12 py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg shadow-lg shadow-gray-200 hover:bg-black transition-all flex items-center gap-2 active:scale-95"
                >
                  {currentIdx === QUESTIONS.length - 1 ? "查看结果" : "下一题"}
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              <div className="w-14" /> {/* Spacer for balance */}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explanation Card */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="mt-12 bg-white rounded-[32px] shadow-xl border border-blue-100 overflow-hidden"
            >
              <div className={`px-8 py-4 flex items-center gap-3 ${isCorrect ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                <span className="font-bold uppercase tracking-widest text-xs">
                  {isCorrect ? "回答正确" : "回答错误"}
                </span>
              </div>
              
              <div className="p-8 sm:p-10 space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">详解卡片</h3>
                    <p className="text-lg text-gray-800 leading-relaxed font-medium">
                      {currentQuestion.explanation.rule}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3 text-emerald-600">
                      <Info className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">例句展示</span>
                    </div>
                    <p className="text-gray-700 italic font-serif">
                      "{currentQuestion.explanation.example}"
                    </p>
                  </div>

                  <div className="bg-rose-50/50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3 text-rose-600">
                      <XCircle className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">常见错误</span>
                    </div>
                    <p className="text-gray-700">
                      {currentQuestion.explanation.commonMistake}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Tip */}
      <footer className="max-w-4xl mx-auto p-8 text-center text-gray-400 text-xs">
        <p>© 2024 MaxGrammar 英语语法互动练习平台 · 专为初中生打造</p>
      </footer>
    </div>
  );
}
