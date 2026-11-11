import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomeLandingPage from './app/page';
import SanctuaryStudioPage from './app/studio/page';
import SanctuaryVisitorPage from './app/sanctuary/[id]/page';
import MarginCalculatorPage from './app/margin/page';
import CoupangDetailBuilderPage from './app/detail/page';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. / (홈 랜딩 페이지) */}
        <Route path="/" element={<HomeLandingPage />} />

        {/* 2. /studio (추모관 편집기) */}
        <Route path="/studio" element={<SanctuaryStudioPage />} />

        {/* 3. /sanctuary/[id] (방문객용 실제 추모관) */}
        <Route path="/sanctuary/:id" element={<SanctuaryVisitorPage />} />

        {/* 4. /margin & /calculator (마진스냅 스마트 셀러 계산기) */}
        <Route path="/margin" element={<MarginCalculatorPage />} />
        <Route path="/calculator" element={<MarginCalculatorPage />} />

        {/* 5. /detail & /coupang (쿠팡 고전환율 상세페이지 빌더) */}
        <Route path="/detail" element={<CoupangDetailBuilderPage />} />
        <Route path="/coupang" element={<CoupangDetailBuilderPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
