import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Smartphone,
  Monitor,
  Copy,
  Check,
  Upload,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Layers,
  Palette,
  Eye,
  RotateCcw,
  Zap,
  ShoppingBag,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

// 프리셋 데이터 (카테고리별 검증된 고전환율 문구 및 구조)
const PRESETS = {
  LIVING: {
    categoryName: '생활/주방용품',
    badge: '누적 판매 150,000개 돌파',
    productName: '3초 물때 방지 올인원 실리콘 변기솔 세트',
    hookHeadline: '아직도 찝찝하게 곰팡이 핀 솔로\n변기 청소하고 계신가요?',
    hookSubhead: '비위 상하는 털 엉킴, 악취, 고인 물은 이제 그만.\n1초 만에 물기 털어내는 완벽 항균 실리콘 솔로 교체하세요.',
    heroImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    painPoints: [
      {
        title: '틈새에 엉키는 머리카락 & 이물질',
        desc: '일반 플라스틱 털 브러시는 이물질이 엉켜 씻어내기 불쾌하고 비위 상함'
      },
      {
        title: '거치대에 고이는 썩은 물 & 악취',
        desc: '통풍이 안 되는 밀폐 용기 탓에 세균 번식과 화장실 찌든 냄새의 주범'
      },
      {
        title: '도기 코팅 긁어먹는 뻣뻣한 솔',
        desc: '강한 힘으로 문지르면 변기 표면 글레이즈가 손상되어 오히려 때가 더 잘 낌'
      }
    ],
    uspList: [
      {
        tag: 'POINT 01',
        title: '물방울이 맺히지 않는 99.9% 항균 D-shape 헤드',
        desc: '변기 안쪽 깊숙한 테두리 곡면까지 빈틈없이 밀착되며, 오염물이 절대 달라붙지 않아 흐르는 물에 3초면 세척 완료됩니다.',
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
      },
      {
        tag: 'POINT 02',
        title: '바닥에 물 안 닿는 공중부양 벽걸이 거치대',
        desc: '강력 무타공 실리콘 패드로 타일 손상 없이 간편 부착. 바닥 청소할 때마다 변기솔 들 필요 없이 쾌적함을 유지합니다.',
        image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=800&q=80'
      },
      {
        tag: 'POINT 03',
        title: '바람이 숭숭 통하는 하단 자연 순환 배수홀',
        desc: '거치대 하단에 환기 통풍로를 설계하여 솔을 꽂아두어도 물기가 자연 증발되어 곰팡이와 악취 걱정을 원천 차단합니다.',
        image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80'
      }
    ],
    comparison: [
      { feature: '오염물 엉킴 방지', competitor: '털 사이에 엉켜 냄새 유발', ours: '흐르는 물에 3초면 100% 씻겨나감' },
      { feature: '도기 흠집 방지', competitor: '뻣뻣한 플라스틱에 흠집 발생', ours: '유연한 프리미엄 TPR 소재로 무흠집' },
      { feature: '건조 및 통풍', competitor: '밀폐되어 바닥에 물 고임', ours: '공중부양 자연 건조 배수홀 탑재' },
      { feature: 'A/S 및 보증', competitor: '불량 발생 시 교환 불가', ours: '30일 불만족 시 100% 무상 환불' }
    ],
    reviews: [
      {
        name: '김*은 (쿠팡 실구매자)',
        rating: 5,
        title: '진작 살 걸 그랬어요.. 화장실 삶의 질이 달라집니다',
        comment: '일반 솔 쓸 때는 머리카락 엉켜서 쳐다보기도 싫었는데, 이건 물로 슥 뿌리면 깨끗해져서 너무 상쾌해요!'
      },
      {
        name: '박*호 (주부 6년차)',
        rating: 5,
        title: '벽에 붙여두니 바닥 청소할 때 걸리적거리지 않아서 대만족',
        comment: '접착력도 엄청 짱짱하고 거치대 밑으로 바람 통해서 냄새 1도 안 납니다. 부모님 댁에도 하나 사드렸어요.'
      }
    ],
    specs: [
      { label: '제품명', value: '스마트 항균 실리콘 변기솔 세트' },
      { label: '소재', value: '프리미엄 TPR 실리콘 + 고강도 ABS' },
      { label: '규격 / 무게', value: '36.5cm × 9.8cm / 185g' },
      { label: '구성품', value: '실리콘 솔 본체 + 통풍 거치대 + 무타공 접착패드' },
      { label: '안전 인증', value: 'KTR 항균 99.9% 시험 성적 인증 완료' }
    ],
    faqs: [
      { q: '타일에 부착 시 나중에 뗄 때 자국이 남나요?', a: '특수 나노 무타공 겔 패드로 제작되어 드라이기 온풍을 쐬어주면 타일 손상이나 끈적임 없이 깔끔하게 제거됩니다.' },
      { q: '락스나 뜨거운 물을 사용해도 실리콘이 녹지 않나요?', a: '내열 -20℃~100℃의 고내구성 실리콘 소재로 락스 청소나 온수 소독에도 변형 없이 안전합니다.' }
    ],
    guaranteeDays: 30,
    accentColor: 'blue'
  },
  DIGITAL: {
    categoryName: '디지털/가전',
    badge: '평점 4.9점 · 가성비 압도적 1위',
    productName: '도서관에서도 눈치 안 보는 무소음 무선 블루투스 마우스',
    hookHeadline: '딸깍딸깍 시끄러운 마우스 소리,\n카페나 사무실에서 눈치 보이셨나요?',
    hookSubhead: '클릭감은 쫀득하게 살리고, 소음은 95% 줄였습니다.\n한 번 충전으로 90일 동안 배터리 걱정 없이 몰입하세요.',
    heroImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    painPoints: [
      { title: '조용한 독서실·회의실 클릭 눈치', desc: '작은 클릭 소리도 크게 울려 작업에 집중하지 못함' },
      { title: '툭하면 방전되는 건전지 교체 번거로움', desc: '중요한 프레젠테이션 중에 배터리가 나가 당황한 경험' },
      { title: '손목이 뻐근한 무겁고 어색한 그립감', desc: '장시간 작업 시 손목 터널 증후군 및 피로 누적' }
    ],
    uspList: [
      {
        tag: 'POINT 01',
        title: '30dB 이하 저소음 스위치로 완벽한 정숙함',
        desc: '귓가에 속삭이는 소리보다 조용한 특수 저소음 댐퍼 스위치를 적용하여 어디서든 당당하게 작업할 수 있습니다.',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80'
      },
      {
        tag: 'POINT 02',
        title: 'C타입 1회 완충으로 최대 90일 연속 사용',
        desc: '건전지 살 필요 없이 스마트폰 충전기로 간편 충전. 10분 스마트 절전 모드로 배터리 효율을 극대화했습니다.',
        image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
      },
      {
        tag: 'POINT 03',
        title: '동글 + 블루투스 듀얼 무선 원터치 페어링',
        desc: '노트북, 태블릿, 데스크탑을 버튼 하나로 자유롭게 오가며 작업 효율을 200% 끌어올립니다.',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80'
      }
    ],
    comparison: [
      { feature: '클릭 소음 수준', competitor: '65dB (딸깍 소리 큼)', ours: '25dB 이하 (속삭임 수준 무소음)' },
      { feature: '배터리 방식', competitor: 'AA/AAA 건전지 주기적 교체', ours: 'C타입 고용량 내장 리튬 배터리' },
      { feature: '연결 방식', competitor: '2.4G 동글 단일 연결', ours: 'BT 5.2 + 2.4G 듀얼 멀티페어링' },
      { feature: 'KC 안전 인증', competitor: '미인증 해외 직구품', ours: '국립전파연구원 정식 KC 인증 통과' }
    ],
    reviews: [
      {
        name: '이*현 (대학원생)',
        rating: 5,
        title: '도서관 열람실에서 눈치 안 보고 논문 썼습니다',
        comment: '진짜 클릭 소리가 거의 안 들려요. 그립감도 가볍고 손목 하나도 안 아픕니다. 강추!'
      }
    ],
    specs: [
      { label: '제품명', value: '에르고 울트라 슬림 무소음 무선 마우스' },
      { label: '연결 모드', value: 'Bluetooth 5.2 + 2.4GHz Wireless' },
      { label: 'DPI 조절', value: '800 - 1200 - 1600 (3단계 감도 조절)' },
      { label: '무게', value: '72g 초경량 설계' },
      { label: '인증 번호', value: 'KC 안전 인증 번호 R-R-xxx-xxxxx' }
    ],
    faqs: [
      { q: '아이패드나 맥북에서도 잘 호환되나요?', a: 'Windows, macOS, iPadOS, Android 등 모든 OS와 완벽하게 호환됩니다.' }
    ],
    guaranteeDays: 14,
    accentColor: 'orange'
  }
};

export default function CoupangDetailBuilderPage() {
  const navigate = useNavigate();
  const [categoryKey, setCategoryKey] = useState<'LIVING' | 'DIGITAL'>('LIVING');
  const [data, setData] = useState(PRESETS.LIVING);
  const [viewMode, setViewMode] = useState<'mobile' | 'full'>('mobile');
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [copied, setCopied] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string>('hook');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentTargetImgRef = useRef<'hero' | number>('hero');

  // 카테고리 프리셋 변경
  const handlePresetChange = (key: 'LIVING' | 'DIGITAL') => {
    setCategoryKey(key);
    setData(PRESETS[key]);
  };

  // 이미지 파일 로컬 업로드 처리
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      if (currentTargetImgRef.current === 'hero') {
        setData((prev) => ({ ...prev, heroImage: url }));
      } else if (typeof currentTargetImgRef.current === 'number') {
        const idx = currentTargetImgRef.current;
        setData((prev) => {
          const nextUsp = [...prev.uspList];
          if (nextUsp[idx]) {
            nextUsp[idx] = { ...nextUsp[idx], image: url };
          }
          return { ...prev, uspList: nextUsp };
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerUpload = (target: 'hero' | number) => {
    currentTargetImgRef.current = target;
    fileInputRef.current?.click();
  };

  // 복사 기능
  const copyDetailText = () => {
    const text = `
[쿠팡 고전환율 상세페이지 구성안]
- 상품명: ${data.productName}
- 상단 배지: ${data.badge}
- 메인 후킹: ${data.hookHeadline}
- 서브카피: ${data.hookSubhead}

[소비자 고충 해결 3포인트]
${data.painPoints.map((p, i) => `${i + 1}. ${p.title} : ${p.desc}`).join('\n')}

[핵심 특장점 3선]
${data.uspList.map((u) => `[${u.tag}] ${u.title}\n${u.desc}`).join('\n\n')}

[경쟁사 vs 우리 제품 비교]
${data.comparison.map((c) => `- ${c.feature} | 타사: ${c.competitor} VS 당사: ${c.ours}`).join('\n')}

[보증 및 혜택]
- ${data.guaranteeDays}일 100% 무조건 환불 보장제
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const colorStyles = {
    blue: {
      primary: 'bg-blue-600',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      pointTag: 'bg-blue-600 text-white',
      accentText: 'text-blue-600',
      border: 'border-blue-500'
    },
    orange: {
      primary: 'bg-amber-600',
      badge: 'bg-amber-50 text-amber-700 border-amber-200',
      pointTag: 'bg-amber-600 text-white',
      accentText: 'text-amber-600',
      border: 'border-amber-500'
    }
  }[data.accentColor] || {
    primary: 'bg-blue-600',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    pointTag: 'bg-blue-600 text-white',
    accentText: 'text-blue-600',
    border: 'border-blue-500'
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex flex-col font-sans">
      {/* 숨겨진 파일 인풋 */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept="image/*"
        className="hidden"
      />

      {/* 1. 최상단 네비게이션 헤더 */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-2xs px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white font-black text-base shadow-sm">
            🚀
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-slate-900 tracking-tight">
                쿠팡 상세페이지 빌더
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700">
                전환율 3배 UP 공식
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              문구와 사진만 바꾸면 즉시 쿠팡 모바일 규격으로 자동 조립됩니다
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* 뷰 모드 토글 (모바일 390px vs 쿠팡 표준 860px) */}
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                viewMode === 'mobile'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">모바일(390px)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                viewMode === 'full'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">쿠팡표준(860px)</span>
            </button>
          </div>

          {/* 텍스트 복사 버튼 */}
          <button
            type="button"
            onClick={copyDetailText}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '복사 완료!' : '문구 전체 복사'}</span>
          </button>

          {/* 마진스냅 계산기 이동 */}
          <button
            type="button"
            onClick={() => navigate('/margin')}
            className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold border border-blue-200/80 transition-all cursor-pointer hidden md:flex items-center gap-1"
          >
            <span>마진 계산기</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </header>

      {/* 모바일 탭 스위처 (스마트폰 화면에서 편집/미리보기 전환) */}
      <div className="lg:hidden flex border-b border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${
            activeTab === 'edit'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500'
          }`}
        >
          ✏️ 텍스트 & 사진 수정하기
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${
            activeTab === 'preview'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500'
          }`}
        >
          📱 쿠팡 실시간 미리보기
        </button>
      </div>

      {/* 2. 메인 워크스페이스 그리드 */}
      <div className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 items-start">
        {/* ========================================================
            좌측: 실시간 에디터 패널 (5 cols)
           ======================================================== */}
        <div
          className={`lg:col-span-5 space-y-4 ${
            activeTab === 'edit' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* 상단 프리셋 선택 카드 */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                카테고리 원클릭 프리셋
              </span>
              <span className="text-[11px] text-slate-400">클릭 시 자동 로드</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handlePresetChange('LIVING')}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                  categoryKey === 'LIVING'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-700 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="block text-sm mb-0.5">🧹 생활/주방용품</span>
                <span className="block text-[10px] text-slate-500 font-normal">
                  항균 실리콘 변기솔 세트 예시
                </span>
              </button>
              <button
                type="button"
                onClick={() => handlePresetChange('DIGITAL')}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                  categoryKey === 'DIGITAL'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-700 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="block text-sm mb-0.5">🖱️ 디지털/가전</span>
                <span className="block text-[10px] text-slate-500 font-normal">
                  무소음 무선 마우스 예시
                </span>
              </button>
            </div>
          </div>

          {/* 에디터 아코디언 섹션들 */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs divide-y divide-slate-100 overflow-hidden">
            {/* 섹션 1: 3초 후킹 및 헤드라인 */}
            <div className="p-4">
              <button
                type="button"
                onClick={() => setExpandedSection(expandedSection === 'hook' ? '' : 'hook')}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-red-100 text-red-600 font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    3초 시선 강탈 헤드라인 & 인트로
                  </span>
                </div>
                {expandedSection === 'hook' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {expandedSection === 'hook' && (
                <div className="mt-3.5 space-y-3 pt-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      상단 신뢰 배지 문구
                    </label>
                    <input
                      type="text"
                      value={data.badge}
                      onChange={(e) => setData({ ...data, badge: e.target.value })}
                      className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      공식 상품명
                    </label>
                    <input
                      type="text"
                      value={data.productName}
                      onChange={(e) => setData({ ...data, productName: e.target.value })}
                      className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      소비자 질문형 메인 헤드카피 (줄바꿈 가능)
                    </label>
                    <textarea
                      rows={2}
                      value={data.hookHeadline}
                      onChange={(e) => setData({ ...data, hookHeadline: e.target.value })}
                      className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      명확한 해결책 서브카피
                    </label>
                    <textarea
                      rows={2}
                      value={data.hookSubhead}
                      onChange={(e) => setData({ ...data, hookSubhead: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      메인 대표 히어로 이미지
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={data.heroImage}
                        onChange={(e) => setData({ ...data, heroImage: e.target.value })}
                        placeholder="이미지 URL 입력"
                        className="flex-1 text-xs p-2 rounded-xl border border-slate-200"
                      />
                      <button
                        type="button"
                        onClick={() => triggerUpload('hero')}
                        className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 shrink-0"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        사진 업로드
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 섹션 2: 소비자의 3대 고충 (Pain Points) */}
            <div className="p-4">
              <button
                type="button"
                onClick={() => setExpandedSection(expandedSection === 'pain' ? '' : 'pain')}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-amber-100 text-amber-600 font-bold text-xs flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    기존 제품에 겪던 3대 불편함 (공감대 극대화)
                  </span>
                </div>
                {expandedSection === 'pain' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {expandedSection === 'pain' && (
                <div className="mt-3.5 space-y-3 pt-2">
                  {data.painPoints.map((p, idx) => (
                    <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                      <span className="text-[10px] font-bold text-red-500 block mb-1">
                        고객 빡침 포인트 #{idx + 1}
                      </span>
                      <input
                        type="text"
                        value={p.title}
                        onChange={(e) => {
                          const next = [...data.painPoints];
                          next[idx].title = e.target.value;
                          setData({ ...data, painPoints: next });
                        }}
                        className="w-full text-xs font-bold p-1.5 rounded-lg border border-slate-200 mb-1 bg-white"
                        placeholder="불편함 제목"
                      />
                      <textarea
                        rows={1}
                        value={p.desc}
                        onChange={(e) => {
                          const next = [...data.painPoints];
                          next[idx].desc = e.target.value;
                          setData({ ...data, painPoints: next });
                        }}
                        className="w-full text-[11px] p-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="상세 설명"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 섹션 3: 차별점 3가지 (USP Points) */}
            <div className="p-4">
              <button
                type="button"
                onClick={() => setExpandedSection(expandedSection === 'usp' ? '' : 'usp')}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center">
                    3
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    우리 제품만의 3대 압도적 차별점 (USP)
                  </span>
                </div>
                {expandedSection === 'usp' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {expandedSection === 'usp' && (
                <div className="mt-3.5 space-y-3 pt-2">
                  {data.uspList.map((u, idx) => (
                    <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold text-blue-600">{u.tag}</span>
                        <button
                          type="button"
                          onClick={() => triggerUpload(idx)}
                          className="text-[10px] font-semibold text-slate-600 hover:text-blue-600 flex items-center gap-0.5"
                        >
                          <Upload className="w-3 h-3" />
                          사진 교체
                        </button>
                      </div>
                      <input
                        type="text"
                        value={u.title}
                        onChange={(e) => {
                          const next = [...data.uspList];
                          next[idx].title = e.target.value;
                          setData({ ...data, uspList: next });
                        }}
                        className="w-full text-xs font-bold p-1.5 rounded-lg border border-slate-200 mb-1 bg-white"
                        placeholder="특장점 제목"
                      />
                      <textarea
                        rows={2}
                        value={u.desc}
                        onChange={(e) => {
                          const next = [...data.uspList];
                          next[idx].desc = e.target.value;
                          setData({ ...data, uspList: next });
                        }}
                        className="w-full text-[11px] p-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="특장점 설명"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 섹션 4: 타사 vs 당사 비교표 */}
            <div className="p-4">
              <button
                type="button"
                onClick={() => setExpandedSection(expandedSection === 'comp' ? '' : 'comp')}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-600 font-bold text-xs flex items-center justify-center">
                    4
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    타사 vs 당사 1:1 비교표 (구매 확신)
                  </span>
                </div>
                {expandedSection === 'comp' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {expandedSection === 'comp' && (
                <div className="mt-3.5 space-y-2 pt-2">
                  {data.comparison.map((c, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-1.5 text-[10px]">
                      <input
                        type="text"
                        value={c.feature}
                        onChange={(e) => {
                          const next = [...data.comparison];
                          next[idx].feature = e.target.value;
                          setData({ ...data, comparison: next });
                        }}
                        className="p-1.5 bg-slate-50 border rounded font-semibold"
                        placeholder="비교 항목"
                      />
                      <input
                        type="text"
                        value={c.competitor}
                        onChange={(e) => {
                          const next = [...data.comparison];
                          next[idx].competitor = e.target.value;
                          setData({ ...data, comparison: next });
                        }}
                        className="p-1.5 bg-red-50/50 border border-red-200 rounded text-red-700"
                        placeholder="일반 타사"
                      />
                      <input
                        type="text"
                        value={c.ours}
                        onChange={(e) => {
                          const next = [...data.comparison];
                          next[idx].ours = e.target.value;
                          setData({ ...data, comparison: next });
                        }}
                        className="p-1.5 bg-blue-50/50 border border-blue-200 rounded text-blue-700 font-bold"
                        placeholder="우리 제품"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 섹션 5: 보증 & 환불 약속 */}
            <div className="p-4">
              <button
                type="button"
                onClick={() => setExpandedSection(expandedSection === 'guarantee' ? '' : 'guarantee')}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-purple-100 text-purple-600 font-bold text-xs flex items-center justify-center">
                    5
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    반품/환불 무제한 보증제 (구매 저항 0%)
                  </span>
                </div>
                {expandedSection === 'guarantee' ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {expandedSection === 'guarantee' && (
                <div className="mt-3.5 space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-bold text-slate-600">
                      무료 체험/환불 보증 일수:
                    </label>
                    <select
                      value={data.guaranteeDays}
                      onChange={(e) =>
                        setData({ ...data, guaranteeDays: parseInt(e.target.value, 10) })
                      }
                      className="text-xs font-bold p-1.5 rounded-lg border border-slate-200 bg-white"
                    >
                      <option value={7}>7일 무조건 환불</option>
                      <option value={14}>14일 무조건 환불</option>
                      <option value={30}>30일 불만족 100% 환불 (추천)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================
            우측: 쿠팡 실시간 모바일 렌더링 뷰어 (7 cols)
           ======================================================== */}
        <div
          className={`lg:col-span-7 flex flex-col items-center ${
            activeTab === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* 뷰어 안내 배너 */}
          <div className="w-full max-w-[420px] mb-3 flex items-center justify-between text-[11px] text-slate-500 font-medium px-2">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              쿠팡 앱 실시간 렌더링 미리보기
            </span>
            <span className="text-slate-400">
              {viewMode === 'mobile' ? '390px 스마트폰' : '860px 표준 규격'}
            </span>
          </div>

          {/* 쿠팡 모바일 프레임 */}
          <div
            className={`bg-white shadow-2xl rounded-[32px] border-[6px] border-slate-800 overflow-hidden transition-all duration-300 w-full ${
              viewMode === 'mobile' ? 'max-w-[390px]' : 'max-w-[680px]'
            }`}
          >
            {/* 스마트폰 상단 노치 바 */}
            <div className="bg-slate-800 text-white text-[10px] px-6 py-1.5 flex items-center justify-between font-mono">
              <span>9:41</span>
              <div className="w-16 h-3 bg-black rounded-full" />
              <span>5G 100%</span>
            </div>

            {/* 실제 쿠팡 상세페이지 본문 캔버스 */}
            <div className="bg-white text-slate-900 text-left selection:bg-blue-100">
              {/* [SECTION 1] 3초 시선 강탈 인트로 */}
              <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 via-white to-white text-center border-b border-slate-100">
                {/* 상단 뱃지 */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border mb-4 shadow-2xs bg-red-50 text-red-600 border-red-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{data.badge}</span>
                </div>

                {/* 질문형 메인 훅 카피 */}
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug tracking-tight mb-3 whitespace-pre-line">
                  {data.hookHeadline}
                </h2>

                {/* 해결책 서브카피 */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium mb-6 whitespace-pre-line">
                  {data.hookSubhead}
                </p>

                {/* 대표 상품 히어로 컷 */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 aspect-square bg-slate-100 group">
                  <img
                    src={data.heroImage}
                    alt={data.productName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                    <Eye className="w-3 h-3 text-amber-400" />
                    <span>실물 촬영 100%</span>
                  </div>
                </div>
              </div>

              {/* [SECTION 2] 소비자의 3대 고충 & 공감대 형성 */}
              <div className="p-6 sm:p-8 bg-[#FFF8F8] border-b border-red-100 text-left">
                <div className="text-center mb-5">
                  <span className="text-[11px] font-extrabold text-red-600 tracking-wider uppercase block mb-1">
                    REAL PAIN POINTS
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    혹시 이런 경험으로 속 끓이셨나요?
                  </h3>
                </div>

                <div className="space-y-3">
                  {data.painPoints.map((p, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3.5 rounded-xl border border-red-200/60 shadow-2xs flex items-start gap-3"
                    >
                      <div className="w-7 h-7 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-black text-xs shrink-0 mt-0.5">
                        <XCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <strong className="block text-xs font-bold text-slate-900 mb-0.5">
                          {p.title}
                        </strong>
                        <p className="text-[11px] text-slate-500 leading-snug">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 text-center p-3 rounded-xl bg-red-600 text-white font-bold text-xs shadow-sm">
                  👇 그래서 저희가 직접 만들었습니다!
                </div>
              </div>

              {/* [SECTION 3] 3대 핵심 특장점 (USP 3단 콤보) */}
              <div className="p-6 sm:p-8 space-y-8 border-b border-slate-100">
                <div className="text-center">
                  <span className="text-[11px] font-extrabold text-blue-600 tracking-wider uppercase block mb-1">
                    WHY CHOOSE US
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    {data.productName}만의 3대 비결
                  </h3>
                </div>

                {data.uspList.map((u, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-600 text-white">
                        {u.tag}
                      </span>
                      <h4 className="text-sm sm:text-base font-black text-slate-900">
                        {u.title}
                      </h4>
                    </div>

                    <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100 aspect-video bg-slate-100">
                      <img
                        src={u.image}
                        alt={u.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                      {u.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* [SECTION 4] 타사 vs 당사 1:1 비교표 (결정적 구매 전환) */}
              <div className="p-6 sm:p-8 bg-slate-50 border-b border-slate-200/80">
                <div className="text-center mb-5">
                  <span className="text-[11px] font-extrabold text-slate-500 tracking-wider uppercase block mb-1">
                    CHECK THE DIFFERENCE
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    저가형 일반 제품과 꼭 비교해 보세요
                  </h3>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-xs">
                  <div className="grid grid-cols-3 bg-slate-100 p-2.5 font-bold text-center border-b border-slate-200 text-[11px]">
                    <span className="text-slate-500">비교 항목</span>
                    <span className="text-red-500">일반 저가형</span>
                    <span className="text-blue-600">당사 제품</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {data.comparison.map((c, idx) => (
                      <div key={idx} className="grid grid-cols-3 p-3 items-center text-center text-[11px]">
                        <span className="font-bold text-slate-700">{c.feature}</span>
                        <span className="text-slate-400 flex items-center justify-center gap-1">
                          <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                          <span className="truncate">{c.competitor}</span>
                        </span>
                        <span className="font-bold text-blue-700 bg-blue-50/80 py-1 px-1.5 rounded-md flex items-center justify-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span>{c.ours}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* [SECTION 5] 실사용자 생생 리뷰 & 평점 */}
              <div className="p-6 sm:p-8 border-b border-slate-100">
                <div className="text-center mb-5">
                  <div className="flex items-center justify-center gap-1 text-amber-400 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                    <span className="text-xs font-black text-slate-900 ml-1">4.9 / 5.0</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    실제 구매 고객님들의 솔직 후기
                  </h3>
                </div>

                <div className="space-y-3">
                  {data.reviews.map((r, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs text-left"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-slate-800">{r.name}</span>
                        <div className="flex text-amber-400">
                          {[...Array(r.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <strong className="block text-xs font-bold text-slate-900 mb-1">
                        "{r.title}"
                      </strong>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* [SECTION 6] 제품 스펙 & 안심 인증 */}
              <div className="p-6 sm:p-8 bg-slate-50 border-b border-slate-200/80 text-left">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  상세 제품 규격 및 인증 안내
                </h4>
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-2 text-[11px]">
                  {data.specs.map((s, idx) => (
                    <div key={idx} className="flex justify-between py-1 border-b border-slate-100 last:border-0">
                      <span className="text-slate-500 font-medium">{s.label}</span>
                      <span className="text-slate-800 font-bold">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* [SECTION 7] 리스크 제로: 100% 무조건 환불 보증 배너 */}
              <div className="p-6 sm:p-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-center">
                <ShieldCheck className="w-10 h-10 mx-auto text-amber-300 mb-2" />
                <h3 className="text-lg font-black tracking-tight mb-1">
                  품질에 자신 없었다면 시작도 안 했습니다
                </h3>
                <p className="text-xs text-blue-100 mb-4 leading-relaxed">
                  받아보시고 마음에 안 드시면 <br />
                  <strong className="text-amber-300 underline font-bold">
                    {data.guaranteeDays}일 이내 100% 전액 환불
                  </strong>
                  을 약속드립니다.
                </p>
                <div className="bg-white/10 backdrop-blur-xs py-2 px-4 rounded-xl text-[11px] font-semibold border border-white/20 inline-block">
                  반품 배송비도 저희가 부담합니다 (제품 결함 시)
                </div>
              </div>

              {/* 하단 고정 구매 유도 바 시뮬레이션 */}
              <div className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[10px] text-slate-400 block line-through">29,900원</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-red-600 font-black text-sm">43%</span>
                    <span className="text-slate-900 font-black text-base">16,900원</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/25 cursor-pointer"
                >
                  🚀 로켓배송 구매하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
