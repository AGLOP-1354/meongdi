/**
 * 멍디 디자인 토큰
 * PRD와 디자인 가이드를 기반으로 한 디자인 시스템
 */

import { Platform } from 'react-native';

/**
 * 컬러 시스템
 */
export const Colors = {
  light: {
    // Primary 컬러 (멍디 오렌지)
    primary: {
      main: '#FFB84D',        // 주 색상
      dark: '#F39C12',        // 호버, 액티브 상태
      light: '#FFD88D',       // 배경, 비활성화
      lighter: '#FFF4E0',     // 하이라이트, 배지 배경
    },
    
    // Secondary 컬러 (자연 민트)
    secondary: {
      main: '#4ECDC4',        // 주 색상
      dark: '#3DA89F',        // 어두운 변형
      light: '#7EDDD7',       // 밝은 변형
      lighter: '#E0F7F6',     // 매우 밝은 변형
    },
    
    // 기능 컬러 - Success (성공/긍정)
    success: {
      main: '#5CB85C',
      dark: '#449D44',
      light: '#E8F5E9',
    },
    
    // 기능 컬러 - Warning (주의)
    warning: {
      main: '#F0AD4E',
      dark: '#EC971F',
      light: '#FFF8E1',
    },
    
    // 기능 컬러 - Danger (오류/삭제)
    danger: {
      main: '#D9534F',
      dark: '#C9302C',
      light: '#FFEBEE',
    },
    
    // 중립 컬러 (그레이스케일)
    neutral: {
      50: '#FAFAFA',          // 앱 배경
      100: '#F5F5F5',         // 구분선, 비활성화
      200: '#EEEEEE',         // 약한 구분선
      300: '#E0E0E0',         // 구분선
      400: '#CCCCCC',         // 플레이스홀더
      500: '#999999',         // 부연 설명, 캡션
      600: '#687076',         // 아이콘
      700: '#555555',         // 서브 텍스트
      800: '#333333',         // 본문, 제목
      900: '#1A1A1A',         // 강조 텍스트
    },
    
    // 배변 아이콘 전용 컬러
    bowel: {
      feces: '#8D6E63',       // 대변 (브라운)
      urine: '#FFD54F',       // 소변 (옐로우)
      none: '#BDBDBD',        // 미배변 (그레이)
    },
    
    // 컨디션 컬러
    condition: {
      veryGood: '#4CAF50',    // 매우 좋음 😊
      good: '#8BC34A',        // 좋음 🙂
      normal: '#FFC107',      // 보통 😐
      bad: '#FF9800',         // 안좋음 😟
      veryBad: '#F44336',     // 매우 안좋음 😢
    },
    
    // 시맨틱 컬러
    text: {
      primary: '#333333',     // 본문, 제목
      secondary: '#999999',   // 부연 설명, 캡션
      tertiary: '#CCCCCC',    // 플레이스홀더
      inverse: '#FFFFFF',     // 반전 텍스트
    },
    
    background: {
      primary: '#FFFFFF',     // 카드, 모달
      secondary: '#FAFAFA',   // 앱 배경
      tertiary: '#F5F5F5',    // 구분선, 비활성화
      overlay: 'rgba(0, 0, 0, 0.5)',  // 모달 딤
    },
    
    border: {
      primary: '#E0E0E0',     // 구분선
      secondary: '#EEEEEE',   // 약한 구분선
      focus: '#FFB84D',       // 포커스 상태
    },
    
    // 상태별 컬러
    state: {
      active: '#FFB84D',      // 활성 상태
      inactive: '#999999',    // 비활성 상태
      disabled: '#CCCCCC',    // 비활성화
      hover: '#F39C12',       // 호버 상태
    },
  },
  
  dark: {
    // Primary 컬러 (약간 어둡게 조정)
    primary: {
      main: '#F5A935',        // 밝기 10% 감소
      dark: '#E09915',
      light: '#FFC870',
      lighter: '#4A3C1A',     // 다크모드에서는 어둡게
    },
    
    // Secondary 컬러 (유지)
    secondary: {
      main: '#4ECDC4',
      dark: '#3DA89F',
      light: '#7EDDD7',
      lighter: '#1F3E3C',
    },
    
    // 기능 컬러 (밝기 증가)
    success: {
      main: '#66BB6A',
      dark: '#4CAF50',
      light: '#1B3A1D',
    },
    
    warning: {
      main: '#FFA726',
      dark: '#FB8C00',
      light: '#3D2A14',
    },
    
    danger: {
      main: '#EF5350',
      dark: '#E53935',
      light: '#3B1C1C',
    },
    
    // 중립 컬러 (반전)
    neutral: {
      50: '#121212',          // 배경 Primary
      100: '#1E1E1E',         // 배경 Secondary
      200: '#2C2C2C',         // 카드 배경
      300: '#3A3A3A',         // Border Primary
      400: '#4A4A4A',         // Border Secondary
      500: '#808080',         // 텍스트 Tertiary
      600: '#9BA1A6',         // 아이콘
      700: '#B3B3B3',         // 텍스트 Secondary
      800: '#E6E6E6',         // 텍스트 Primary (90% opacity)
      900: '#FFFFFF',         // 강조 텍스트
    },
    
    // 배변 아이콘 전용 컬러 (유지)
    bowel: {
      feces: '#A1887F',
      urine: '#FFE082',
      none: '#9E9E9E',
    },
    
    // 컨디션 컬러 (밝기 증가)
    condition: {
      veryGood: '#66BB6A',
      good: '#9CCC65',
      normal: '#FFCA28',
      bad: '#FFA726',
      veryBad: '#EF5350',
    },
    
    // 시맨틱 컬러
    text: {
      primary: '#E6E6E6',
      secondary: '#B3B3B3',
      tertiary: '#808080',
      inverse: '#121212',
    },
    
    background: {
      primary: '#2C2C2C',
      secondary: '#1E1E1E',
      tertiary: '#121212',
      overlay: 'rgba(0, 0, 0, 0.7)',
    },
    
    border: {
      primary: '#3A3A3A',
      secondary: '#2C2C2C',
      focus: '#F5A935',
    },
    
    // 상태별 컬러
    state: {
      active: '#F5A935',
      inactive: '#808080',
      disabled: '#4A4A4A',
      hover: '#E09915',
    },
  },
};

/**
 * 간격 시스템 (8pt 그리드)
 */
export const Spacing = {
  xs: 4,       // 매우 작은 간격 (텍스트-아이콘)
  sm: 8,       // 작은 간격 (관련 요소)
  md: 16,      // 기본 간격 (컴포넌트 내부)
  lg: 24,      // 중간 간격 (섹션 구분)
  xl: 32,      // 큰 간격 (화면 상단/하단)
  xxl: 48,     // 매우 큰 간격 (주요 섹션)
  xxxl: 64,    // 특대 간격
};

/**
 * 타이포그래피 시스템
 */
export const Typography = {
  // 폰트 패밀리
  fontFamily: {
    pretendard: Platform.select({
      ios: 'Pretendard',
      android: 'Pretendard',
      web: 'Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif',
      default: 'System',
    }),
    system: Platform.select({
      ios: '-apple-system, SF Pro',
      android: 'Roboto',
      web: 'system-ui',
      default: 'System',
    }),
  },
  
  // 폰트 크기
  fontSize: {
    xs: 12,      // Small
    sm: 14,      // Caption
    md: 16,      // Body
    lg: 18,      // H3
    xl: 20,      // H2
    xxl: 24,     // H1
    xxxl: 32,    // Display
    huge: 48,    // Number Display
  },
  
  // 폰트 굵기
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  
  // 행간 (line height)
  lineHeight: {
    tight: 1.2,
    snug: 1.3,
    normal: 1.4,
    relaxed: 1.5,
    loose: 1.6,
  },
  
  // 사전 정의된 텍스트 스타일
  styles: {
    display: {
      fontSize: 32,
      fontWeight: '700' as const,
      lineHeight: 42,
    },
    h1: {
      fontSize: 24,
      fontWeight: '700' as const,
      lineHeight: 34,
    },
    h2: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 30,
    },
    h3: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 27,
    },
    bodyLarge: {
      fontSize: 16,
      fontWeight: '500' as const,
      lineHeight: 26,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 26,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    small: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
    numberDisplay: {
      fontSize: 48,
      fontWeight: '700' as const,
      lineHeight: 58,
    },
  },
};

/**
 * Border Radius (모서리 둥글기)
 */
export const BorderRadius = {
  xs: 4,       // 작은 요소
  sm: 8,       // Input, 작은 카드
  md: 12,      // 버튼, 카드
  lg: 20,      // 바텀시트
  xl: 24,      // 모달
  full: 9999,  // 완전한 원형
};

/**
 * Shadow (그림자)
 */
export const Shadow = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  // 특수 그림자
  button: {
    shadowColor: '#FFB84D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
};

/**
 * Layout 시스템
 */
export const Layout = {
  // 화면 여백
  screenPadding: {
    horizontal: 20,
    vertical: 16,
  },
  
  // 안전 영역
  safeArea: {
    top: 44,        // 상태바 높이
    bottom: 34,     // 홈 인디케이터
  },
  
  // 터치 영역
  touchArea: {
    min: 44,        // 최소 터치 영역
    icon: 44,       // 아이콘 버튼
  },
  
  // 컴포넌트 높이
  componentHeight: {
    button: {
      large: 56,
      medium: 48,
      small: 40,
    },
    input: 48,
    tabBar: 56,
    header: 56,
  },
  
  // 아이콘 크기
  iconSize: {
    xs: 16,
    sm: 24,
    md: 32,
    lg: 48,
    xl: 64,
  },
  
  // 카드 간격
  cardSpacing: 12,
  
  // 그리드
  grid: {
    columns: 4,
    gutter: 16,
    margin: 20,
  },
};

/**
 * Animation (애니메이션)
 */
export const Animation = {
  // 지속 시간
  duration: {
    instant: 0,
    fast: 150,
    normal: 200,
    slow: 300,
    slower: 400,
    verySlow: 1000,
  },
  
  // 이징 함수
  easing: {
    default: 'ease-in-out',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    spring: 'spring',
  },
  
  // 타이밍 함수 (React Native Animated용)
  timing: {
    default: { duration: 300 },
    fast: { duration: 200 },
    slow: { duration: 400 },
  },
  
  // 스프링 설정
  spring: {
    default: {
      damping: 15,
      stiffness: 150,
    },
    bouncy: {
      damping: 10,
      stiffness: 100,
    },
    stiff: {
      damping: 20,
      stiffness: 200,
    },
  },
};

/**
 * Z-Index (레이어 순서)
 */
export const ZIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  popover: 50,
  toast: 60,
  tooltip: 70,
};

/**
 * Opacity (투명도)
 */
export const Opacity = {
  transparent: 0,
  semiTransparent: 0.5,
  mostlyOpaque: 0.8,
  opaque: 1,
  // 특수 투명도
  disabled: 0.4,
  overlay: 0.5,
  dimmed: 0.7,
};

/**
 * 디자인 토큰 전체 export
 */
export const Theme = {
  colors: Colors,
  spacing: Spacing,
  typography: Typography,
  borderRadius: BorderRadius,
  shadow: Shadow,
  layout: Layout,
  animation: Animation,
  zIndex: ZIndex,
  opacity: Opacity,
};

export default Theme;
