/**
 * TextArea 컴포넌트
 * 여러 줄 입력이 가능한 귀여운 텍스트 영역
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
import { useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";

export interface TextAreaProps extends Omit<TextInputProps, "style"> {
  /** 라벨 텍스트 */
  label?: string;
  /** 에러 메시지 */
  error?: string;
  /** 헬퍼 텍스트 */
  helperText?: string;
  /** 최소 높이 */
  minHeight?: number;
  /** 최대 높이 */
  maxHeight?: number;
  /** 글자 수 표시 */
  showCharCount?: boolean;
  /** 컨테이너 스타일 */
  containerStyle?: ViewStyle;
  /** 비활성화 여부 */
  disabled?: boolean;
}

export function TextArea({
  label,
  error,
  helperText,
  minHeight = 120,
  maxHeight = 200,
  showCharCount = true,
  containerStyle,
  disabled = false,
  maxLength = 200,
  value = "",
  onFocus,
  onBlur,
  ...props
}: TextAreaProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [isFocused, setIsFocused] = useState(false);
  const [animatedBorder] = useState(new Animated.Value(0));

  const handleFocus = (e: any) => {
    setIsFocused(true);

    Animated.spring(animatedBorder, {
      toValue: 1,
      damping: Animation.spring.bouncy.damping,
      stiffness: Animation.spring.bouncy.stiffness,
      useNativeDriver: false,
    }).start();

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);

    Animated.timing(animatedBorder, {
      toValue: 0,
      duration: Animation.duration.normal,
      useNativeDriver: false,
    }).start();

    onBlur?.(e);
  };

  const borderColor = animatedBorder.interpolate({
    inputRange: [0, 1],
    outputRange: [
      error ? colors.danger.main : colors.border.primary,
      colors.primary.main,
    ],
  });

  const borderWidth = animatedBorder.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2],
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {/* 라벨 */}
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: error
                ? colors.danger.main
                : isFocused
                ? colors.primary.main
                : colors.text.secondary,
              fontSize: Typography.fontSize.sm,
              fontWeight: Typography.fontWeight.medium,
              marginBottom: Spacing.xs,
            },
          ]}
        >
          {label}
        </Text>
      )}

      {/* 텍스트 영역 */}
      <Animated.View
        style={[
          styles.textAreaContainer,
          {
            borderColor,
            borderWidth,
            borderRadius: BorderRadius.sm,
            backgroundColor: disabled
              ? colors.neutral[100]
              : colors.background.primary,
            minHeight,
            maxHeight,
            padding: Spacing.md,
          },
        ]}
      >
        <TextInput
          value={value}
          onFocus={handleFocus}
          onBlur={handleBlur}
          editable={!disabled}
          maxLength={maxLength}
          multiline
          textAlignVertical="top"
          placeholderTextColor={colors.text.tertiary}
          style={[
            styles.textArea,
            {
              color: colors.text.primary,
              fontSize: Typography.fontSize.md,
              fontWeight: Typography.fontWeight.regular,
              lineHeight: Typography.fontSize.md * Typography.lineHeight.loose,
            },
          ]}
          {...props}
        />
      </Animated.View>

      {/* 하단 정보 */}
      <View style={styles.bottomContainer}>
        {/* 에러 또는 헬퍼 텍스트 */}
        {(error || helperText) && (
          <Text
            style={[
              styles.helperText,
              {
                color: error ? colors.danger.main : colors.text.secondary,
                fontSize: Typography.fontSize.xs,
                marginTop: Spacing.xs,
              },
            ]}
          >
            {error || helperText}
          </Text>
        )}

        {/* 글자 수 카운터 */}
        {showCharCount && maxLength && (
          <Text
            style={[
              styles.charCount,
              {
                color:
                  value.length >= maxLength
                    ? colors.danger.main
                    : colors.text.tertiary,
                fontSize: Typography.fontSize.xs,
                fontWeight:
                  value.length >= maxLength
                    ? Typography.fontWeight.semibold
                    : Typography.fontWeight.regular,
                marginTop: Spacing.xs,
              },
            ]}
          >
            {value.length}/{maxLength}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    // 동적 스타일
  },
  textAreaContainer: {
    // 동적 스타일
  },
  textArea: {
    flex: 1,
    width: "100%",
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  helperText: {
    flex: 1,
  },
  charCount: {
    // 동적 스타일
  },
});

