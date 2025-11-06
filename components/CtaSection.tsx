import React, { useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const CtaSection: React.FC = () => {
  const sectionRef = useRef(null);
  const isInView = useScrollAnimation(sectionRef);

  return (
    <section ref={sectionRef} className="bg-white overflow-hidden">
      <div className="container mx-auto px-6 py-20">
        <div className={`bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-10 md:p-16 text-center shadow-2xl transition-all duration-700 ease-out ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            당신의 잠재력을 최대한 발휘할 준비가 되셨나요?
          </h2>
          <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
            학습의 미래를 경험하세요. 당신을 이해하고, 이끌어주며, 학업 목표를 달성하도록 돕는 선제적 AI 튜터를 만나보세요.
          </p>
          <div className="mt-8">
            <button className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              무료 체험 시작하기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;