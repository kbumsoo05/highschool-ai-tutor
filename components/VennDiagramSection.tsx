import React, { useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const VennDiagramSection: React.FC = () => {
  const sectionRef = useRef(null);
  const isInView = useScrollAnimation(sectionRef);

  return (
    <section ref={sectionRef} id="target" className="py-20 md:py-28 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className={`text-center max-w-3xl mx-auto transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            가장 중요한 시기에 집중: 고등학생
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            우리는 고등학교를 목표로 합니다. 왜냐하면 고등학교는 사교육 수요가 가장 많고, 학업의 중요성이 가장 높으며, 교육에 대한 재정적 투자가 가장 큰 세 가지 핵심 압박이 교차하는 독특한 시기이기 때문입니다.
          </p>
        </div>

        <div className={`mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 transition-all duration-700 ease-out delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Circle 1 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 md:left-0 md:-translate-x-10 w-48 h-48 md:w-56 md:h-56 bg-blue-100 rounded-full flex items-center justify-center text-center p-4">
              <span className="text-blue-800 font-bold text-lg">최고조의 사교육</span>
            </div>
            {/* Circle 2 */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 md:top-0 md:left-1/2 md:-translate-x-1/2 md:translate-y-20 w-48 h-48 md:w-56 md:h-56 bg-purple-100 rounded-full flex items-center justify-center text-center p-4">
              <span className="text-purple-800 font-bold text-lg">최고조의 학업 중요성</span>
            </div>
            {/* Circle 3 */}
            <div className="absolute top-1/2 -translate-y-1/2 right-0 md:right-auto md:left-0 md:-translate-x-0 md:top-auto md:bottom-0 md:translate-y-10 w-48 h-48 md:w-56 md:h-56 bg-green-100 rounded-full flex items-center justify-center text-center p-4">
              <span className="text-green-800 font-bold text-lg">최고조의 재정 비용</span>
            </div>

            {/* Center Overlap */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-40 md:h-40 bg-indigo-500 rounded-full flex items-center justify-center text-center p-4 shadow-2xl">
              <span className="text-white font-extrabold text-2xl">고등학생</span>
            </div>
          </div>
          
          <div className="md:ml-20 text-center md:text-left max-w-md">
            <h3 className="text-2xl font-bold text-slate-800">우리의 집중 전략</h3>
            <p className="mt-2 text-slate-600">
              이 중요한 시기에 집중함으로써 Pro-Tutor AI는 학생과 가족이 가장 필요로 할 때 가장 영향력 있고, 관련성 높으며, 비용 효율적인 지원을 제공합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VennDiagramSection;