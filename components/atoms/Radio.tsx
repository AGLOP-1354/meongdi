/**
 * Radio 컴포넌트
 * 귀여운 라디오 버튼
 */

import {
  Animation,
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

const AnimatedView = Animated.View;

export interface RadioProps {
  /** 선택 여부 */
  selected: boolean;
  /** 선택 핸들러 */
  onSelect: () => void;
  /** 라벨 텍스트 */
  label?: string;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 접근성 라벨 */
  accessibilityLabel?: string;
}

export function Radio({
  selected,
  onSelect,
  label,
  disabled = false,
  accessibilityLabel,
}: RadioProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const scale = useSharedValue(1);
  const innerScale = useSharedValue(selected ? 1 : 0);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const innerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: innerScale.value }],
  }));

  const handlePress = () => {
    if (disabled || selected) return;

    // 귀여운 바운스 애니메이션
    scale.value = withSequence(
      withSpring(0.85, {
        damping: Animation.spring.default.damping,
        stiffness: Animation.spring.default.stiffness,
      }),
      withSpring(1.15, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(1)
    );

    // 내부 원 애니메이션
    innerScale.value = withSpring(1, {
      damping: Animation.spring.bouncy.damping,
      stiffness: Animation.spring.bouncy.stiffness,
    });

    // 햅틱 피드백
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    onSelect();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      style={[styles.container, disabled && styles.disabled]}
      activeOpacity={0.7}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={accessibilityLabel || label}
    >
      <AnimatedView
        style={[
          styles.radio,
          {
            borderColor: selected
              ? colors.primary.main
              : colors.border.primary,
            borderWidth: 2,
          },
          containerAnimatedStyle,
        ]}
      >
        <AnimatedView
          style={[
            styles.inner,
            {
              backgroundColor: colors.primary.main,
            },
            innerAnimatedStyle,
          ]}
        />
      </AnimatedView>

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
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  inner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  label: {
    flex: 1,
  },
  disabled: {
    opacity: 0.5,
  },
});

