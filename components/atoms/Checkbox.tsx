/**
 * Checkbox 컴포넌트
 * 귀여운 체크박스 (발바닥 체크마크)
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
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export interface CheckboxProps {
  /** 체크 여부 */
  checked: boolean;
  /** 변경 핸들러 */
  onChange: (checked: boolean) => void;
  /** 라벨 텍스트 */
  label?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 접근성 라벨 */
  accessibilityLabel?: string;
}

export function Checkbox({
  checked,
  onChange,
  label,
  disabled = false,
  accessibilityLabel,
}: CheckboxProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);
  const checkScale = useSharedValue(checked ? 1 : 0);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const checkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const handlePress = () => {
    if (disabled) return;

    const newChecked = !checked;

    // 귀여운 바운스 애니메이션
    scale.value = withSequence(
      withSpring(0.85, {
        damping: Animation.spring.default.damping,
        stiffness: Animation.spring.default.stiffness,
      }),
      withSpring(1.1, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(1)
    );

    // 체크마크 애니메이션
    if (newChecked) {
      checkScale.value = withSpring(1, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      });
    } else {
      checkScale.value = withSpring(0);
    }

    // 햅틱 피드백
    Haptics.impactAsync(
      newChecked
        ? Haptics.ImpactFeedbackStyle.Medium
        : Haptics.ImpactFeedbackStyle.Light
    );

    onChange(newChecked);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      style={[styles.container, disabled && styles.disabled]}
      activeOpacity={0.7}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={accessibilityLabel || label}
    >
      <AnimatedTouchable
        style={[
          styles.checkbox,
          {
            backgroundColor: checked
              ? colors.primary.main
              : colors.background.primary,
            borderColor: checked ? colors.primary.main : colors.border.primary,
            borderWidth: 2,
            borderRadius: BorderRadius.xs,
          },
          containerAnimatedStyle,
        ]}
        activeOpacity={1}
      >
        <Animated.View style={checkAnimatedStyle}>
          <Text
            style={{
              color: colors.text.inverse,
              fontSize: 16,
              fontWeight: Typography.fontWeight.bold,
            }}
          >
            ✓
          </Text>
        </Animated.View>
      </AnimatedTouchable>

      {label && (
        <Text
          style={[
            styles.label,
            {
              color: disabled ? colors.text.tertiary : colors.text.primary,
              fontSize: Typography.fontSize.md,
              fontWeight: Typography.fontWeight.regular,
            },
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    flex: 1,
  },
  disabled: {
    opacity: 0.5,
  },
});

