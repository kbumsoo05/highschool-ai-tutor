import React, { useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const HeroSection: React.FC = () => {
  const sectionRef = useRef(null);
  // Trigger animation almost immediately for the hero section
  const isInView = useScrollAnimation(sectionRef, { threshold: 0.01 });

  return (
    <section ref={sectionRef} className="relative bg-white py-20 md:py-32 overflow-hidden">
       <div className="absolute inset-0 bg-grid-slate-200/[0.4] [mask-image:linear-gradient(to_bottom,white_5%,transparent)]"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className={`text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          더 이상 질문하지 마세요.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
            AI 튜터가 이끌게 하세요.
          </span>
        </h1>
        <p className={`mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto transition-all duration-700 ease-out delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          일반적인 AI 챗봇은 당신을 기다립니다. Pro-Tutor AI는 선제적으로 학습을 안내하고, 학습 계획을 세우고, 약점을 정확히 파악하여 AI를 고등학교 성공을 위한 진정한 개인 멘토로 만들어줍니다.
        </p>
        <div className={`mt-10 flex justify-center items-center gap-4 transition-all duration-700 ease-out delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <button className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg text-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
            무료로 시작하기
          </button>
          <button className="bg-white text-slate-700 font-semibold py-3 px-8 rounded-lg text-lg hover:bg-slate-100 transition-colors duration-300 border border-slate-300">
            작동 방식
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;