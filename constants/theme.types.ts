/**
 * 멍디 디자인 토큰 타입 정의
 */

export type ColorShade = {
  main: string;
  dark: string;
  light: string;
  lighter?: string;
};

export type NeutralScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
};

export type SemanticColors = {
  primary: string;
  secondary: string;
  tertiary: string;
  inverse: string;
};

export type ColorScheme = {
  primary: ColorShade;
  secondary: ColorShade;
  success: ColorShade;
  warning: ColorShade;
  danger: ColorShade;
  neutral: NeutralScale;
  bowel: {
    feces: string;
    urine: string;
    none: string;
  };
  condition: {
    veryGood: string;
    good: string;
    normal: string;
    bad: string;
    veryBad: string;
  };
  text: SemanticColors;
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    overlay: string;
  };
  border: {
    primary: string;
    secondary: string;
    focus: string;
  };
  state: {
    active: string;
    inactive: string;
    disabled: string;
    hover: string;
  };
};

export type SpacingScale = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
};

export type FontWeight = '400' | '500' | '600' | '700';

export type TypographySystem = {
  fontFamily: {
    pretendard: string;
    system: string;
  };
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
    huge: number;
  };
  fontWeight: {
    regular: FontWeight;
    medium: FontWeight;
    semibold: FontWeight;
    bold: FontWeight;
  };
  lineHeight: {
    tight: number;
    snug: number;
    normal: number;
    relaxed: number;
    loose: number;
  };
  styles: {
    display: TextStyle;
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    bodyLarge: TextStyle;
    body: TextStyle;
    caption: TextStyle;
    small: TextStyle;
    numberDisplay: TextStyle;
  };
};

export type TextStyle = {
  fontSize: number;
  fontWeight: FontWeight;
  lineHeight: number;
};

export type BorderRadiusScale = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
};

export type ShadowStyle = {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
};

export type ShadowSystem = {
  none: ShadowStyle;
  sm: ShadowStyle;
  md: ShadowStyle;
  lg: ShadowStyle;
  button: ShadowStyle;
};

export type LayoutSystem = {
  screenPadding: {
    horizontal: number;
    vertical: number;
  };
  safeArea: {
    top: number;
    bottom: number;
  };
  touchArea: {
    min: number;
    icon: number;
  };
  componentHeight: {
    button: {
      large: number;
      medium: number;
      small: number;
    };
    input: number;
    tabBar: number;
    header: number;
  };
  iconSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  cardSpacing: number;
  grid: {
    columns: number;
    gutter: number;
    margin: number;
  };
};

export type AnimationSystem = {
  duration: {
    instant: number;
    fast: number;
    normal: number;
    slow: number;
    slower: number;
    verySlow: number;
  };
  easing: {
    default: string;
    easeIn: string;
    easeOut: string;
    spring: string;
  };
  timing: {
    default: { duration: number };
    fast: { duration: number };
    slow: { duration: number };
  };
  spring: {
    default: {
      damping: number;
      stiffness: number;
    };
    bouncy: {
      damping: number;
      stiffness: number;
    };
    stiff: {
      damping: number;
      stiffness: number;
    };
  };
};

export type ZIndexScale = {
  base: number;
  dropdown: number;
  sticky: number;
  overlay: number;
  modal: number;
  popover: number;
  toast: number;
  tooltip: number;
};

export type OpacityScale = {
  transparent: number;
  semiTransparent: number;
  mostlyOpaque: number;
  opaque: number;
  disabled: number;
  overlay: number;
  dimmed: number;
};

export type ThemeType = {
  colors: {
    light: ColorScheme;
    dark: ColorScheme;
  };
  spacing: SpacingScale;
  typography: TypographySystem;
  borderRadius: BorderRadiusScale;
  shadow: ShadowSystem;
  layout: LayoutSystem;
  animation: AnimationSystem;
  zIndex: ZIndexScale;
  opacity: OpacityScale;
};

