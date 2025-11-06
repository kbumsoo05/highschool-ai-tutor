import React, { useRef } from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const FeatureCard: React.FC<{ icon: React.ReactElement; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{children}</p>
    </div>
  );
};


const FeaturesSection: React.FC = () => {
  const sectionRef = useRef(null);
  const isInView = useScrollAnimation(sectionRef);

  const features = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
      title: '선제적 튜터링',
      description: '당신을 기다리는 대신, 저희 AI가 대화를 시작하고, 통찰력 있는 질문을 던지며, 학습 세션을 안내합니다.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
      title: '약점 분석',
      description: '대화와 성과를 추적하여 AI가 당신의 약점을 파악하고 분석하여 목표에 맞는 연습을 제안합니다.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
      title: '개인 맞춤 학습 계획',
      description: '시험에 대비하여 우선순위 복습 주제와 스마트한 준비 제안이 포함된 맞춤형 학습 스케줄을 받아보세요.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: '미래 지향적 준비',
      description: '시험 후 AI가 결과를 분석하고 예습할 과목을 추천하여 다음 학기를 앞서 나갈 수 있도록 도와줍니다.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: '24/7 이용 가능',
      description: '개인 튜터는 24시간 내내 이용 가능합니다. 동기가 부여되는 모든 순간을 생산적인 학습 시간으로 바꾸세요.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" /></svg>,
      title: '진행 상황 추적',
      description: '모든 대화는 저장 및 분석되어 학습 여정과 달성한 목표에 대한 명확한 개요를 제공합니다.',
    },
  ];

  return (
    <section ref={sectionRef} id="features" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className={`text-center max-w-3xl mx-auto transition-all duration-700 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            챗봇 그 이상. 개인 멘토.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            표준 AI는 답을 제공합니다. Pro-Tutor AI는 방향을 제시합니다. 우리의 선제적인 접근 방식이 당신의 공부 습관을 어떻게 바꾸는지 확인해보세요.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
             <div 
              key={index} 
              className={`transition-all duration-500 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} 
              style={{ transitionDelay: `${isInView ? 150 + index * 100 : 0}ms` }}
            >
              <FeatureCard icon={feature.icon} title={feature.title}>
                {feature.description}
              </FeatureCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;