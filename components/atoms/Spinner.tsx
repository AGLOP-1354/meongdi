/**
 * Spinner 컴포넌트
 * 귀여운 발바닥 로딩 스피너
 */

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";

export type SpinnerSize = "small" | "medium" | "large";

export interface SpinnerProps {
  /** 크기 */
  size?: SpinnerSize;
  /** 색상 (커스텀) */
  color?: string;
  /** 커스텀 스타일 */
  style?: ViewStyle;
}

export function Spinner({
  size = "medium",
  color,
  style,
}: SpinnerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const rotation = useSharedValue(0);

  // 크기별 설정
  const sizes = {
    small: 20,
    medium: 32,
    large: 48,
  };

  const spinnerSize = sizes[size];
  const spinnerColor = color || colors.primary.main;

  useEffect(() => {
    // 부드러운 회전 애니메이션
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={[styles.container, style]}>
      <Animated.View
        style={[
          styles.spinner,
          {
            width: spinnerSize,
            height: spinnerSize,
            borderRadius: spinnerSize / 2,
            borderWidth: spinnerSize / 8,
            borderColor: `${spinnerColor}33`, // 20% opacity
            borderTopColor: spinnerColor,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  spinner: {
    // 동적 스타일
  },
});

