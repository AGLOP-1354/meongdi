/**
 * PawSpinner 컴포넌트
 * 발바닥 모양의 귀여운 로딩 애니메이션
 */

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

export type PawSpinnerSize = "small" | "medium" | "large";

export interface PawSpinnerProps {
  /** 크기 */
  size?: PawSpinnerSize;
  /** 색상 (커스텀) */
  color?: string;
  /** 커스텀 스타일 */
  style?: ViewStyle;
}

export function PawSpinner({
  size = "medium",
  color,
  style,
}: PawSpinnerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  
  // 4개의 발바닥 애니메이션
  const paw1Scale = useSharedValue(1);
  const paw2Scale = useSharedValue(1);
  const paw3Scale = useSharedValue(1);
  const paw4Scale = useSharedValue(1);

  // 크기별 설정
  const sizes = {
    small: { container: 32, paw: 10 },
    medium: { container: 48, paw: 14 },
    large: { container: 64, paw: 18 },
  };

  const { container: containerSize, paw: pawSize } = sizes[size];
  const pawColor = color || colors.primary.main;

  useEffect(() => {
    // 순차적으로 펄스 애니메이션
    const createPulseAnimation = (delay: number) =>
      withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(1.3, {
              duration: 400,
              easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            }),
            withTiming(1, { duration: 400 })
          ),
          -1,
          false
        )
      );

    paw1Scale.value = createPulseAnimation(0);
    paw2Scale.value = createPulseAnimation(100);
    paw3Scale.value = createPulseAnimation(200);
    paw4Scale.value = createPulseAnimation(300);
  }, []);

  const paw1Style = useAnimatedStyle(() => ({
    transform: [{ scale: paw1Scale.value }],
  }));

  const paw2Style = useAnimatedStyle(() => ({
    transform: [{ scale: paw2Scale.value }],
  }));

  const paw3Style = useAnimatedStyle(() => ({
    transform: [{ scale: paw3Scale.value }],
  }));

  const paw4Style = useAnimatedStyle(() => ({
    transform: [{ scale: paw4Scale.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          width: containerSize,
          height: containerSize,
        },
        style,
      ]}
    >
      {/* 발바닥 1 (좌상) */}
      <Animated.View
        style={[
          styles.paw,
          {
            width: pawSize,
            height: pawSize,
            borderRadius: pawSize / 2,
            backgroundColor: pawColor,
            position: "absolute",
            top: "20%",
            left: "20%",
          },
          paw1Style,
        ]}
      />

      {/* 발바닥 2 (우상) */}
      <Animated.View
        style={[
          styles.paw,
          {
            width: pawSize,
            height: pawSize,
            borderRadius: pawSize / 2,
            backgroundColor: pawColor,
            position: "absolute",
            top: "20%",
            right: "20%",
          },
          paw2Style,
        ]}
      />

      {/* 발바닥 3 (좌하) */}
      <Animated.View
        style={[
          styles.paw,
          {
            width: pawSize,
            height: pawSize,
            borderRadius: pawSize / 2,
            backgroundColor: pawColor,
            position: "absolute",
            bottom: "20%",
            left: "20%",
          },
          paw3Style,
        ]}
      />

      {/* 발바닥 4 (우하) */}
      <Animated.View
        style={[
          styles.paw,
          {
            width: pawSize,
            height: pawSize,
            borderRadius: pawSize / 2,
            backgroundColor: pawColor,
            position: "absolute",
            bottom: "20%",
            right: "20%",
          },
          paw4Style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  paw: {
    // 동적 스타일
  },
});

