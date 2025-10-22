/**
 * Tag 컴포넌트
 * 귀여운 태그/칩 (필터, 카테고리 등)
 */

import {
  Animation,
  BorderRadius,
  Colors,
  Spacing,
  Typography,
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

export type TagVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "neutral";

export interface TagProps {
  /** 태그 라벨 */
  label: string;
  /** 선택 여부 */
  selected?: boolean;
  /** 클릭 핸들러 */
  onPress?: () => void;
  /** 삭제 가능 여부 */
  closable?: boolean;
  /** 삭제 핸들러 */
  onClose?: () => void;
  /** 태그 변형 */
  variant?: TagVariant;
  /** 좌측 아이콘 */
  leftIcon?: React.ReactNode;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 커스텀 스타일 */
  style?: ViewStyle;
}

export function Tag({
  label,
  selected = false,
  onPress,
  closable = false,
  onClose,
  variant = "neutral",
  leftIcon,
  disabled = false,
  style,
}: TagProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (disabled || !onPress) return;

    scale.value = withSequence(
      withSpring(0.95, {
        damping: Animation.spring.default.damping,
        stiffness: Animation.spring.default.stiffness,
      }),
      withSpring(1)
    );

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const handleClose = () => {
    if (disabled || !onClose) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onClose();
  };

  // 변형별 색상
  const getColors = () => {
    const variantColors = {
      primary: {
        bg: selected ? colors.primary.main : colors.primary.lighter,
        text: selected ? colors.text.inverse : colors.primary.main,
        border: colors.primary.main,
      },
      secondary: {
        bg: selected ? colors.secondary.main : colors.secondary.lighter,
        text: selected ? colors.text.inverse : colors.secondary.main,
        border: colors.secondary.main,
      },
      success: {
        bg: selected ? colors.success.main : colors.success.light,
        text: selected ? colors.text.inverse : colors.success.dark,
        border: colors.success.main,
      },
      warning: {
        bg: selected ? colors.warning.main : colors.warning.light,
        text: selected ? colors.text.inverse : colors.warning.dark,
        border: colors.warning.main,
      },
      danger: {
        bg: selected ? colors.danger.main : colors.danger.light,
        text: selected ? colors.text.inverse : colors.danger.dark,
        border: colors.danger.main,
      },
      neutral: {
        bg: selected ? colors.neutral[700] : colors.neutral[100],
        text: selected ? colors.text.inverse : colors.text.primary,
        border: colors.neutral[300],
      },
    };

    return variantColors[variant];
  };

  const variantColors = getColors();

  const containerStyle: ViewStyle = {
    backgroundColor: variantColors.bg,
    borderColor: selected ? variantColors.border : "transparent",
    borderWidth: selected ? 2 : 0,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    opacity: disabled ? 0.5 : 1,
  };

  const Component = onPress ? AnimatedTouchable : Animated.View;

  return (
    <Component
      onPress={handlePress}
      disabled={disabled || !onPress}
      style={[containerStyle, animatedStyle, style]}
      activeOpacity={0.7}
    >
      {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}

      <Text
        style={{
          color: variantColors.text,
          fontSize: Typography.fontSize.sm,
          fontWeight: selected
            ? Typography.fontWeight.semibold
            : Typography.fontWeight.regular,
        }}
      >
        {label}
      </Text>

      {closable && (
        <TouchableOpacity
          onPress={handleClose}
          disabled={disabled}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.closeButton}
        >
          <Text
            style={{
              color: variantColors.text,
              fontSize: Typography.fontSize.sm,
              fontWeight: Typography.fontWeight.bold,
            }}
          >
            ×
          </Text>
        </TouchableOpacity>
      )}
    </Component>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    justifyContent: "center",
    alignItems: "center",
    marginLeft: Spacing.xs,
  },
});

