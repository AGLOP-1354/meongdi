/**
 * LoadingOverlay 컴포넌트
 * 전체 화면 로딩 오버레이
 */

import { Colors, Spacing, Typography } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Modal, StyleSheet, Text, View, ViewStyle } from "react-native";
import { PawSpinner } from "./PawSpinner";

export interface LoadingOverlayProps {
  /** 표시 여부 */
  visible: boolean;
  /** 로딩 메시지 */
  message?: string;
  /** 커스텀 스타일 */
  style?: ViewStyle;
}

export function LoadingOverlay({
  visible,
  message = "로딩 중...",
  style,
}: LoadingOverlayProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={[styles.overlay, style]}>
        <View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: colors.background.overlay,
            },
          ]}
        />

        <View
          style={[
            styles.content,
            {
              backgroundColor: colors.background.primary,
              padding: Spacing.xl,
              borderRadius: 20,
            },
          ]}
        >
          <PawSpinner size="large" />
          
          {message && (
            <Text
              style={{
                color: colors.text.primary,
                fontSize: Typography.fontSize.md,
                fontWeight: Typography.fontWeight.medium,
                marginTop: Spacing.md,
                textAlign: "center",
              }}
            >
              {message}
            </Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
});

