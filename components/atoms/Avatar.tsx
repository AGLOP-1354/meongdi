/**
 * Avatar 컴포넌트
 * 반려견 프로필 이미지를 위한 귀여운 아바타
 */

import {
  Animation,
  Colors,
  Shadow,
  Typography
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

export type AvatarSize = "small" | "medium" | "large" | "xlarge";

export interface AvatarProps {
  /** 이미지 소스 */
  source?: ImageSourcePropType;
  /** 이미지 URL */
  uri?: string;
  /** 아바타 크기 */
  size?: AvatarSize;
  /** 이름 (이미지 없을 때 이니셜 표시) */
  name?: string;
  /** 뱃지 표시 (온라인 상태 등) */
  badge?: React.ReactNode;
  /** 테두리 색상 */
  borderColor?: string;
  /** 테두리 두께 */
  borderWidth?: number;
  /** 커스텀 스타일 */
  style?: ViewStyle;
  /** 누르면 흔들리는 애니메이션 */
  wiggleOnPress?: boolean;
}

export function Avatar({
  source,
  uri,
  size = "medium",
  name,
  badge,
  borderColor,
  borderWidth = 0,
  style,
  wiggleOnPress = false,
}: AvatarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const rotate = useSharedValue(0);
  const scale = useSharedValue(1);

  // 크기별 스타일
  const sizes = {
    small: 32,
    medium: 48,
    large: 64,
    xlarge: 96,
  };

  const avatarSize = sizes[size];

  // 귀여운 흔들림 애니메이션
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${rotate.value}deg` },
      { scale: scale.value },
    ],
  }));

  const handlePress = () => {
    if (!wiggleOnPress) return;

    // 꼬리 흔드는 느낌의 애니메이션
    rotate.value = withSequence(
      withSpring(-8, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(8),
      withSpring(-5),
      withSpring(5),
      withSpring(0)
    );

    scale.value = withSequence(
      withSpring(1.1, {
        damping: Animation.spring.bouncy.damping,
        stiffness: Animation.spring.bouncy.stiffness,
      }),
      withSpring(1)
    );
  };

  // 이니셜 생성
  const getInitials = () => {
    if (!name) return "🐶";
    const names = name.trim().split(" ");
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase();
    }
    return names
      .slice(0, 2)
      .map((n) => n.charAt(0).toUpperCase())
      .join("");
  };

  // 이름 기반 배경색 생성
  const getBackgroundColor = () => {
    if (!name) return colors.primary.light;

    const colors_list = [
      colors.primary.light,
      colors.secondary.light,
      colors.success.light,
      colors.warning.light,
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors_list[Math.abs(hash) % colors_list.length];
  };

  // 이미지 소스 결정
  const imageSource = uri ? { uri } : source;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
          borderColor: borderColor || "transparent",
          borderWidth,
        },
        Shadow.sm,
        animatedStyle,
        style,
      ]}
      onTouchEnd={handlePress}
    >
      {imageSource ? (
        <Image
          source={imageSource}
          style={[
            styles.image,
            {
              width: avatarSize - borderWidth * 2,
              height: avatarSize - borderWidth * 2,
              borderRadius: (avatarSize - borderWidth * 2) / 2,
            },
          ]}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            styles.placeholder,
            {
              width: avatarSize - borderWidth * 2,
              height: avatarSize - borderWidth * 2,
              borderRadius: (avatarSize - borderWidth * 2) / 2,
              backgroundColor: getBackgroundColor(),
            },
          ]}
        >
          <Text
            style={{
              fontSize: avatarSize * 0.4,
              fontWeight: Typography.fontWeight.bold,
              color: colors.text.primary,
            }}
          >
            {getInitials()}
          </Text>
        </View>
      )}

      {/* 뱃지 (온라인 상태 등) */}
      {badge && (
        <View
          style={[
            styles.badge,
            {
              width: avatarSize * 0.3,
              height: avatarSize * 0.3,
              borderRadius: (avatarSize * 0.3) / 2,
              borderWidth: 2,
              borderColor: colors.background.primary,
              bottom: 0,
              right: 0,
            },
          ]}
        >
          {badge}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    overflow: "visible",
  },
  image: {
    // 동적 스타일
  },
  placeholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
});

