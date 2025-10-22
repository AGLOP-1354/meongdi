/**
 * Badge 컴포넌트
 * 귀여운 뱃지 (알림 카운트, 상태 표시 등)
 */

import {
  Animation,
  Colors,
  Spacing,
  Typography
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useEffect } from "react";
import { StyleSheet, Text, TextStyle, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "neutral";
export type BadgeSize = "small" | "medium" | "large";

export interface BadgeProps {
  /** 뱃지에 표시될 내용 (숫자 또는 텍스트) */
  content?: string | number;
  /** 뱃지 변형 */
  variant?: BadgeVariant;
  /** 뱃지 크기 */
  size?: BadgeSize;
  /** 점 형태 뱃지 (내용 없음) */
  dot?: boolean;
  /** 커스텀 스타일 */
  style?: ViewStyle;
  /** 커스텀 텍스트 스타일 */
  textStyle?: TextStyle;
  /** 최대 표시 숫자 (숫자가 이보다 크면 99+ 형태로 표시) */
  maxCount?: number;
  /** 새로운 콘텐츠 애니메이션 */
  bounce?: boolean;
}

export function Badge({
  content,
  variant = "primary",
  size = "medium",
  dot = false,
  style,
  textStyle,
  maxCount = 99,
  bounce = true,
}: BadgeProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);

  // 콘텐츠 변경 시 귀여운 바운스 애니메이션
  useEffect(() => {
    if (bounce && content) {
      scale.value = withSequence(
        withSpring(1.3, {
          damping: Animation.spring.bouncy.damping,
          stiffness: Animation.spring.bouncy.stiffness,
        }),
        withSpring(1)
      );
    }
  }, [content, bounce, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // 변형별 배경색
  const getBackgroundColor = () => {
    switch (variant) {
      case "primary":
        return colors.primary.main;
      case "secondary":
        return colors.secondary.main;
      case "success":
        return colors.success.main;
      case "warning":
        return colors.warning.main;
      case "danger":
        return colors.danger.main;
      case "neutral":
        return colors.neutral[500];
      default:
        return colors.primary.main;
    }
  };

  // 크기별 스타일
  const getSizeStyle = (): ViewStyle => {
    if (dot) {
      const dotSizes = {
        small: 8,
        medium: 10,
        large: 12,
      };
      const dotSize = dotSizes[size];
      return {
        width: dotSize,
        height: dotSize,
        borderRadius: dotSize / 2,
      };
    }

    const heights = {
      small: 16,
      medium: 20,
      large: 24,
    };

    const paddingHorizontal = {
      small: Spacing.xs,
      medium: Spacing.sm,
      large: Spacing.sm,
    };

    return {
      minWidth: heights[size],
      height: heights[size],
      paddingHorizontal: paddingHorizontal[size],
      borderRadius: heights[size] / 2,
    };
  };

  // 텍스트 크기
  const getTextSize = () => {
    const sizes = {
      small: Typography.fontSize.xs - 2,
      medium: Typography.fontSize.xs,
      large: Typography.fontSize.sm,
    };
    return sizes[size];
  };

  // 표시할 콘텐츠 포맷팅
  const getDisplayContent = () => {
    if (typeof content === "number" && content > maxCount) {
      return `${maxCount}+`;
    }
    return content;
  };

  if (dot) {
    return (
      <Animated.View
        style={[
          styles.dotContainer,
          getSizeStyle(),
          { backgroundColor: getBackgroundColor() },
          animatedStyle,
          style,
        ]}
      />
    );
  }

  return (
    <Animated.View
      style={[
        styles.container,
        getSizeStyle(),
        { backgroundColor: getBackgroundColor() },
        animatedStyle,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: colors.text.inverse,
            fontSize: getTextSize(),
            fontWeight: Typography.fontWeight.bold,
          },
          textStyle,
        ]}
      >
        {getDisplayContent()}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  dotContainer: {
    // 동적 스타일
  },
  text: {
    textAlign: "center",
  },
});

