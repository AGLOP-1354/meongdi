/**
 * Button 컴포넌트
 * 귀여운 발바닥 애니메이션과 햅틱 피드백을 포함한 버튼
 */

import {
  Animation,
  BorderRadius,
  Colors,
  Layout,
  Shadow,
  Spacing,
  Typography,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export type ButtonVariant = "primary" | "secondary" | "text" | "danger";
export type ButtonSize = "large" | "medium" | "small";

export interface ButtonProps {
  /** 버튼 텍스트 */
  title: string;
  /** 클릭 핸들러 */
  onPress: () => void;
  /** 버튼 스타일 변형 */
  variant?: ButtonVariant;
  /** 버튼 크기 */
  size?: ButtonSize;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 로딩 상태 */
  loading?: boolean;
  /** 전체 너비 사용 */
  fullWidth?: boolean;
  /** 아이콘 (좌측) */
  leftIcon?: React.ReactNode;
  /** 아이콘 (우측) */
  rightIcon?: React.ReactNode;
  /** 커스텀 스타일 */
  style?: ViewStyle;
  /** 커스텀 텍스트 스타일 */
  textStyle?: TextStyle;
  /** 햅틱 피드백 활성화 (기본: true) */
  haptic?: boolean;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "large",
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  haptic = true,
}: ButtonProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);

  // 귀여운 바운스 애니메이션
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (disabled || loading) return;

    // 눌림 애니메이션
    scale.value = withSpring(0.95, {
      damping: Animation.spring.default.damping,
      stiffness: Animation.spring.default.stiffness,
    });

    // 햅틱 피드백
    if (haptic) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    if (disabled || loading) return;

    // 귀여운 바운스 효과
    scale.value = withSequence(
      withSpring(1.05, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(1, {
        damping: Animation.spring.default.damping,
        stiffness: Animation.spring.default.stiffness,
      })
    );
  };

  const handlePress = () => {
    if (disabled || loading) return;
    onPress();
  };

  // 버튼 스타일 계산
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: BorderRadius.md,
      paddingHorizontal: size === "small" ? Spacing.md : Spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
    };

    // 크기별 높이
    const heights = {
      large: Layout.componentHeight.button.large,
      medium: Layout.componentHeight.button.medium,
      small: Layout.componentHeight.button.small,
    };
    baseStyle.height = heights[size];

    // 전체 너비
    if (fullWidth) {
      baseStyle.width = "100%";
    }

    // 변형별 스타일
    if (disabled || loading) {
      baseStyle.opacity = 0.5;
    }

    switch (variant) {
      case "primary":
        baseStyle.backgroundColor = disabled
          ? colors.primary.light
          : colors.primary.main;
        return baseStyle;

      case "secondary":
        baseStyle.backgroundColor = colors.background.primary;
        baseStyle.borderWidth = 2;
        baseStyle.borderColor = colors.primary.main;
        return baseStyle;

      case "danger":
        baseStyle.backgroundColor = disabled
          ? colors.danger.light
          : colors.danger.main;
        return baseStyle;

      case "text":
        baseStyle.backgroundColor = "transparent";
        return baseStyle;

      default:
        return baseStyle;
    }
  };

  // 텍스트 스타일 계산
  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: Typography.fontWeight.bold,
    };

    // 크기별 폰트
    const fontSizes = {
      large: Typography.fontSize.md,
      medium: Typography.fontSize.md,
      small: Typography.fontSize.sm,
    };
    baseStyle.fontSize = fontSizes[size];

    // 변형별 텍스트 색상
    switch (variant) {
      case "primary":
      case "danger":
        baseStyle.color = colors.text.inverse;
        break;

      case "secondary":
        baseStyle.color = colors.primary.main;
        break;

      case "text":
        baseStyle.color = colors.text.secondary;
        break;
    }

    return baseStyle;
  };

  // 그림자 스타일
  const shadowStyle =
    variant === "primary" && !disabled ? Shadow.button : Shadow.none;

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[shadowStyle, getButtonStyle(), animatedStyle, style]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={
            variant === "primary" || variant === "danger"
              ? colors.text.inverse
              : colors.primary.main
          }
        />
      ) : (
        <>
          {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
          {rightIcon && <View style={styles.iconContainer}>{rightIcon}</View>}
        </>
      )}
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});

