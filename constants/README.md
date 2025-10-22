# 멍디 디자인 토큰 사용 가이드

## 개요

이 디렉토리는 멍디 앱의 디자인 시스템을 정의하는 디자인 토큰을 포함합니다.
모든 컴포넌트는 이 토큰을 기반으로 구현되어 일관된 디자인을 유지합니다.

## 파일 구조

```
constants/
├── theme.ts          # 디자인 토큰 정의
├── theme.types.ts    # TypeScript 타입 정의
└── README.md         # 이 파일
```

## 설치 및 임포트

```typescript
// 전체 테마 임포트
import Theme from "@/constants/theme";

// 개별 토큰 임포트
import {
  Colors,
  Spacing,
  Typography,
  Shadow,
  Layout,
  Animation,
} from "@/constants/theme";

// 타입 임포트
import type { ColorScheme, ThemeType } from "@/constants/theme.types";
```

## 주요 토큰 사용법

### 1. Colors (컬러)

#### Primary/Secondary 컬러

```tsx
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

function MyButton() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <View
      style={{
        backgroundColor: colors.primary.main, // 기본 Primary 컬러
        borderColor: colors.primary.dark, // 어두운 변형
      }}
    >
      <Text style={{ color: colors.text.inverse }}>버튼</Text>
    </View>
  );
}
```

#### 상태별 컬러

```tsx
// 성공 상태
<View style={{ backgroundColor: colors.success.main }}>
  <Text>성공!</Text>
</View>

// 경고 상태
<View style={{ backgroundColor: colors.warning.main }}>
  <Text>주의!</Text>
</View>

// 에러 상태
<View style={{ backgroundColor: colors.danger.main }}>
  <Text>오류!</Text>
</View>
```

#### 컨디션 컬러

```tsx
// 반려견 컨디션 표시
const conditionColor = {
  "very-good": colors.condition.veryGood,
  good: colors.condition.good,
  normal: colors.condition.normal,
  bad: colors.condition.bad,
  "very-bad": colors.condition.veryBad,
}[condition];

<View style={{ backgroundColor: conditionColor }}>
  <Text>{conditionEmoji}</Text>
</View>;
```

#### 배변 아이콘 컬러

```tsx
<Icon name="poop" color={colors.bowel.feces} />
<Icon name="drop" color={colors.bowel.urine} />
<Icon name="none" color={colors.bowel.none} />
```

### 2. Spacing (간격)

```tsx
import { Spacing } from "@/constants/theme";

<View
  style={{
    padding: Spacing.md, // 16px 기본 패딩
    marginTop: Spacing.lg, // 24px 상단 여백
    gap: Spacing.sm, // 8px 간격
  }}
>
  {children}
</View>;
```

### 3. Typography (타이포그래피)

#### 사전 정의된 스타일 사용

```tsx
import { Typography } from '@/constants/theme';

<Text style={Typography.styles.h1}>제목</Text>
<Text style={Typography.styles.body}>본문</Text>
<Text style={Typography.styles.caption}>캡션</Text>
```

#### 커스텀 조합

```tsx
<Text
  style={{
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    lineHeight: Typography.fontSize.lg * Typography.lineHeight.relaxed,
  }}
>
  커스텀 텍스트
</Text>
```

### 4. Shadow (그림자)

```tsx
import { Shadow } from '@/constants/theme';

<View style={[
  Shadow.md,  // 중간 크기 그림자
  { backgroundColor: 'white' }
]}>
  <Text>카드</Text>
</View>

// Primary 버튼 그림자
<View style={[
  Shadow.button,
  { backgroundColor: colors.primary.main }
]}>
  <Text>버튼</Text>
</View>
```

### 5. BorderRadius (모서리 둥글기)

```tsx
import { BorderRadius } from '@/constants/theme';

<View style={{
  borderRadius: BorderRadius.md,    // 12px - 버튼, 카드
}}>
  <Text>둥근 카드</Text>
</View>

<Image style={{
  borderRadius: BorderRadius.full,  // 완전한 원형
}} />
```

### 6. Layout (레이아웃)

```tsx
import { Layout } from '@/constants/theme';

// 화면 패딩
<View style={{
  paddingHorizontal: Layout.screenPadding.horizontal,  // 20px
  paddingVertical: Layout.screenPadding.vertical,      // 16px
}}>
  {children}
</View>

// 버튼 높이
<TouchableOpacity style={{
  height: Layout.componentHeight.button.large,  // 56px
}}>
  <Text>큰 버튼</Text>
</TouchableOpacity>

// 아이콘 크기
<Icon size={Layout.iconSize.md} />  // 32px
```

### 7. Animation (애니메이션)

#### React Native Animated 사용

```tsx
import { Animated } from "react-native";
import { Animation } from "@/constants/theme";

const fadeAnim = useRef(new Animated.Value(0)).current;

Animated.timing(fadeAnim, {
  toValue: 1,
  duration: Animation.duration.normal, // 200ms
  useNativeDriver: true,
}).start();
```

#### Reanimated 사용

```tsx
import { withSpring } from "react-native-reanimated";
import { Animation } from "@/constants/theme";

const animatedValue = withSpring(1, {
  damping: Animation.spring.default.damping,
  stiffness: Animation.spring.default.stiffness,
});
```

### 8. Z-Index (레이어)

```tsx
import { ZIndex } from '@/constants/theme';

<View style={{ zIndex: ZIndex.modal }}>
  <Modal />
</View>

<View style={{ zIndex: ZIndex.toast }}>
  <Toast />
</View>
```

### 9. Opacity (투명도)

```tsx
import { Opacity } from '@/constants/theme';

<View style={{ opacity: Opacity.disabled }}>
  <Text>비활성화</Text>
</View>

<View style={{ opacity: Opacity.overlay }}>
  <View>오버레이</View>
</View>
```

## 실전 예제

### 1. Primary 버튼 컴포넌트

```tsx
import {
  Colors,
  Spacing,
  Typography,
  BorderRadius,
  Shadow,
  Layout,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export function PrimaryButton({ title, onPress, disabled }: ButtonProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        Shadow.button,
        {
          height: Layout.componentHeight.button.large,
          backgroundColor: disabled
            ? colors.primary.light
            : colors.primary.main,
          borderRadius: BorderRadius.md,
          paddingHorizontal: Spacing.lg,
          justifyContent: "center",
          alignItems: "center",
        },
      ]}
    >
      <Text
        style={[
          Typography.styles.bodyLarge,
          {
            color: colors.text.inverse,
            fontWeight: Typography.fontWeight.bold,
          },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
```

### 2. 산책 기록 카드

```tsx
import {
  Colors,
  Spacing,
  BorderRadius,
  Shadow,
  Typography,
} from "@/constants/theme";

export function WalkCard({ walk }: { walk: Walk }) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <View
      style={[
        Shadow.md,
        {
          backgroundColor: colors.background.primary,
          borderRadius: BorderRadius.md,
          padding: Spacing.md,
          marginBottom: Spacing.md,
          gap: Spacing.sm,
        },
      ]}
    >
      <Text style={[Typography.styles.h3, { color: colors.text.primary }]}>
        {walk.date}
      </Text>

      <View style={{ flexDirection: "row", gap: Spacing.xs }}>
        <Text
          style={[Typography.styles.caption, { color: colors.text.secondary }]}
        >
          {walk.distance}km
        </Text>
        <Text style={{ color: colors.neutral[300] }}>•</Text>
        <Text
          style={[Typography.styles.caption, { color: colors.text.secondary }]}
        >
          {walk.duration}분
        </Text>
      </View>
    </View>
  );
}
```

### 3. 컨디션 선택 버튼

```tsx
import { Colors, Layout, BorderRadius, Spacing } from "@/constants/theme";

type Condition = "very-good" | "good" | "normal" | "bad" | "very-bad";

export function ConditionSelector({
  selected,
  onSelect,
}: {
  selected: Condition;
  onSelect: (condition: Condition) => void;
}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const conditions: Array<{ key: Condition; emoji: string; color: string }> = [
    { key: "very-good", emoji: "😊", color: colors.condition.veryGood },
    { key: "good", emoji: "🙂", color: colors.condition.good },
    { key: "normal", emoji: "😐", color: colors.condition.normal },
    { key: "bad", emoji: "😟", color: colors.condition.bad },
    { key: "very-bad", emoji: "😢", color: colors.condition.veryBad },
  ];

  return (
    <View style={{ flexDirection: "row", gap: Spacing.sm }}>
      {conditions.map(({ key, emoji, color }) => (
        <TouchableOpacity
          key={key}
          onPress={() => onSelect(key)}
          style={{
            width: Layout.iconSize.xl,
            height: Layout.iconSize.xl,
            borderRadius: BorderRadius.md,
            backgroundColor: selected === key ? color : colors.neutral[100],
            justifyContent: "center",
            alignItems: "center",
            borderWidth: selected === key ? 3 : 0,
            borderColor: color,
          }}
        >
          <Text style={{ fontSize: Layout.iconSize.md }}>{emoji}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
```

## 다크모드 지원

```tsx
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

function MyComponent() {
  // 시스템 설정에 따라 자동으로 'light' 또는 'dark' 반환
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <View style={{ backgroundColor: colors.background.primary }}>
      <Text style={{ color: colors.text.primary }}>
        자동으로 다크모드 지원!
      </Text>
    </View>
  );
}
```

## 베스트 프랙티스

### ✅ Do

1. **항상 디자인 토큰 사용**

   ```tsx
   // 좋은 예
   backgroundColor: colors.primary.main;
   padding: Spacing.md;
   ```

2. **의미 있는 토큰 선택**

   ```tsx
   // 좋은 예 - 시맨틱 컬러 사용
   color: colors.text.primary;
   ```

3. **다크모드 고려**
   ```tsx
   // 좋은 예
   const colors = Colors[colorScheme];
   ```

### ❌ Don't

1. **하드코딩된 값 사용 금지**

   ```tsx
   // 나쁜 예
   backgroundColor: "#FFB84D"; // ❌
   padding: 16; // ❌
   ```

2. **임의의 컬러 사용 금지**

   ```tsx
   // 나쁜 예
   backgroundColor: "blue"; // ❌ 토큰에 없는 컬러
   ```

3. **라이트모드 컬러만 사용 금지**
   ```tsx
   // 나쁜 예
   backgroundColor: Colors.light.primary.main; // ❌ 다크모드 미지원
   ```

## 토큰 추가/수정

새로운 디자인 토큰이 필요한 경우:

1. `require/design-guide.md`에서 디자인 가이드 확인
2. `constants/theme.ts`에 토큰 추가
3. `constants/theme.types.ts`에 타입 추가
4. 이 README에 사용 예시 추가
5. PR 생성 및 디자이너 리뷰 요청

## 참고 자료

- [PRD 문서](../require/prd.md)
- [디자인 가이드](../require/design-guide.md)
- [컴포넌트 가이드](../components/README.md)
