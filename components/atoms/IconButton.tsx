/**
 * IconButton 컴포넌트
 * 아이콘만 있는 귀여운 버튼 (편집, 삭제 등에 사용)
 */

import {
  Animation,
  BorderRadius,
  Colors,
  Layout,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Haptics from "expo-haptics";
import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export type IconButtonVariant = "default" | "primary" | "danger" | "ghost";
export type IconButtonSize = "small" | "medium" | "large";

export interface IconButtonProps {
  /** 아이콘 컴포넌트 */
  icon: React.ReactNode;
  /** 클릭 핸들러 */
  onPress: () => void;
  /** 버튼 변형 */
  variant?: IconButtonVariant;
  /** 버튼 크기 */
  size?: IconButtonSize;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 커스텀 스타일 */
  style?: ViewStyle;
  /** 햅틱 피드백 (기본: true) */
  haptic?: boolean;
  /** 접근성 라벨 */
  accessibilityLabel?: string;
}

export function IconButton({
  icon,
  onPress,
  variant = "default",
  size = "medium",
  disabled = false,
  style,
  haptic = true,
  accessibilityLabel,
}: IconButtonProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);

  // 귀여운 흔들림 + 바운스 애니메이션
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const handlePressIn = () => {
    if (disabled) return;

    scale.value = withSpring(0.9, {
      damping: Animation.spring.default.damping,
      stiffness: Animation.spring.default.stiffness,
    });

    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    if (disabled) return;

    // 귀여운 흔들림 효과 (발바닥 흔드는 느낌)
    scale.value = withSequence(
      withSpring(1.15, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(1)
    );

    rotate.value = withSequence(
      withTiming(-5, { duration: 50 }),
      withTiming(5, { duration: 50 }),
      withTiming(-3, { duration: 50 }),
      withTiming(3, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const handlePress = () => {
    if (disabled) return;
    onPress();
  };

  // 크기별 스타일
  const sizes = {
    small: Layout.iconSize.sm,
    medium: Layout.iconSize.md,
    large: Layout.iconSize.lg,
  };

  // 버튼 스타일 계산
  const getButtonStyle = (): ViewStyle => {
    const buttonSize = sizes[size] + 20; // 아이콘보다 터치 영역 크게

    const baseStyle: ViewStyle = {
      width: buttonSize,
      height: buttonSize,
      borderRadius: BorderRadius.md,
      justifyContent: "center",
      alignItems: "center",
    };

    if (disabled) {
      baseStyle.opacity = 0.4;
    }

    switch (variant) {
      case "primary":
        baseStyle.backgroundColor = colors.primary.light;
        break;

      case "danger":
        baseStyle.backgroundColor = colors.danger.light;
        break;

      case "default":
        baseStyle.backgroundColor = colors.neutral[100];
        break;

      case "ghost":
        baseStyle.backgroundColor = "transparent";
        break;
    }

    return baseStyle;
  };

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[getButtonStyle(), animatedStyle, style]}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      {icon}
    </AnimatedTouchable>
  );
}

