/**
 * IconSelect 컴포넌트
 * 아이콘 기반 선택 버튼 (배변, 컨디션 등에 사용)
 * PRD 3.1.2: 배변 여부, 반려견 컨디션 선택
 */

import {
  Animation,
  BorderRadius,
  Colors,
  Spacing,
  Typography
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Haptics from "expo-haptics";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export type IconSelectSize = "small" | "medium" | "large";

export interface IconSelectProps {
  /** 아이콘 또는 이모지 */
  icon: React.ReactNode | string;
  /** 라벨 (선택사항) */
  label?: string;
  /** 선택 여부 */
  selected: boolean;
  /** 선택 핸들러 */
  onSelect: () => void;
  /** 크기 */
  size?: IconSelectSize;
  /** 선택 시 색상 (커스텀) */
  selectedColor?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 커스텀 스타일 */
  style?: ViewStyle;
}

export function IconSelect({
  icon,
  label,
  selected,
  onSelect,
  size = "large",
  selectedColor,
  disabled = false,
  style,
}: IconSelectProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` },
    ],
  }));

  const handlePress = () => {
    if (disabled) return;

    // 귀여운 바운스 + 흔들림 애니메이션
    scale.value = withSequence(
      withSpring(0.9, {
        damping: Animation.spring.default.damping,
        stiffness: Animation.spring.default.stiffness,
      }),
      withSpring(1.2, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(1)
    );

    // 선택 시 흔들림 효과
    if (!selected) {
      rotate.value = withSequence(
        withSpring(-10, {
          damping: 8,
          stiffness: 100,
        }),
        withSpring(10),
        withSpring(-5),
        withSpring(5),
        withSpring(0)
      );
    }

    // 햅틱 피드백
    Haptics.impactAsync(
      selected
        ? Haptics.ImpactFeedbackStyle.Light
        : Haptics.ImpactFeedbackStyle.Medium
    );

    onSelect();
  };

  // 크기별 스타일
  const sizes = {
    small: {
      container: 48,
      icon: 24,
    },
    medium: {
      container: 56,
      icon: 28,
    },
    large: {
      container: 64,
      icon: 32,
    },
  };

  const { container: containerSize, icon: iconSize } = sizes[size];

  const containerStyle: ViewStyle = {
    width: containerSize,
    height: containerSize,
    borderRadius: BorderRadius.md,
    backgroundColor: selected
      ? selectedColor || colors.primary.main
      : colors.neutral[100],
    borderWidth: selected ? 3 : 0,
    borderColor: selected
      ? selectedColor || colors.primary.dark
      : "transparent",
    justifyContent: "center",
    alignItems: "center",
    opacity: disabled ? 0.5 : 1,
  };

  const isEmoji = typeof icon === "string";

  return (
    <View style={[styles.wrapper, style]}>
      <AnimatedTouchable
        onPress={handlePress}
        disabled={disabled}
        style={[containerStyle, animatedStyle]}
        activeOpacity={0.7}
      >
        {isEmoji ? (
          <Text
            style={{
              fontSize: iconSize,
            }}
          >
            {icon}
          </Text>
        ) : (
          <View style={{ width: iconSize, height: iconSize }}>
            {icon}
          </View>
        )}
      </AnimatedTouchable>

      {label && (
        <Text
          style={{
            color: selected ? colors.text.primary : colors.text.secondary,
            fontSize: Typography.fontSize.xs,
            fontWeight: selected
              ? Typography.fontWeight.semibold
              : Typography.fontWeight.regular,
            textAlign: "center",
            marginTop: Spacing.xs,
          }}
        >
          {label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
  },
});

