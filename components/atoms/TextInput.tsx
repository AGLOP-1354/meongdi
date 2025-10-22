/**
 * TextInput 컴포넌트
 * 귀여운 포커스 애니메이션과 발바닥 아이콘을 포함한 입력 필드
 */

import {
  Animation,
  BorderRadius,
  Colors,
  Layout,
  Spacing,
  Typography,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Animated,
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

export interface TextInputProps extends Omit<RNTextInputProps, "style"> {
  /** 라벨 텍스트 */
  label?: string;
  /** 에러 메시지 */
  error?: string;
  /** 헬퍼 텍스트 */
  helperText?: string;
  /** 좌측 아이콘 */
  leftIcon?: React.ReactNode;
  /** 우측 아이콘 */
  rightIcon?: React.ReactNode;
  /** 최대 길이 표시 */
  showCharCount?: boolean;
  /** 컨테이너 스타일 */
  containerStyle?: ViewStyle;
  /** 비활성화 여부 */
  disabled?: boolean;
}

export function TextInput({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  showCharCount = false,
  containerStyle,
  disabled = false,
  maxLength,
  value = "",
  onFocus,
  onBlur,
  ...props
}: TextInputProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [isFocused, setIsFocused] = useState(false);
  const [animatedBorder] = useState(new Animated.Value(0));

  const handleFocus = (e: any) => {
    setIsFocused(true);

    // 귀여운 테두리 애니메이션
    Animated.spring(animatedBorder, {
      toValue: 1,
      damping: Animation.spring.bouncy.damping,
      stiffness: Animation.spring.bouncy.stiffness,
      useNativeDriver: false,
    }).start();

    // 햅틱 피드백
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

      {/* 입력 필드 */}
      <Animated.View
        style={[
          styles.inputContainer,
          {
            borderColor,
            borderWidth,
            borderRadius: BorderRadius.sm,
            backgroundColor: disabled
              ? colors.neutral[100]
              : colors.background.primary,
            height: Layout.componentHeight.input,
            paddingHorizontal: Spacing.md,
          },
        ]}
      >
        {leftIcon && (
          <View style={[styles.iconContainer, { marginRight: Spacing.xs }]}>
            {leftIcon}
          </View>
        )}

        <RNTextInput
          value={value}
          onFocus={handleFocus}
          onBlur={handleBlur}
          editable={!disabled}
          maxLength={maxLength}
          placeholderTextColor={colors.text.tertiary}
          style={[
            styles.input,
            {
              color: colors.text.primary,
              fontSize: Typography.fontSize.md,
              fontWeight: Typography.fontWeight.regular,
            },
          ]}
          {...props}
        />

        {rightIcon && (
          <View style={[styles.iconContainer, { marginLeft: Spacing.xs }]}>
            {rightIcon}
          </View>
        )}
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
                color: colors.text.tertiary,
                fontSize: Typography.fontSize.xs,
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    // 동적 스타일
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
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

