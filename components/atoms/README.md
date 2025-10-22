# 멍디 아톰 컴포넌트 🐾

강아지 산책 기록 앱 멍디의 기본 UI 구성 요소입니다. 모든 컴포넌트는 귀여운 애니메이션과 햅틱 피드백을 포함하여 따뜻하고 친근한 UX를 제공합니다.

## 디자인 철학

- **귀여움**: 발바닥 모양, 바운스 애니메이션, 흔들림 효과
- **반응성**: 모든 인터랙션에 즉각적인 피드백 (애니메이션 + 햅틱)
- **일관성**: 디자인 토큰 기반 스타일링
- **접근성**: WCAG AA 기준 준수, 스크린 리더 지원

## 컴포넌트 목록

### Buttons

#### Button

기본 버튼 컴포넌트 (Primary, Secondary, Text, Danger)

```tsx
import { Button } from "@/components/atoms";

<Button
  title="산책 시작"
  onPress={() => console.log("산책 시작!")}
  variant="primary"
  size="large"
  fullWidth
/>;
```

**Props:**

- `variant`: "primary" | "secondary" | "text" | "danger"
- `size`: "large" | "medium" | "small"
- `disabled`, `loading`, `fullWidth`
- `leftIcon`, `rightIcon`: 아이콘 추가
- `haptic`: 햅틱 피드백 활성화 (기본: true)

**특징:**

- 귀여운 바운스 애니메이션
- 햅틱 피드백
- 그림자 효과 (Primary)

---

#### IconButton

아이콘 전용 버튼

```tsx
import { IconButton } from "@/components/atoms";

<IconButton
  icon={<EditIcon />}
  onPress={() => console.log("편집")}
  variant="primary"
  size="medium"
/>;
```

**Props:**

- `variant`: "default" | "primary" | "danger" | "ghost"
- `size`: "small" | "medium" | "large"
- `accessibilityLabel`: 접근성 라벨 필수!

**특징:**

- 흔들림 애니메이션 (발바닥 흔드는 느낌)
- 터치 영역 최적화 (44x44pt)

---

### Inputs

#### TextInput

텍스트 입력 필드

```tsx
import { TextInput } from "@/components/atoms";

<TextInput
  label="반려견 이름"
  placeholder="이름을 입력하세요"
  value={name}
  onChangeText={setName}
  leftIcon={<DogIcon />}
  error={error}
  helperText="2-10자 이내로 입력해주세요"
  showCharCount
  maxLength={10}
/>;
```

**Props:**

- `label`, `error`, `helperText`
- `leftIcon`, `rightIcon`
- `showCharCount`: 글자 수 표시
- `disabled`

**특징:**

- 포커스 시 테두리 애니메이션
- 햅틱 피드백
- 실시간 에러 표시

---

#### TextArea

여러 줄 입력 영역

```tsx
import { TextArea } from "@/components/atoms";

<TextArea
  label="특이사항"
  placeholder="오늘 산책은 어땠나요?"
  value={memo}
  onChangeText={setMemo}
  minHeight={120}
  maxHeight={200}
  showCharCount
  maxLength={200}
/>;
```

**Props:**

- `minHeight`, `maxHeight`: 높이 제한
- `showCharCount`: 글자 수 표시 (기본: true)

---

### Display

#### Badge

알림 카운트, 상태 표시

```tsx
import { Badge } from "@/components/atoms";

<Badge content={5} variant="danger" size="medium" />
<Badge dot variant="success" /> {/* 점 형태 */}
```

**Props:**

- `variant`: "primary" | "secondary" | "success" | "warning" | "danger" | "neutral"
- `size`: "small" | "medium" | "large"
- `dot`: 점 형태 뱃지
- `maxCount`: 최대 표시 숫자 (기본: 99)
- `bounce`: 애니메이션 (기본: true)

**특징:**

- 콘텐츠 변경 시 바운스 애니메이션
- 99+ 자동 포맷팅

---

#### Tag

필터, 카테고리 태그

```tsx
import { Tag } from "@/components/atoms";

<Tag
  label="실내"
  selected={selected}
  onPress={() => setSelected(!selected)}
  variant="primary"
  closable
  onClose={() => console.log("삭제")}
  leftIcon={<HomeIcon />}
/>;
```

**Props:**

- `selected`: 선택 상태
- `closable`: 삭제 가능 여부
- `onClose`: 삭제 핸들러

**특징:**

- 선택 시 테두리 강조
- 삭제 버튼 (closable)

---

#### Avatar

반려견 프로필 이미지

```tsx
import { Avatar } from "@/components/atoms";

<Avatar
  uri="https://..."
  name="보리"
  size="large"
  borderColor={colors.primary.main}
  borderWidth={3}
  wiggleOnPress
  badge={<OnlineDot />}
/>;
```

**Props:**

- `source` | `uri`: 이미지
- `name`: 이니셜 표시 (이미지 없을 때)
- `size`: "small" | "medium" | "large" | "xlarge"
- `wiggleOnPress`: 누르면 흔들림 (기본: false)
- `badge`: 뱃지 요소 (온라인 상태 등)

**특징:**

- 누르면 꼬리 흔드는 애니메이션
- 이름 기반 배경색 자동 생성
- 이니셜 표시

---

#### Divider

구분선

```tsx
import { Divider } from "@/components/atoms";

<Divider orientation="horizontal" spacing={16} />
<Divider orientation="vertical" thickness={2} />
```

---

### Selection

#### Checkbox

체크박스

```tsx
import { Checkbox } from "@/components/atoms";

<Checkbox
  checked={checked}
  onChange={setChecked}
  label="동의합니다"
  disabled={false}
/>;
```

**특징:**

- 바운스 애니메이션
- 체크/언체크 별도 햅틱

---

#### Radio

라디오 버튼

```tsx
import { Radio } from "@/components/atoms";

<Radio selected={selected} onSelect={() => setSelected(true)} label="옵션 1" />;
```

**특징:**

- 내부 원 애니메이션
- 이미 선택된 경우 onSelect 무시

---

#### IconSelect ⭐

아이콘 기반 선택 (배변, 컨디션 등)

```tsx
import { IconSelect } from "@/components/atoms";

// 배변 선택
<IconSelect
  icon="💩"
  label="대변"
  selected={bowel === "feces"}
  onSelect={() => setBowel("feces")}
  selectedColor={colors.bowel.feces}
  size="large"
/>

// 컨디션 선택
<IconSelect
  icon="😊"
  label="매우 좋음"
  selected={condition === "very-good"}
  onSelect={() => setCondition("very-good")}
  selectedColor={colors.condition.veryGood}
/>
```

**Props:**

- `icon`: React.ReactNode | string (이모지)
- `selectedColor`: 선택 시 배경색
- `size`: "small" | "medium" | "large"

**특징:**

- 바운스 + 흔들림 애니메이션
- 이모지 또는 커스텀 아이콘 지원
- PRD 3.1.2 배변/컨디션 선택에 최적화

---

### Loading

#### Spinner

기본 로딩 스피너

```tsx
import { Spinner } from "@/components/atoms";

<Spinner size="medium" color={colors.primary.main} />;
```

---

#### PawSpinner ⭐

발바닥 모양 로딩 애니메이션

```tsx
import { PawSpinner } from "@/components/atoms";

<PawSpinner size="large" />;
```

**특징:**

- 4개 발바닥 순차 펄스 애니메이션
- 멍디 앱 고유 로딩 UI

---

#### LoadingOverlay

전체 화면 로딩

```tsx
import { LoadingOverlay } from "@/components/atoms";

<LoadingOverlay visible={loading} message="산책 기록 저장 중..." useBlur />;
```

**Props:**

- `message`: 로딩 메시지
- `useBlur`: 블러 효과 (기본: true)

---

## 사용 예시

### 배변 선택 UI (PRD 3.1.2)

```tsx
import { IconSelect } from "@/components/atoms";

const BOWEL_OPTIONS = [
  { key: "feces", icon: "💩", label: "대변", color: colors.bowel.feces },
  { key: "urine", icon: "💧", label: "소변", color: colors.bowel.urine },
  { key: "both", icon: "✅", label: "대소변", color: colors.success.main },
  { key: "none", icon: "❌", label: "안함", color: colors.bowel.none },
];

function BowelSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <View style={{ flexDirection: "row", gap: Spacing.sm }}>
      {BOWEL_OPTIONS.map((option) => (
        <IconSelect
          key={option.key}
          icon={option.icon}
          label={option.label}
          selected={selected === option.key}
          onSelect={() => setSelected(option.key)}
          selectedColor={option.color}
          size="large"
        />
      ))}
    </View>
  );
}
```

### 컨디션 선택 UI (PRD 3.1.2)

```tsx
const CONDITION_OPTIONS = [
  { key: "very-good", emoji: "😊", color: colors.condition.veryGood },
  { key: "good", emoji: "🙂", color: colors.condition.good },
  { key: "normal", emoji: "😐", color: colors.condition.normal },
  { key: "bad", emoji: "😟", color: colors.condition.bad },
  { key: "very-bad", emoji: "😢", color: colors.condition.veryBad },
];

function ConditionSelector() {
  const [condition, setCondition] = useState<string | null>(null);

  return (
    <View style={{ flexDirection: "row", gap: Spacing.sm }}>
      {CONDITIONS.map((item) => (
        <IconSelect
          key={item.key}
          icon={item.emoji}
          selected={condition === item.key}
          onSelect={() => setCondition(item.key)}
          selectedColor={item.color}
          size="large"
        />
      ))}
    </View>
  );
}
```

### 버튼 조합

```tsx
import { Button, IconButton } from "@/components/atoms";

<View style={{ flexDirection: "row", gap: Spacing.md }}>
  <Button
    title="산책 시작"
    onPress={handleStart}
    variant="primary"
    size="large"
    leftIcon={<PawIcon />}
    fullWidth
  />

  <IconButton
    icon={<SettingsIcon />}
    onPress={handleSettings}
    variant="ghost"
  />
</View>;
```

---

## 애니메이션 특징

모든 컴포넌트는 `react-native-reanimated`를 사용한 네이티브 애니메이션을 지원합니다:

- **바운스**: 눌렀다 뗄 때 통통 튀는 효과
- **흔들림**: 꼬리/발바닥 흔드는 느낌
- **펄스**: 강조 효과
- **페이드**: 부드러운 전환

## 햅틱 피드백

`expo-haptics`를 사용한 촉각 피드백:

- **Light**: 가벼운 터치 (일반 버튼)
- **Medium**: 중간 강도 (선택 변경)
- **Success**: 성공 알림 (완료 액션)

## 접근성

모든 컴포넌트는 다음을 지원합니다:

- 스크린 리더 (VoiceOver, TalkBack)
- 최소 터치 영역 44x44pt
- 색상 대비 WCAG AA 준수
- 키보드 네비게이션 (웹)

---

## 개발 가이드

### 새로운 아톰 컴포넌트 추가

1. 컴포넌트 파일 생성: `components/atoms/MyComponent.tsx`
2. 디자인 토큰 사용: `@/constants/theme`
3. 애니메이션 추가: `react-native-reanimated`
4. 햅틱 추가: `expo-haptics`
5. 타입 정의: `export interface MyComponentProps`
6. index.ts에 export 추가

### 테스트

```bash
# Storybook (예정)
npm run storybook

# 실제 앱에서 테스트
npm run ios
npm run android
```

---

**작성일**: 2025년 10월 22일  
**버전**: 1.0.0  
**상태**: 완료 ✅
