/**
 * Divider 컴포넌트
 * 구분선 (가로/세로)
 */

import { Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { View, ViewStyle } from "react-native";

export type DividerOrientation = "horizontal" | "vertical";

export interface DividerProps {
  /** 방향 */
  orientation?: DividerOrientation;
  /** 두께 */
  thickness?: number;
  /** 색상 (커스텀) */
  color?: string;
  /** 여백 */
  spacing?: number;
  /** 커스텀 스타일 */
  style?: ViewStyle;
}

export function Divider({
  orientation = "horizontal",
  thickness = 1,
  color,
  spacing = Spacing.md,
  style,
}: DividerProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const dividerStyle: ViewStyle =
    orientation === "horizontal"
      ? {
          width: "100%",
          height: thickness,
          marginVertical: spacing,
        }
      : {
          width: thickness,
          height: "100%",
          marginHorizontal: spacing,
        };

  return (
    <View
      style={[
        dividerStyle,
        {
          backgroundColor: color || colors.border.secondary,
        },
        style,
      ]}
    />
  );
}

