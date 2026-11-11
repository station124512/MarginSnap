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
  Layers,
  Eye,
  ChevronDown,
  ChevronUp,
  Gem,
  Award,
  Gift,
  Heart
} from 'lucide-react';

// 프리셋 데이터 (카테고리별 검증된 고전환율 문구 및 구조)
const PRESETS = {
  SILVER_JEWELRY: {
    categoryName: '💍 92.5 실버 주얼리',
    badge: '법정 순은 92.5% 보증 · 무알러지 안심',
    productName: '데일리 925 법정 순은 쇄골 실버 목걸이 (선물 패키지 증정)',
    hookHeadline: '유행을 좇지 않아도,\n매일 아침 가장 먼저 손이 가는 단정한 빛.',
    hookSubhead: '도금 벗겨짐과 붉은 알러지 걱정 없이.\n92.5% 법정 순은 본연의 맑고 우아한 빛을 쇄골 위에 얹으세요.',
    heroImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    painPoints: [
      {
        title: '며칠 착용하면 붉게 올라오는 쇠독 & 간지러움',
        desc: '저가형 도금 악세사리의 니켈/납 성분으로 인한 민감 피부 트러블'
      },
      {
        title: '물 조금 닿았다고 누렇게 벗겨지는 가짜 은도금',
        desc: '속은 구리나 신주 쇠로 채우고 겉만 얇게 도금하여 금방 변색되는 저품질 체인'
      },
      {
        title: '선물하기 부끄러운 비닐 포장과 쉽게 뚝 끊어지는 체인',
        desc: '성의 없어 보이는 지퍼백 포장과 얇아서 쉽게 끊어지는 불안한 마감'
      }
    ],
    uspList: [
      {
        tag: 'ESSENCE 01',
        title: '변치 않는 순수함, 공인 검증 92.5% 스털링 실버',
        desc: '단순 도금이 아닌 체인 전체가 법정 순은 92.5%로 제작되어 피부 자극이 없으며, 고유의 ‘S925’ 정품 각인이 선명하게 새겨져 있습니다.',
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
      },
      {
        tag: 'ESSENCE 02',
        title: '3중 로듐 백금 코팅으로 맑은 광채와 변색 방지',
        desc: '순은 고유의 변색 취약점을 보완하기 위해 명품 주얼리에 쓰이는 백금(로듐) 3중 하이폴리싱 코팅을 더해 변함없는 은은한 빛을 유지합니다.',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'
      },
      {
        tag: 'ESSENCE 03',
        title: '쇄골을 가장 슬림하게 살려주는 40cm + 5cm 여유 체인',
        desc: '단독 착용은 물론 셔츠, 브이넥, 니트 어떤 넥라인에도 자연스럽게 어우러지도록 길이 조절이 가능한 5cm 익스텐션 체인을 기본 적용했습니다.',
        image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80'
      }
    ],
    comparison: [
      { feature: '소재 및 함량', competitor: '저가 황동/신주 겉만 도금', ours: '전체 법정 순은 92.5% (S925 각인)' },
      { feature: '피부 알러지', competitor: '니켈 성분으로 가려움 유발', ours: '피부 무자극 검증 (민감 피부 안심)' },
      { feature: '체인 내구성', competitor: '얇은 와이어 땜으로 쉽게 끊김', ours: '고밀도 정밀 레이저 땜 가공' },
      { feature: '패키지 구성', competitor: '단순 OPP 비닐 포장', ours: '리본 하드케이스 + 보증서 + 광택천 증정' }
    ],
    reviews: [
      {
        name: '정*진 (20대 직장인)',
        rating: 5,
        title: '샤워할 때도 안 빼고 한 달째 문신템으로 차고 있어요',
        comment: '피부가 엄청 예민해서 백화점 은목걸이도 알러지 날 때가 있었는데 이건 간지러움 1도 없어요! 반짝임도 과하지 않고 쇄골 라인이 너무 여리여리해 보입니다.'
      },
      {
        name: '최*우 (선물 구매자)',
        rating: 5,
        title: '선물 패키지가 생각보다 너무 고급스러워서 놀랐습니다',
        comment: '여자친구 100일 기념으로 샀는데 쇼핑백이랑 보증서, 리본 케이스까지 완벽해서 백화점에서 산 줄 알더라고요. 가성비 최고입니다.'
      }
    ],
    specs: [
      { label: '제품명', value: '클래식 925 법정순은 데일리 실버 목걸이' },
      { label: '소재', value: '스털링 실버 92.5% (Sterling Silver 925) + 백금 로듐 코팅' },
      { label: '체인 길이', value: '40cm + 5cm (여유 체인 일체형 / 총 45cm)' },
      { label: '중량 / 색상', value: '약 1.8g / 퓨어 실버 (Pure Silver)' },
      { label: '패키지 구성', value: '목걸이 본품 + 프리미엄 리본 케이스 + 정품 보증서 + 전용 광택천' }
    ],
    faqs: [
      { q: '물이나 땀이 닿아도 괜찮나요? 샤워할 때 착용 가능한가요?', a: '법정 순은 92.5% 소재로 샤워나 일상생활 중 착용하셔도 무방합니다. 다만 온천이나 바닷물, 향수 등에 노출되었을 때는 동봉된 전용 실버 광택천으로 닦아 보관해 주시면 오래도록 본연의 빛을 유지합니다.' },
      { q: '진짜 순은 925가 맞나요?', a: '네, 한국귀금속보석감정원의 성분 검사를 통과한 정품 92.5% 법정 순은 제품입니다. 잠금 고리 부분에 공식 S925 각인이 선명하게 새겨져 있으며, 정품 보증서가 동봉됩니다.' }
    ],
    guaranteeDays: 14,
    accentColor: 'silver',
    themeStyle: 'luxury'
  },
  LIVING: {
    categoryName: '🧹 생활/주방용품',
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
    accentColor: 'blue',
    themeStyle: 'standard'
  },
  DIGITAL: {
    categoryName: '🖱️ 디지털/가전',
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
    accentColor: 'orange',
    themeStyle: 'standard'
  }
};

export default function CoupangDetailBuilderPage() {
  const navigate = useNavigate();
  const [categoryKey, setCategoryKey] = useState<'SILVER_JEWELRY' | 'LIVING' | 'DIGITAL'>('SILVER_JEWELRY');
  const [data, setData] = useState(PRESETS.SILVER_JEWELRY);
  const [viewMode, setViewMode] = useState<'mobile' | 'full'>('mobile');
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('preview');
  const [copied, setCopied] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string>('hook');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentTargetImgRef = useRef<'hero' | number>('hero');

  // 카테고리 프리셋 변경
  const handlePresetChange = (key: 'SILVER_JEWELRY' | 'LIVING' | 'DIGITAL') => {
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
[쿠팡 고전환율 상세페이지 구성안 - ${data.productName}]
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

  const [htmlCopied, setHtmlCopied] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  // 쿠팡 에디터 직결용 860px 표준 인라인 HTML 생성
  const generateCoupangHtml = () => {
    return `<!-- 쿠팡 윙 상세설명 HTML (가로 860px 모바일 최적화) -->
<div style="max-width:860px;margin:0 auto;font-family:-apple-system,BlinkMacSystemFont,'Malgun Gothic',sans-serif;color:#1e293b;background-color:#FAF8F5;padding:24px 16px;box-sizing:border-box;">
  
  <!-- [SECTION 1] 인트로 & 헤드라인 -->
  <div style="text-align:center;padding:32px 16px;background:#ffffff;border-radius:24px;margin-bottom:20px;border:1px solid #e2e8f0;">
    <span style="display:inline-block;padding:6px 14px;border-radius:20px;background:#f1f5f9;color:#334155;font-size:12px;font-weight:bold;margin-bottom:16px;">
      ✨ ${data.badge}
    </span>
    <h1 style="font-size:24px;line-height:1.4;margin:0 0 12px;font-weight:800;color:#0f172a;">
      ${data.hookHeadline.replace(/\n/g, '<br>')}
    </h1>
    <p style="font-size:14px;line-height:1.6;color:#64748b;margin:0 0 24px;">
      ${data.hookSubhead.replace(/\n/g, '<br>')}
    </p>
    <div style="border-radius:16px;overflow:hidden;margin-bottom:16px;">
      <img src="${data.heroImage}" alt="${data.productName}" style="width:100%;max-width:100%;display:block;border-radius:16px;" />
    </div>
    <div style="background:#fffbeb;border:1px solid #fde68a;padding:12px 16px;border-radius:12px;font-size:13px;color:#92400e;text-align:left;">
      🎁 <strong>[선물 패키지 무료 증정]</strong> 리본 하드케이스 & 보증서 & 광택천 전원 기본 증정
    </div>
  </div>

  <!-- [SECTION 2] 소비자의 3대 고충 -->
  <div style="background:#ffffff;padding:28px 16px;border-radius:24px;margin-bottom:20px;border:1px solid #e2e8f0;">
    <h3 style="font-size:18px;font-weight:800;text-align:center;margin:0 0 16px;color:#0f172a;">
      혹시 이런 아쉬움 때문에 망설이셨나요?
    </h3>
    ${data.painPoints.map((p, idx) => `
    <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:14px;border-radius:12px;margin-bottom:10px;">
      <strong style="display:block;font-size:14px;color:#0f172a;margin-bottom:4px;">❌ 0${idx + 1}. ${p.title}</strong>
      <span style="font-size:12px;color:#64748b;line-height:1.5;">${p.desc}</span>
    </div>
    `).join('')}
  </div>

  <!-- [SECTION 3] 3대 핵심 특장점 -->
  <div style="background:#ffffff;padding:28px 16px;border-radius:24px;margin-bottom:20px;border:1px solid #e2e8f0;">
    <h3 style="font-size:18px;font-weight:800;text-align:center;margin:0 0 24px;color:#0f172a;">
      오래도록 곁에 머무는 세 가지 이유
    </h3>
    ${data.uspList.map((u) => `
    <div style="margin-bottom:28px;">
      <span style="display:inline-block;padding:4px 10px;background:#0f172a;color:#ffffff;border-radius:6px;font-size:11px;font-weight:bold;margin-bottom:8px;">${u.tag}</span>
      <h4 style="font-size:16px;font-weight:800;margin:0 0 12px;color:#0f172a;">${u.title}</h4>
      <div style="border-radius:14px;overflow:hidden;margin-bottom:10px;">
        <img src="${u.image}" alt="${u.title}" style="width:100%;display:block;border-radius:14px;" />
      </div>
      <p style="font-size:13px;line-height:1.6;color:#475569;margin:0;background:#f8fafc;padding:12px;border-radius:10px;">${u.desc}</p>
    </div>
    `).join('')}
  </div>

  <!-- [SECTION 4] 비교표 -->
  <div style="background:#ffffff;padding:28px 16px;border-radius:24px;margin-bottom:20px;border:1px solid #e2e8f0;">
    <h3 style="font-size:18px;font-weight:800;text-align:center;margin:0 0 16px;color:#0f172a;">
      일반 저가 도금 제품과 꼭 비교해 보세요
    </h3>
    <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:center;">
      <thead>
        <tr style="background:#f1f5f9;color:#475569;">
          <th style="padding:10px;border-bottom:1px solid #e2e8f0;">비교 항목</th>
          <th style="padding:10px;border-bottom:1px solid #e2e8f0;color:#94a3b8;">일반 도금품</th>
          <th style="padding:10px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-weight:bold;">당사 법정순은</th>
        </tr>
      </thead>
      <tbody>
        ${data.comparison.map(c => `
        <tr style="border-bottom:1px solid #f1f5f9;">
          <td style="padding:12px 6px;font-weight:bold;color:#334155;">${c.feature}</td>
          <td style="padding:12px 6px;color:#94a3b8;">${c.competitor}</td>
          <td style="padding:12px 6px;color:#059669;font-weight:bold;background:#ecfdf5;">${c.ours}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
  </div>

  <!-- [SECTION 5] 안심 보증제 -->
  <div style="background:#0f172a;color:#ffffff;padding:28px 16px;border-radius:24px;text-align:center;">
    <h3 style="font-size:18px;font-weight:800;margin:0 0 8px;color:#f8fafc;">
      ${data.guaranteeDays}일 100% 무조건 환불 보장제
    </h3>
    <p style="font-size:13px;color:#cbd5e1;line-height:1.6;margin:0 0 12px;">
      착용 전 단순 변심이라도 100% 환불을 약속드립니다.<br>
      품질보증서 동봉 & 1년 무상 A/S 지원
    </p>
  </div>
</div>`;
  };

  const copyCoupangHtml = () => {
    const html = generateCoupangHtml();
    navigator.clipboard.writeText(html);
    setHtmlCopied(true);
    setTimeout(() => setHtmlCopied(false), 2500);
  };

  const isLuxury = data.themeStyle === 'luxury';

  const isVideoUrl = (url?: string) => {
    if (!url) return false;
    if (url.startsWith('data:video/')) return true;
    return /\.(mp4|webm|mov)(\?.*)?$/i.test(url);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans">
      {/* 숨겨진 파일 인풋 (이미지 + 동영상 MP4/MOV/GIF 전면 지원) */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept="image/*,video/mp4,video/webm,video/quicktime,image/gif"
        className="hidden"
      />

      {/* 1. 최상단 네비게이션 헤더 */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-2xs px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-stone-900 to-slate-700 flex items-center justify-center text-white font-black text-base shadow-sm">
            ✨
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-slate-900 tracking-tight">
                쿠팡 상세페이지 빌더
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                무던하지만 고급진 콰이어트 럭셔리
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              92.5 법정 순은 주얼리 맞춤형 감성 톤앤매너 완비
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* 뷰 모드 토글 */}
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${viewMode === 'mobile'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">모바일(390px)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${viewMode === 'full'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">쿠팡표준(860px)</span>
            </button>
          </div>

          {/* 쿠팡 윙 등록 가이드 모달 트리거 */}
          <button
            type="button"
            onClick={() => setShowGuideModal(true)}
            className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300 shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>📖</span>
            <span className="hidden sm:inline">쿠팡 등록 가이드</span>
          </button>

          {/* 쿠팡 전용 HTML 복사 버튼 */}
          <button
            type="button"
            onClick={copyCoupangHtml}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            title="쿠팡 윙 에디터 HTML 모드에 바로 붙여넣는 코드"
          >
            {htmlCopied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{htmlCopied ? 'HTML 복사됨!' : '쿠팡 HTML 복사'}</span>
          </button>

          {/* 텍스트 기획안 복사 버튼 */}
          <button
            type="button"
            onClick={copyDetailText}
            className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{copied ? '복사 완료!' : '문구 복사'}</span>
          </button>

          {/* 브라우저 인쇄/PDF 저장 */}
          <button
            type="button"
            onClick={() => window.print()}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-all cursor-pointer hidden lg:flex items-center gap-1"
            title="상세페이지 전체를 PDF/이미지로 인쇄 및 저장"
          >
            <span>🖨️ PDF저장</span>
          </button>

          {/* 마진 계산기 이동 */}
          <button
            type="button"
            onClick={() => navigate('/margin')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold border border-slate-200 transition-all cursor-pointer hidden md:flex items-center gap-1"
          >
            <span>마진 계산기</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </header>

      {/* 모바일 탭 스위처 */}
      <div className="lg:hidden flex border-b border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${activeTab === 'preview'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-slate-500'
            }`}
        >
          📱 쿠팡 실시간 미리보기
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${activeTab === 'edit'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-slate-500'
            }`}
        >
          ✏️ 텍스트 & 사진 수정하기
        </button>
      </div>

      {/* 2. 메인 워크스페이스 그리드 */}
      <div className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 items-start">
        {/* ========================================================
            좌측: 실시간 에디터 패널 (5 cols, sticky 고정)
           ======================================================== */}
        <div
          className={`lg:col-span-5 space-y-4 lg:sticky lg:top-16 lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto pr-1 ${activeTab === 'edit' ? 'block' : 'hidden lg:block'
            }`}
        >
          {/* 상단 프리셋 선택 카드 */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-stone-800" />
                카테고리 원클릭 프리셋
              </span>
              <span className="text-[11px] text-amber-600 font-bold">💍 실버주얼리 탑재</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handlePresetChange('SILVER_JEWELRY')}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${categoryKey === 'SILVER_JEWELRY'
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
              >
                <span className="block text-sm mb-0.5">💍 925 은목걸이</span>
                <span className="block text-[10px] opacity-75 font-normal">
                  고급 콰이어트 럭셔리
                </span>
              </button>

              <button
                type="button"
                onClick={() => handlePresetChange('LIVING')}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${categoryKey === 'LIVING'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-700 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
              >
                <span className="block text-sm mb-0.5">🧹 생활/주방</span>
                <span className="block text-[10px] text-slate-500 font-normal">
                  실리콘 변기솔
                </span>
              </button>

              <button
                type="button"
                onClick={() => handlePresetChange('DIGITAL')}
                className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${categoryKey === 'DIGITAL'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-700 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
              >
                <span className="block text-sm mb-0.5">🖱️ 디지털</span>
                <span className="block text-[10px] text-slate-500 font-normal">
                  무소음 마우스
                </span>
              </button>
            </div>
          </div>

          {/* 사진 & 동영상(MP4/GIF) 원클릭 빠른 교체 센터 */}
          <div className="bg-white rounded-2xl p-4 border-2 border-amber-300 shadow-xs bg-gradient-to-b from-amber-50/50 via-white to-white">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-stone-900 text-white flex items-center justify-center text-xs font-black shadow-2xs">
                  🎬
                </span>
                <div>
                  <h4 className="text-xs font-black text-slate-900 leading-tight">
                    사진 & 동영상 4구역 원클릭 교체
                  </h4>
                  <span className="text-[10px] text-amber-700 font-semibold">
                    사진(JPG/PNG), 움짤(GIF), 실물 영상(MP4/MOV) 모두 지원
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {/* 1. 메인 컷 */}
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-600 block">
                      ① 메인 대표 컷
                    </span>
                    {isVideoUrl(data.heroImage) && (
                      <span className="text-[9px] font-bold bg-red-100 text-red-600 px-1.5 py-0.2 rounded">
                        동영상
                      </span>
                    )}
                  </div>
                  <div className="w-full aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white mb-2 relative group">
                    {isVideoUrl(data.heroImage) ? (
                      <video
                        src={data.heroImage}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={data.heroImage}
                        alt="메인 컷"
                        onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'; }}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => triggerUpload('hero')}
                  className="w-full py-1.5 px-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs cursor-pointer transition-all active:scale-95"
                >
                  <Upload className="w-3 h-3 text-amber-300" />
                  <span>사진/영상 선택</span>
                </button>
              </div>

              {/* 2. 에센스 01 */}
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-600 block">
                      ② 특장점 01 컷
                    </span>
                    {isVideoUrl(data.uspList[0]?.image) && (
                      <span className="text-[9px] font-bold bg-red-100 text-red-600 px-1.5 py-0.2 rounded">
                        동영상
                      </span>
                    )}
                  </div>
                  <div className="w-full aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white mb-2 relative group">
                    {isVideoUrl(data.uspList[0]?.image) ? (
                      <video
                        src={data.uspList[0]?.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={data.uspList[0]?.image}
                        alt="특장점 01"
                        onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'; }}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => triggerUpload(0)}
                  className="w-full py-1.5 px-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs cursor-pointer transition-all active:scale-95"
                >
                  <Upload className="w-3 h-3 text-amber-300" />
                  <span>사진/영상 선택</span>
                </button>
              </div>

              {/* 3. 에센스 02 */}
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-600 block">
                      ③ 특장점 02 컷
                    </span>
                    {isVideoUrl(data.uspList[1]?.image) && (
                      <span className="text-[9px] font-bold bg-red-100 text-red-600 px-1.5 py-0.2 rounded">
                        동영상
                      </span>
                    )}
                  </div>
                  <div className="w-full aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white mb-2 relative group">
                    {isVideoUrl(data.uspList[1]?.image) ? (
                      <video
                        src={data.uspList[1]?.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={data.uspList[1]?.image}
                        alt="특장점 02"
                        onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80'; }}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => triggerUpload(1)}
                  className="w-full py-1.5 px-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs cursor-pointer transition-all active:scale-95"
                >
                  <Upload className="w-3 h-3 text-amber-300" />
                  <span>사진/영상 선택</span>
                </button>
              </div>

              {/* 4. 에센스 03 */}
              <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-600 block">
                      ④ 특장점 03 컷
                    </span>
                    {isVideoUrl(data.uspList[2]?.image) && (
                      <span className="text-[9px] font-bold bg-red-100 text-red-600 px-1.5 py-0.2 rounded">
                        동영상
                      </span>
                    )}
                  </div>
                  <div className="w-full aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white mb-2 relative group">
                    {isVideoUrl(data.uspList[2]?.image) ? (
                      <video
                        src={data.uspList[2]?.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={data.uspList[2]?.image}
                        alt="특장점 03"
                        onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80'; }}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => triggerUpload(2)}
                  className="w-full py-1.5 px-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs cursor-pointer transition-all active:scale-95"
                >
                  <Upload className="w-3 h-3 text-amber-300" />
                  <span>사진/영상 선택</span>
                </button>
              </div>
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
                  <span className="w-5 h-5 rounded-md bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center">
                    1
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    인트로 & 감성 헤드카피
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
                      className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-stone-900"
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
                      className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      감성 메인 헤드카피 (줄바꿈 가능)
                    </label>
                    <textarea
                      rows={2}
                      value={data.hookHeadline}
                      onChange={(e) => setData({ ...data, hookHeadline: e.target.value })}
                      className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      서브카피 (본질과 혜택)
                    </label>
                    <textarea
                      rows={2}
                      value={data.hookSubhead}
                      onChange={(e) => setData({ ...data, hookSubhead: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      대표 히어로 이미지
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
                        className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold flex items-center gap-1 shrink-0"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        사진 업로드
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 섹션 2: 소비자의 고충 (Pain Points) */}
            <div className="p-4">
              <button
                type="button"
                onClick={() => setExpandedSection(expandedSection === 'pain' ? '' : 'pain')}
                className="w-full flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    기존 악세사리의 3대 아쉬움 (알러지/변색/포장)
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
                      <span className="text-[10px] font-bold text-stone-600 block mb-1">
                        소비자 불편함 #{idx + 1}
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
                  <span className="w-5 h-5 rounded-md bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center">
                    3
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    우리 제품만의 3대 본질 (92.5% 순은, 3중 코팅, 핏)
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
                        <span className="text-[10px] font-bold text-stone-900">{u.tag}</span>
                        <button
                          type="button"
                          onClick={() => triggerUpload(idx)}
                          className="text-[10px] font-semibold text-slate-600 hover:text-stone-900 flex items-center gap-0.5"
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
                  <span className="w-5 h-5 rounded-md bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center">
                    4
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    저가형 도금 vs 법정순은 비교표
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
                        className="p-1.5 bg-stone-100 border border-stone-300 rounded text-stone-900 font-bold"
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
                  <span className="w-5 h-5 rounded-md bg-stone-100 text-stone-700 font-bold text-xs flex items-center justify-center">
                    5
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    안심 보증제 (14일 환불 & 평생 A/S)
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
                      <option value={14}>14일 무조건 환불 (주얼리 추천)</option>
                      <option value={30}>30일 불만족 100% 환불</option>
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
          className={`lg:col-span-7 flex flex-col items-center ${activeTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
        >
          {/* 뷰어 안내 배너 */}
          <div className="w-full max-w-[420px] mb-3 flex items-center justify-between text-[11px] text-slate-500 font-medium px-2">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              쿠팡 앱 실시간 렌더링 (Quiet Luxury Tone)
            </span>
            <span className="text-slate-400">
              {viewMode === 'mobile' ? '390px 스마트폰' : '860px 표준 규격'}
            </span>
          </div>

          {/* 쿠팡 모바일 프레임 */}
          <div
            className={`shadow-2xl rounded-[36px] border-[7px] border-slate-900 overflow-hidden transition-all duration-300 w-full ${isLuxury ? 'bg-[#FAF8F5]' : 'bg-white'
              } ${viewMode === 'mobile' ? 'max-w-[390px]' : 'max-w-[680px]'}`}
          >
            {/* 스마트폰 상단 노치 바 */}
            <div className="bg-slate-900 text-white text-[10px] px-6 py-1.5 flex items-center justify-between font-mono">
              <span>9:41</span>
              <div className="w-16 h-3 bg-black rounded-full" />
              <span>5G 100%</span>
            </div>

            {/* 실제 쿠팡 상세페이지 본문 캔버스 */}
            <div className={`text-left selection:bg-amber-100 ${isLuxury ? 'bg-[#FAF8F5] text-stone-900' : 'bg-white text-slate-900'}`}>

              {/* [SECTION 1] 3초 시선 강탈 인트로 (무던하지만 고급진 Quiet Luxury) */}
              <div className={`p-6 sm:p-9 text-center border-b ${isLuxury ? 'bg-[#FAF8F5] border-stone-200/60' : 'bg-gradient-to-b from-slate-50 to-white border-slate-100'}`}>
                {/* 상단 뱃지 */}
                <div className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold border mb-5 shadow-2xs ${isLuxury
                    ? 'bg-white text-stone-800 border-stone-300'
                    : 'bg-red-50 text-red-600 border-red-200'
                  }`}>
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>{data.badge}</span>
                </div>

                {/* 질문형 메인 훅 카피 (명조체 고급 톤) */}
                <h2 className={`text-xl sm:text-2xl font-normal leading-snug tracking-tight mb-3 whitespace-pre-line ${isLuxury ? 'font-serif text-stone-900' : 'font-black text-slate-900'}`}>
                  {data.hookHeadline}
                </h2>

                {/* 해결책 서브카피 */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal mb-7 whitespace-pre-line max-w-sm mx-auto">
                  {data.hookSubhead}
                </p>

                {/* 대표 상품 히어로 컷 (사진 or 동영상) */}
                <div className="relative rounded-2xl overflow-hidden shadow-md border border-stone-200/80 aspect-square bg-stone-100 group">
                  {isVideoUrl(data.heroImage) ? (
                    <video
                      src={data.heroImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <img
                      src={data.heroImage}
                      alt={data.productName}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  {/* 캔버스 위 실시간 사진/동영상 변경 버튼 */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    <button
                      type="button"
                      onClick={() => triggerUpload('hero')}
                      className="px-3 py-1.5 rounded-xl bg-stone-900/90 hover:bg-stone-900 text-white text-xs font-bold shadow-lg backdrop-blur-md flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105"
                      title="내 컴퓨터에서 사진/동영상(MP4) 변경"
                    >
                      <Upload className="w-3.5 h-3.5 text-amber-300" />
                      <span>{isVideoUrl(data.heroImage) ? '🎥 영상 변경' : '📷 사진/영상 변경'}</span>
                    </button>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] px-3 py-1 rounded-full font-medium flex items-center gap-1.5">
                    {isVideoUrl(data.heroImage) ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                        <span className="text-white font-bold tracking-wider">LIVE REAL VIDEO</span>
                      </>
                    ) : (
                      <>
                        <Gem className="w-3 h-3 text-amber-300" />
                        <span>92.5% 법정 순은 보증</span>
                      </>
                    )}
                  </div>
                </div>

                {/* 선물 패키지 무료 증정 안내 바 (전환율 핵심 치트키) */}
                <div className="mt-5 p-3 rounded-xl bg-white border border-stone-200/90 shadow-2xs flex items-center justify-between text-left">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-stone-900">
                        선물용 리본 하드케이스 & 쇼핑백 전원 증정
                      </span>
                      <span className="text-[10px] text-stone-500">
                        소중한 분께 바로 선물하실 수 있도록 정성껏 포장하여 발송됩니다.
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded-md shrink-0">
                    FREE 0원
                  </span>
                </div>
              </div>

              {/* [SECTION 2] 소비자의 3대 고충 & 공감대 형성 */}
              <div className={`p-6 sm:p-8 border-b text-left ${isLuxury ? 'bg-[#F5F2EB] border-stone-200/70' : 'bg-[#FFF8F8] border-red-100'}`}>
                <div className="text-center mb-5">
                  <span className={`text-[10px] font-bold tracking-widest uppercase block mb-1 ${isLuxury ? 'text-stone-500' : 'text-red-600'}`}>
                    DELICATE QUESTIONS
                  </span>
                  <h3 className={`text-base sm:text-lg font-bold ${isLuxury ? 'font-serif text-stone-900' : 'font-black text-slate-900'}`}>
                    이런 아쉬움 때문에 망설이셨나요?
                  </h3>
                </div>

                <div className="space-y-3">
                  {data.painPoints.map((p, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3.5 rounded-xl border border-stone-200/70 shadow-2xs flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        0{idx + 1}
                      </div>
                      <div>
                        <strong className="block text-xs font-bold text-stone-900 mb-0.5">
                          {p.title}
                        </strong>
                        <p className="text-[11px] text-stone-500 leading-snug">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 text-center p-3 rounded-xl bg-stone-900 text-white font-medium text-xs shadow-xs">
                  그래서 본질에만 집중하여 정직하게 제작했습니다.
                </div>
              </div>

              {/* [SECTION 3] 3대 핵심 특장점 (USP 3단 콤보) */}
              <div className="p-6 sm:p-8 space-y-8 border-b border-stone-200/60 bg-white">
                <div className="text-center">
                  <span className="text-[10px] font-bold text-stone-400 tracking-widest uppercase block mb-1">
                    TIMELESS CRAFT
                  </span>
                  <h3 className="text-lg sm:text-xl font-normal font-serif text-stone-900">
                    오래도록 곁에 머무는 세 가지 이유
                  </h3>
                </div>

                {data.uspList.map((u, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-800 border border-stone-200">
                        {u.tag}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-stone-900">
                        {u.title}
                      </h4>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden shadow-sm border border-stone-200/70 aspect-video bg-stone-100 group">
                      {isVideoUrl(u.image) ? (
                        <video
                          src={u.image}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={u.image}
                          alt={u.title}
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80';
                          }}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {/* 캔버스 위 실시간 사진/동영상 변경 버튼 */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1 z-10">
                        <button
                          type="button"
                          onClick={() => triggerUpload(idx)}
                          className="px-2.5 py-1.5 rounded-lg bg-stone-900/90 hover:bg-stone-900 text-white text-[11px] font-bold shadow-md backdrop-blur-md flex items-center gap-1 cursor-pointer transition-all hover:scale-105"
                          title="내 컴퓨터에서 사진/동영상(MP4) 변경"
                        >
                          <Upload className="w-3 h-3 text-amber-300" />
                          <span>{isVideoUrl(u.image) ? '🎥 영상 변경' : '📷 사진/영상 변경'}</span>
                        </button>
                      </div>
                      {isVideoUrl(u.image) && (
                        <div className="absolute bottom-2.5 left-2.5 bg-black/75 text-white text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                          <span>LIVE VIDEO</span>
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed font-normal bg-[#FAF9F6] p-3.5 rounded-xl border border-stone-200/60">
                      {u.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* [SECTION 4] 타사 vs 당사 1:1 비교표 */}
              <div className="p-6 sm:p-8 bg-[#FAF8F5] border-b border-stone-200/80">
                <div className="text-center mb-5">
                  <span className="text-[10px] font-bold text-stone-400 tracking-widest uppercase block mb-1">
                    CHECK THE QUALITY
                  </span>
                  <h3 className="text-base sm:text-lg font-normal font-serif text-stone-900">
                    저가 도금 제품과 꼭 비교해 보세요
                  </h3>
                </div>

                <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden text-xs">
                  <div className="grid grid-cols-3 bg-stone-100/70 p-2.5 font-bold text-center border-b border-stone-200 text-[11px]">
                    <span className="text-stone-500">비교 기준</span>
                    <span className="text-stone-400">일반 도금품</span>
                    <span className="text-stone-900">당사 법정순은</span>
                  </div>

                  <div className="divide-y divide-stone-100">
                    {data.comparison.map((c, idx) => (
                      <div key={idx} className="grid grid-cols-3 p-3 items-center text-center text-[11px]">
                        <span className="font-semibold text-stone-700">{c.feature}</span>
                        <span className="text-stone-400 flex items-center justify-center gap-1">
                          <XCircle className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                          <span className="truncate">{c.competitor}</span>
                        </span>
                        <span className="font-bold text-stone-900 bg-stone-100 py-1 px-1.5 rounded-md flex items-center justify-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{c.ours}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* [SECTION 5] 실사용자 생생 리뷰 & 평점 */}
              <div className="p-6 sm:p-8 border-b border-stone-200/60 bg-white">
                <div className="text-center mb-5">
                  <div className="flex items-center justify-center gap-1 text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                    <span className="text-xs font-bold text-stone-900 ml-1">4.9 / 5.0</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-normal font-serif text-stone-900">
                    함께한 분들의 진솔한 기록
                  </h3>
                </div>

                <div className="space-y-3">
                  {data.reviews.map((r, idx) => (
                    <div
                      key={idx}
                      className="bg-[#FAF8F5] p-4 rounded-xl border border-stone-200/70 text-left"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-stone-800">{r.name}</span>
                        <div className="flex text-amber-400">
                          {[...Array(r.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>
                      <strong className="block text-xs font-bold text-stone-900 mb-1">
                        "{r.title}"
                      </strong>
                      <p className="text-[11px] text-stone-600 leading-relaxed font-normal">{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* [SECTION 6] 제품 스펙 & 안심 인증 */}
              <div className="p-6 sm:p-8 bg-[#FAF8F5] border-b border-stone-200/80 text-left">
                <h4 className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-3">
                  SPECIFICATION & DETAIL
                </h4>
                <div className="bg-white rounded-xl border border-stone-200 p-3.5 space-y-2 text-[11px]">
                  {data.specs.map((s, idx) => (
                    <div key={idx} className="flex justify-between py-1 border-b border-stone-100 last:border-0">
                      <span className="text-stone-500 font-medium">{s.label}</span>
                      <span className="text-stone-900 font-semibold">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* [SECTION 7] 리스크 제로: 14일 안심 환불 & 평생 A/S 보증 */}
              <div className="p-7 sm:p-9 bg-stone-900 text-white text-center">
                <ShieldCheck className="w-8 h-8 mx-auto text-amber-300 mb-2" />
                <h3 className="text-base sm:text-lg font-normal font-serif tracking-tight mb-1 text-stone-100">
                  받아보시고 마음에 들지 않으시면
                </h3>
                <p className="text-xs text-stone-300 mb-4 leading-relaxed font-light">
                  착용 전 단순 변심이라도 <br />
                  <strong className="text-amber-300 font-bold">
                    {data.guaranteeDays}일 이내 100% 무조건 환불
                  </strong>
                  을 약속드립니다.
                </p>
                <div className="bg-stone-800/80 py-1.5 px-3.5 rounded-full text-[10px] font-medium border border-stone-700 text-stone-300 inline-block">
                  품질보증서 동봉 · 1년 무상 땜/체인 수리 A/S 지원
                </div>
              </div>

              {/* 하단 고정 구매 유도 바 시뮬레이션 */}
              <div className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-stone-200 p-3 flex items-center justify-between shadow-lg">
                <div>
                  <span className="text-[10px] text-stone-400 block line-through">45,000원</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-amber-700 font-bold text-xs">특가</span>
                    <span className="text-stone-900 font-bold text-base">29,900원</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  🚀 로켓배송 구매하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 쿠팡 윙 실제 등록 가이드 팝업 모달 */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm">
                  🚀
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    쿠팡 윙(Wing) 상품 등록 4단계 가이드
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    여기서 만든 상세페이지를 실제 쿠팡에 올리는 가장 확실한 방법
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold cursor-pointer text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              {/* 1단계 */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900 text-white font-extrabold text-[10px] mb-1.5">
                  1단계
                </span>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  쿠팡 윙(wing.coupang.com) 로그인 ➔ 상품등록
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  쿠팡 판매자 센터(윙)에 로그인한 뒤, 좌측 메뉴에서 <strong>[상품관리] ➔ [상품등록]</strong>을 클릭합니다.
                </p>
              </div>

              {/* 2단계 */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900 text-white font-extrabold text-[10px] mb-1.5">
                  2단계
                </span>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  카테고리 & 기본 정보 입력
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  카테고리: <strong>패션잡화 &gt; 주얼리 &gt; 목걸이/펜던트 &gt; 실버목걸이</strong> 선택 후 상품명, 판매가, 옵션(40cm/45cm)을 입력합니다.
                </p>
              </div>

              {/* 3단계 (핵심!) */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-200">
                <span className="inline-block px-2 py-0.5 rounded-full bg-blue-600 text-white font-extrabold text-[10px] mb-1.5">
                  3단계 (핵심!)
                </span>
                <h4 className="font-bold text-blue-900 text-sm mb-1">
                  상세설명 등록 (HTML 또는 이미지 업로드)
                </h4>
                <div className="space-y-2 mt-2 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-white border border-blue-200">
                    <strong className="text-blue-700 block mb-0.5">방법 A. [쿠팡 HTML 복사] 클릭 ➔ 에디터에 붙여넣기 (가장 빠름)</strong>
                    <span>상단의 <strong>[쿠팡 HTML 복사]</strong> 버튼을 누른 뒤, 쿠팡 에디터 우측 상단의 <strong>[HTML]</strong> 버튼을 누르고 <code>Ctrl + V</code> 붙여넣기만 하면 끝!</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-blue-200">
                    <strong className="text-blue-700 block mb-0.5">방법 B. 이미지로 올리기 (통이미지 방식)</strong>
                    <span>상단의 <strong>[🖨️ PDF/인쇄]</strong> 또는 화면을 캡처하여 JPG 파일로 저장한 뒤, 쿠팡 에디터에서 [사진 추가]로 순서대로 올리시면 됩니다.</span>
                  </div>
                </div>
              </div>

              {/* 4단계 */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900 text-white font-extrabold text-[10px] mb-1.5">
                  4단계
                </span>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  대표 이미지(썸네일) & 동영상 등록 후 승인 요청
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  대표 썸네일(1번 메인 사진)과 15~30초 실물 영상을 <strong>[동영상 등록]</strong> 칸에 업로드하고, 하단의 <strong>[판매요청]</strong>을 누르면 쿠팡 검수 후 즉시 판매 개시됩니다!
                </p>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={copyCoupangHtml}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                {htmlCopied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{htmlCopied ? 'HTML 코드 복사 완료!' : '지금 쿠팡용 HTML 복사하기'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
