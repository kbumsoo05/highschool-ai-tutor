import React, { useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef(null);
  const isInView = useScrollAnimation(sectionRef);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-20 md:py-28 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className={`text-center max-w-3xl mx-auto transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            초집중 학습, 방해 요소 없음
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            일반 AI는 인터넷 전체의 정보를 제공하지만, 이는 종종 시험에 필요한 것보다 많습니다. 우리는 불필요한 정보를 걸러내고 당신의 특정 교육과정에서만 답변을 제공합니다.
          </p>
        </div>

        <div className={`mt-16 max-w-4xl mx-auto transition-all duration-700 ease-out delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Step 1: User Input */}
              <div className="flex flex-col items-center text-center">
                 <div className="flex items-center justify-center h-16 w-16 rounded-full bg-slate-100 border-2 border-slate-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                 </div>
                <h3 className="mt-4 font-bold text-lg text-slate-800">1. 회원가입</h3>
                <p className="text-sm text-slate-500">고등학교와 학년을 선택하세요.</p>
              </div>

              {/* Arrow */}
              <div className="text-slate-300 hidden md:block">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
               <div className="text-slate-300 md:hidden">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
               </div>

              {/* Step 2: Database */}
              <div className="flex flex-col items-center text-center">
                 <div className="flex items-center justify-center h-16 w-16 rounded-full bg-slate-100 border-2 border-slate-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
                 </div>
                <h3 className="mt-4 font-bold text-lg text-slate-800">2. 데이터베이스 필터링</h3>
                <p className="text-sm text-slate-500">모든 고등학교 자료의 벡터 DB.</p>
              </div>

               {/* Arrow */}
              <div className="text-slate-300 hidden md:block">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
              <div className="text-slate-300 md:hidden">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
               </div>

              {/* Step 3: Targeted Info */}
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 border-2 border-indigo-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="mt-4 font-bold text-lg text-indigo-600">3. 관련성 높은 답변 획득</h3>
                <p className="text-sm text-slate-500">오직 학교 교과서에 기반한 정보.</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;