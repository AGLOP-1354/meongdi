# 멍디 프론트엔드 개발 명세서

## 목차
1. [기술 스택](#1-기술-스택)
2. [프로젝트 구조](#2-프로젝트-구조)
3. [데이터 모델](#3-데이터-모델)
4. [상태 관리](#4-상태-관리)
5. [네비게이션](#5-네비게이션)
6. [화면별 구현 명세](#6-화면별-구현-명세)
7. [핵심 컴포넌트](#7-핵심-컴포넌트)
8. [서비스 모듈](#8-서비스-모듈)
9. [API 연동](#9-api-연동)
10. [성능 최적화](#10-성능-최적화)
11. [테스팅](#11-테스팅)
12. [빌드 & 배포](#12-빌드--배포)

---

## 1. 기술 스택

### 1.1 코어 프레임워크
```json
{
  "framework": "React Native",
  "platform": "Expo SDK 50+",
  "language": "TypeScript 5.3+",
  "navigation": "Expo Router (file-based routing)"
}
```

**선택 이유**:
- Expo: 빠른 개발, OTA 업데이트, 네이티브 기능 쉬운 접근
- TypeScript: 타입 안정성, 리팩토링 용이
- Expo Router: 파일 기반 라우팅으로 직관적 구조

### 1.2 주요 라이브러리

#### UI & 스타일링
```json
{
  "ui-components": "react-native-paper 5.x",
  "animations": "@react-native-reanimated/reanimated 3.x",
  "gestures": "react-native-gesture-handler 2.x",
  "svg": "react-native-svg 14.x",
  "icons": "@expo/vector-icons"
}
```

#### 상태 관리
```json
{
  "global-state": "zustand 4.x",
  "server-state": "@tanstack/react-query 5.x",
  "forms": "react-hook-form 7.x"
}
```

#### 위치 & 지도
```json
{
  "location": "expo-location 16.x",
  "maps": "react-native-maps 1.x",
  "background-location": "expo-task-manager"
}
```

#### 데이터 & 스토리지
```json
{
  "local-db": "@op-engineering/op-sqlite",
  "async-storage": "@react-native-async-storage/async-storage",
  "secure-storage": "expo-secure-store"
}
```

#### 미디어 & 권한
```json
{
  "camera": "expo-image-picker 14.x",
  "permissions": "expo-permissions",
  "haptics": "expo-haptics",
  "notifications": "expo-notifications"
}
```

#### 유틸리티
```json
{
  "date": "date-fns 3.x",
  "http": "axios 1.x",
  "validation": "zod 3.x",
  "i18n": "i18next, react-i18next"
}
```

### 1.3 개발 도구
```json
{
  "linter": "eslint 8.x + @typescript-eslint",
  "formatter": "prettier 3.x",
  "testing": "jest + @testing-library/react-native",
  "e2e": "detox (Phase 2)",
  "api-mock": "msw 2.x",
  "env": "expo-constants + dotenv"
}
```

---

## 2. 프로젝트 구조

```
/Users/ethan/meongdi/
├── app/                          # Expo Router 파일 기반 라우팅
│   ├── (auth)/                   # 인증 그룹
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   └── _layout.tsx
│   ├── (tabs)/                   # 메인 탭 그룹
│   │   ├── index.tsx             # 홈 (산책 시작)
│   │   ├── timeline.tsx          # 타임라인
│   │   ├── report.tsx            # 리포트
│   │   ├── settings.tsx          # 설정
│   │   └── _layout.tsx
│   ├── (walk)/                   # 산책 그룹
│   │   ├── tracking.tsx          # 산책 진행 중
│   │   ├── complete.tsx          # 산책 완료 상세 입력
│   │   └── detail/[id].tsx       # 산책 기록 상세
│   ├── onboarding/
│   │   ├── welcome.tsx
│   │   ├── permissions.tsx
│   │   └── dog-profile.tsx
│   ├── _layout.tsx               # 루트 레이아웃
│   └── +not-found.tsx
│
├── components/                   # 재사용 컴포넌트
│   ├── ui/                       # 기본 UI 컴포넌트
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── BottomSheet.tsx
│   │   └── index.ts
│   ├── walk/                     # 산책 관련 컴포넌트
│   │   ├── WalkMap.tsx
│   │   ├── WalkTimer.tsx
│   │   ├── WalkStats.tsx
│   │   └── WalkCard.tsx
│   ├── form/                     # 폼 컴포넌트
│   │   ├── PoopSelector.tsx
│   │   ├── ConditionSelector.tsx
│   │   ├── PhotoUploader.tsx
│   │   └── QuickMemoTemplates.tsx
│   └── report/                   # 리포트 컴포넌트
│       ├── MonthlyStats.tsx
│       ├── PoopPattern.tsx
│       └── BadgeList.tsx
│
├── lib/                          # 핵심 로직
│   ├── stores/                   # Zustand stores
│   │   ├── useWalkStore.ts
│   │   ├── useAuthStore.ts
│   │   ├── useDogStore.ts
│   │   └── useSettingsStore.ts
│   ├── services/                 # 비즈니스 로직
│   │   ├── locationService.ts
│   │   ├── walkService.ts
│   │   ├── weatherService.ts
│   │   ├── storageService.ts
│   │   └── syncService.ts
│   ├── hooks/                    # Custom hooks
│   │   ├── useLocation.ts
│   │   ├── useWalkTracking.ts
│   │   ├── usePermissions.ts
│   │   └── useOfflineSync.ts
│   ├── api/                      # API 클라이언트
│   │   ├── client.ts
│   │   ├── auth.ts
│   │   ├── walks.ts
│   │   └── types.ts
│   ├── database/                 # SQLite 로컬 DB
│   │   ├── schema.ts
│   │   ├── migrations.ts
│   │   └── queries.ts
│   └── utils/                    # 유틸리티
│       ├── format.ts
│       ├── validation.ts
│       ├── permissions.ts
│       └── calculations.ts
│
├── constants/                    # 상수
│   ├── theme.ts                  # 디자인 토큰
│   ├── config.ts                 # 앱 설정
│   └── enums.ts                  # Enum 정의
│
├── types/                        # TypeScript 타입
│   ├── walk.ts
│   ├── dog.ts
│   ├── user.ts
│   └── global.d.ts
│
├── assets/                       # 정적 리소스
│   ├── images/
│   ├── icons/
│   └── fonts/
│
└── __tests__/                    # 테스트
    ├── components/
    ├── services/
    └── hooks/
```

---

## 3. 데이터 모델

### 3.1 TypeScript 타입 정의

#### User (사용자)
```typescript
// types/user.ts
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  premium: boolean;
  premiumExpiresAt?: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}
```

#### Dog (반려견)
```typescript
// types/dog.ts
export enum DogGender {
  MALE = 'male',
  FEMALE = 'female',
  NEUTERED_MALE = 'neutered_male',
  NEUTERED_FEMALE = 'neutered_female',
}

export interface Dog {
  id: string;
  userId: string;
  name: string;
  breed?: string;
  birthDate?: Date;
  gender?: DogGender;
  weight?: number; // kg
  profilePhoto?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Walk (산책 기록)
```typescript
// types/walk.ts
export enum WalkStatus {
  IN_PROGRESS = 'in_progress',
  PAUSED = 'paused',
  COMPLETED = 'completed',
}

export enum PoopType {
  NONE = 'none',
  POOP = 'poop',
  PEE = 'pee',
  BOTH = 'both',
}

export enum Condition {
  VERY_GOOD = 'very_good',    // 😊
  GOOD = 'good',              // 🙂
  NORMAL = 'normal',          // 😐
  BAD = 'bad',                // 😟
  VERY_BAD = 'very_bad',      // 😢
}

export interface LocationPoint {
  latitude: number;
  longitude: number;
  timestamp: Date;
  accuracy?: number;
}

export interface Walk {
  id: string;
  dogId: string;
  userId: string;
  
  // 자동 수집 데이터
  startTime: Date;
  endTime?: Date;
  duration: number; // seconds
  distance: number; // meters
  averageSpeed: number; // km/h
  path: LocationPoint[];
  
  // 날씨 정보
  weather?: {
    condition: string; // 'sunny', 'cloudy', 'rainy', etc.
    temperature: number;
    humidity?: number;
  };
  
  // 사용자 입력 데이터
  poopType?: PoopType;
  condition?: Condition;
  memo?: string;
  photos?: string[]; // URL or local path
  
  // 메타 데이터
  status: WalkStatus;
  synced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WalkStats {
  totalCount: number;
  totalDistance: number;
  totalDuration: number;
  averageDistance: number;
  averageDuration: number;
}
```

#### Report (리포트)
```typescript
// types/report.ts
export interface MonthlyReport {
  year: number;
  month: number;
  dogId: string;
  
  stats: WalkStats;
  
  poopPattern: {
    poopCount: number;
    peeCount: number;
    noneCount: number;
  };
  
  conditionDistribution: {
    [key in Condition]: number;
  };
  
  mostFrequentTime: {
    hour: number;
    count: number;
  };
  
  badges: Badge[];
}

export interface Badge {
  id: string;
  type: string; // '7_day_streak', 'month_50km', etc.
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}
```

### 3.2 SQLite 스키마

```sql
-- database/schema.ts
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  premium INTEGER DEFAULT 0,
  premium_expires_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS dogs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  name TEXT NOT NULL,
  breed TEXT,
  birth_date TEXT,
  gender TEXT,
  weight REAL,
  profile_photo TEXT,
  notes TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE TABLE IF NOT EXISTS walks (
  id TEXT PRIMARY KEY,
  dog_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT,
  duration INTEGER,
  distance REAL,
  average_speed REAL,
  path TEXT, -- JSON string
  weather TEXT, -- JSON string
  poop_type TEXT,
  condition TEXT,
  memo TEXT,
  photos TEXT, -- JSON array string
  status TEXT NOT NULL,
  synced INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (dog_id) REFERENCES dogs (id),
  FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE INDEX idx_walks_dog_id ON walks(dog_id);
CREATE INDEX idx_walks_start_time ON walks(start_time);
CREATE INDEX idx_walks_synced ON walks(synced);

CREATE TABLE IF NOT EXISTS sync_queue (
  id TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL, -- 'walk', 'dog', etc.
  entity_id TEXT NOT NULL,
  operation TEXT NOT NULL, -- 'create', 'update', 'delete'
  payload TEXT NOT NULL, -- JSON string
  retry_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL
);
```

---

## 4. 상태 관리

### 4.1 Zustand Stores

#### Walk Store (산책 상태)
```typescript
// lib/stores/useWalkStore.ts
import { create } from 'zustand';
import { Walk, WalkStatus, LocationPoint } from '@/types/walk';

interface WalkState {
  // 현재 산책
  currentWalk: Walk | null;
  isTracking: boolean;
  isPaused: boolean;
  
  // Actions
  startWalk: (dogId: string) => Promise<void>;
  pauseWalk: () => void;
  resumeWalk: () => void;
  endWalk: () => Promise<Walk>;
  updatePath: (point: LocationPoint) => void;
  updateStats: (distance: number, duration: number) => void;
  
  // 완료 후 상세 입력
  saveWalkDetails: (details: Partial<Walk>) => Promise<void>;
}

export const useWalkStore = create<WalkState>((set, get) => ({
  currentWalk: null,
  isTracking: false,
  isPaused: false,
  
  startWalk: async (dogId: string) => {
    // 구현은 실제 코딩 시 작성
  },
  
  // ... 나머지 구현
}));
```

#### Auth Store
```typescript
// lib/stores/useAuthStore.ts
interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  checkAuth: () => Promise<void>;
}
```

#### Dog Store
```typescript
// lib/stores/useDogStore.ts
interface DogState {
  dogs: Dog[];
  selectedDog: Dog | null;
  
  fetchDogs: () => Promise<void>;
  selectDog: (dogId: string) => void;
  addDog: (dog: Omit<Dog, 'id' | 'createdAt'>) => Promise<Dog>;
  updateDog: (dogId: string, updates: Partial<Dog>) => Promise<void>;
  deleteDog: (dogId: string) => Promise<void>;
}
```

#### Settings Store
```typescript
// lib/stores/useSettingsStore.ts
interface SettingsState {
  // GPS 설정
  locationUpdateInterval: number; // seconds
  batterySaverMode: boolean;
  
  // 알림 설정
  walkReminder: boolean;
  reminderTime: string; // HH:mm
  
  // 앱 설정
  theme: 'light' | 'dark' | 'auto';
  language: 'ko' | 'en';
  
  updateSettings: (settings: Partial<SettingsState>) => void;
}
```

### 4.2 React Query (서버 상태)

```typescript
// lib/api/hooks.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// 산책 기록 목록 조회
export function useWalks(dogId: string, filters?: WalkFilters) {
  return useQuery({
    queryKey: ['walks', dogId, filters],
    queryFn: () => api.walks.getList(dogId, filters),
    staleTime: 5 * 60 * 1000, // 5분
  });
}

// 산책 기록 생성
export function useCreateWalk() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (walk: Omit<Walk, 'id'>) => api.walks.create(walk),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['walks'] });
    },
  });
}

// 월별 리포트 조회
export function useMonthlyReport(dogId: string, year: number, month: number) {
  return useQuery({
    queryKey: ['report', dogId, year, month],
    queryFn: () => api.reports.getMonthly(dogId, year, month),
    staleTime: 60 * 60 * 1000, // 1시간
  });
}
```

---

## 5. 네비게이션

### 5.1 네비게이션 구조

```typescript
// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(walk)" />
      <Stack.Screen name="onboarding" />
    </Stack>
  );
}
```

```typescript
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { Icon } from '@/components/ui';
import { Colors } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          height: 56,
          borderTopWidth: 1,
          borderTopColor: Colors.borderSecondary,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '홈',
          tabBarIcon: ({ color, size }) => (
            <Icon name="paw" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="timeline"
        options={{
          title: '기록',
          tabBarIcon: ({ color, size }) => (
            <Icon name="calendar" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: '리포트',
          tabBarIcon: ({ color, size }) => (
            <Icon name="chart" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: '설정',
          tabBarIcon: ({ color, size }) => (
            <Icon name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

### 5.2 네비게이션 헬퍼

```typescript
// lib/utils/navigation.ts
import { router } from 'expo-router';

export const navigate = {
  toWalkTracking: () => router.push('/(walk)/tracking'),
  toWalkComplete: (walkId: string) => router.push(`/(walk)/complete?id=${walkId}`),
  toWalkDetail: (walkId: string) => router.push(`/(walk)/detail/${walkId}`),
  toLogin: () => router.replace('/(auth)/login'),
  toHome: () => router.replace('/(tabs)'),
  back: () => router.back(),
};
```

---

## 6. 화면별 구현 명세

### 6.1 홈 화면 (산책 시작)

**파일**: `app/(tabs)/index.tsx`

**UI 구성**:
```typescript
export default function HomeScreen() {
  const { selectedDog } = useDogStore();
  const { startWalk, isTracking } = useWalkStore();
  const { weather } = useWeather();
  const { weeklyGoal, progress } = useWeeklyGoal();
  
  return (
    <ScrollView style={styles.container}>
      {/* 상단: 날씨 카드 */}
      <WeatherCard weather={weather} />
      
      {/* 주간 목표 */}
      <WeeklyGoalProgress goal={weeklyGoal} progress={progress} />
      
      {/* 메인: 산책 시작 버튼 */}
      <View style={styles.mainSection}>
        <StartWalkButton
          onPress={() => startWalk(selectedDog.id)}
          disabled={isTracking}
        />
      </View>
      
      {/* 최근 산책 미리보기 */}
      <RecentWalkPreview />
    </ScrollView>
  );
}
```

**컴포넌트 요구사항**:
- `StartWalkButton`: 화면의 50% 크기, Primary 컬러, 발바닥 아이콘
- `WeatherCard`: 날씨 아이콘 + 기온 + 메시지
- `WeeklyGoalProgress`: 진행률 바 + "이번 주 3/5회"
- `RecentWalkPreview`: 마지막 산책 1개 작은 카드

**상태 관리**:
- 선택된 강아지 정보
- 산책 중 여부 확인
- 날씨 정보 (API)
- 주간 목표 진행률

**액션**:
- 산책 시작 버튼 클릭 → GPS 권한 확인 → 산책 추적 화면 이동
- 최근 산책 카드 클릭 → 상세 화면 이동

### 6.2 산책 추적 화면

**파일**: `app/(walk)/tracking.tsx`

**UI 구성**:
```typescript
export default function WalkTrackingScreen() {
  const { currentWalk, isPaused, pauseWalk, resumeWalk, endWalk } = useWalkStore();
  const { location, path } = useWalkTracking();
  
  return (
    <View style={styles.container}>
      {/* 전체 화면 지도 */}
      <WalkMap
        initialRegion={location}
        path={path}
        showUserLocation
      />
      
      {/* 상단 오버레이: 타이머 */}
      <View style={styles.topOverlay}>
        <WalkTimer duration={currentWalk?.duration || 0} />
      </View>
      
      {/* 하단 오버레이: 통계 + 컨트롤 */}
      <View style={styles.bottomOverlay}>
        <WalkStats
          distance={currentWalk?.distance || 0}
          speed={currentWalk?.averageSpeed || 0}
        />
        
        <View style={styles.controls}>
          <Button
            variant="secondary"
            onPress={isPaused ? resumeWalk : pauseWalk}
          >
            {isPaused ? '재개' : '일시정지'}
          </Button>
          
          <Button
            variant="danger"
            onPress={handleEndWalk}
            onLongPress={() => {}} // 2초 길게 눌러야 작동
          >
            종료
          </Button>
        </View>
      </View>
    </View>
  );
}
```

**핵심 로직**:
- GPS 추적: 5초마다 위치 업데이트
- 거리 계산: Haversine 공식
- 백그라운드 추적: `expo-task-manager`
- 배터리 절약: 설정에 따라 업데이트 주기 조정

**권한 요구**:
- `Location.requestForegroundPermissionsAsync()`
- `Location.requestBackgroundPermissionsAsync()`

**안전 장치**:
- 종료 버튼: 2초 길게 눌러야 작동 (오작동 방지)
- GPS 신호 약함 경고 표시
- 배터리 20% 이하 시 절전 모드 권장

### 6.3 산책 완료 상세 입력 화면

**파일**: `app/(walk)/complete.tsx`

**UI 구성**:
```typescript
export default function WalkCompleteScreen() {
  const { id } = useLocalSearchParams();
  const { saveWalkDetails } = useWalkStore();
  const { control, handleSubmit } = useForm<WalkDetailsForm>();
  
  return (
    <ScrollView style={styles.container}>
      {/* 상단: 경로 지도 썸네일 */}
      <WalkMapThumbnail walkId={id} />
      
      {/* 통계 카드 */}
      <WalkSummaryCard walkId={id} />
      
      {/* 입력 폼 */}
      <View style={styles.form}>
        {/* 배변 여부 (필수) */}
        <FormSection title="배변 여부">
          <PoopSelector control={control} name="poopType" />
        </FormSection>
        
        {/* 컨디션 (선택) */}
        <FormSection title="컨디션">
          <ConditionSelector control={control} name="condition" />
        </FormSection>
        
        {/* 메모 (선택) */}
        <FormSection title="메모">
          <QuickMemoTemplates onSelect={setMemo} />
          <TextArea
            control={control}
            name="memo"
            placeholder="오늘 산책은 어땠나요?"
            maxLength={200}
          />
        </FormSection>
        
        {/* 사진 (선택) */}
        <FormSection title="사진">
          <PhotoUploader
            control={control}
            name="photos"
            maxPhotos={5}
          />
        </FormSection>
      </View>
      
      {/* 하단 액션 버튼 */}
      <View style={styles.actions}>
        <Button
          variant="primary"
          onPress={handleSubmit(onSave)}
        >
          저장
        </Button>
        <Button
          variant="text"
          onPress={onSaveLater}
        >
          나중에 작성
        </Button>
      </View>
    </ScrollView>
  );
}
```

**폼 유효성 검사**:
```typescript
const schema = z.object({
  poopType: z.enum(['none', 'poop', 'pee', 'both']),
  condition: z.enum(['very_good', 'good', 'normal', 'bad', 'very_bad']).optional(),
  memo: z.string().max(200).optional(),
  photos: z.array(z.string()).max(5).optional(),
});
```

**자동 임시 저장**:
- 입력 중 3초마다 자동 저장
- 앱 종료 시 로컬 스토리지에 저장
- 재진입 시 복원

### 6.4 타임라인 화면

**파일**: `app/(tabs)/timeline.tsx`

**UI 구성**:
```typescript
export default function TimelineScreen() {
  const { selectedDog } = useDogStore();
  const [filters, setFilters] = useState<WalkFilters>({});
  const { data: walks, isLoading, refetch } = useWalks(selectedDog.id, filters);
  
  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <MonthSelector value={filters.month} onChange={setMonth} />
        <FilterButton onPress={openFilterModal} />
      </View>
      
      {/* 이번 달 통계 */}
      <MonthSummary walks={walks} />
      
      {/* 산책 카드 리스트 */}
      <FlashList
        data={walks}
        renderItem={({ item }) => (
          <WalkCard
            walk={item}
            onPress={() => navigate.toWalkDetail(item.id)}
            onEdit={() => handleEdit(item.id)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        estimatedItemSize={140}
        onRefresh={refetch}
        refreshing={isLoading}
      />
    </View>
  );
}
```

**WalkCard 구성**:
```typescript
interface WalkCardProps {
  walk: Walk;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function WalkCard({ walk, onPress, onEdit, onDelete }: WalkCardProps) {
  return (
    <Swipeable
      renderLeftActions={() => <EditAction onPress={onEdit} />}
      renderRightActions={() => <DeleteAction onPress={onDelete} />}
    >
      <Card onPress={onPress}>
        <View style={styles.dateSection}>
          <Text style={styles.day}>{format(walk.startTime, 'd')}</Text>
          <Text style={styles.weekday}>{format(walk.startTime, 'EEE')}</Text>
        </View>
        
        <View style={styles.contentSection}>
          <WalkMapThumbnail path={walk.path} size="small" />
          
          <View style={styles.stats}>
            <Text>{(walk.distance / 1000).toFixed(2)} km</Text>
            <Text>{formatDuration(walk.duration)}</Text>
          </View>
          
          <View style={styles.icons}>
            <WeatherIcon condition={walk.weather?.condition} />
            <PoopIcon type={walk.poopType} />
            <ConditionIcon condition={walk.condition} />
          </View>
          
          {walk.photos && walk.photos.length > 0 && (
            <PhotoThumbnails photos={walk.photos.slice(0, 3)} />
          )}
        </View>
      </Card>
    </Swipeable>
  );
}
```

**필터 기능**:
- 날짜 범위 (최근 1주일, 1개월, 3개월, 전체)
- 배변 여부
- 컨디션

### 6.5 월별 리포트 화면

**파일**: `app/(tabs)/report.tsx`

**UI 구성**:
```typescript
export default function ReportScreen() {
  const { selectedDog } = useDogStore();
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const { data: report } = useMonthlyReport(
    selectedDog.id,
    selectedMonth.getFullYear(),
    selectedMonth.getMonth() + 1
  );
  
  if (!report) return <LoadingSpinner />;
  
  return (
    <ScrollView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>
          {format(selectedMonth, 'M월')} 산책 리포트
        </Text>
        <ShareButton onPress={shareReport} />
      </View>
      
      {/* 섹션 1: 산책 통계 */}
      <ReportSection title="산책 통계" backgroundColor="#FFF4E0">
        <StatsGrid>
          <StatCard
            label="총 산책 횟수"
            value={report.stats.totalCount}
            unit="회"
            trend={calculateTrend(report.stats.totalCount)}
          />
          <StatCard
            label="총 이동 거리"
            value={(report.stats.totalDistance / 1000).toFixed(1)}
            unit="km"
          />
          <StatCard
            label="총 산책 시간"
            value={formatHours(report.stats.totalDuration)}
            unit="시간"
          />
        </StatsGrid>
        
        <MostFrequentTime time={report.mostFrequentTime} />
      </ReportSection>
      
      {/* 섹션 2: 그래프 */}
      <ReportSection title="일별 산책 거리">
        <BarChart
          data={getDailyDistances(report)}
          height={200}
          color={Colors.primary}
        />
      </ReportSection>
      
      {/* 섹션 3: 배변 패턴 */}
      <ReportSection title="배변 패턴" backgroundColor="#E0F7F6">
        <DonutChart
          data={[
            { label: '대변', value: report.poopPattern.poopCount, color: '#8D6E63' },
            { label: '소변', value: report.poopPattern.peeCount, color: '#FFD54F' },
            { label: '미배변', value: report.poopPattern.noneCount, color: '#BDBDBD' },
          ]}
        />
      </ReportSection>
      
      {/* 섹션 4: 컨디션 분석 */}
      <ReportSection title="컨디션 분석">
        <ConditionDistributionChart data={report.conditionDistribution} />
      </ReportSection>
      
      {/* 섹션 5: 산책 지도 */}
      <ReportSection title="산책 지도">
        <MonthlyWalkMap walks={report.walks} />
      </ReportSection>
      
      {/* 섹션 6: 뱃지 */}
      <ReportSection title="이번 달 획득 뱃지">
        <BadgeList badges={report.badges} />
      </ReportSection>
      
      {/* 하단 메시지 */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>이번 달도 수고했어요! 🐾</Text>
      </View>
    </ScrollView>
  );
}
```

**리포트 공유 기능**:
```typescript
async function shareReport() {
  // 1. 리포트를 이미지로 캡처
  const imageUri = await captureRef(reportRef, {
    format: 'png',
    quality: 1,
  });
  
  // 2. 공유
  await Sharing.shareAsync(imageUri);
}
```

**애니메이션**:
- 숫자 카운트업 (1초)
- 그래프 드로잉 애니메이션
- 뱃지 획득 시 Scale + Confetti

---

## 7. 핵심 컴포넌트

### 7.1 Button

```typescript
// components/ui/Button.tsx
import { Pressable, Text, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

interface ButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'text' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  size = 'medium',
}: ButtonProps) {
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  
  const handlePressIn = () => {
    scale.value = withSpring(0.95);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };
  
  const handlePressOut = () => {
    scale.value = withSpring(1);
  };
  
  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[
          styles.button,
          styles[variant],
          styles[size],
          disabled && styles.disabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={getTextColor(variant)} />
        ) : (
          <Text style={[styles.text, styles[`${variant}Text`]]}>
            {children}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#FFB84D',
    shadowColor: '#FFB84D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  medium: {
    height: 56,
    paddingHorizontal: 24,
  },
  // ... 나머지 스타일
});
```

### 7.2 Card

```typescript
// components/ui/Card.tsx
interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({ children, onPress, style }: CardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, style]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
});
```

### 7.3 WalkMap

```typescript
// components/walk/WalkMap.tsx
import MapView, { Polyline, Marker } from 'react-native-maps';

interface WalkMapProps {
  initialRegion: Region;
  path: LocationPoint[];
  showUserLocation?: boolean;
  interactive?: boolean;
}

export function WalkMap({
  initialRegion,
  path,
  showUserLocation = false,
  interactive = true,
}: WalkMapProps) {
  const mapRef = useRef<MapView>(null);
  
  useEffect(() => {
    if (path.length > 0) {
      // 경로에 맞춰 지도 확대/축소
      mapRef.current?.fitToCoordinates(
        path.map(p => ({ latitude: p.latitude, longitude: p.longitude })),
        { edgePadding: { top: 50, right: 50, bottom: 50, left: 50 } }
      );
    }
  }, [path]);
  
  return (
    <MapView
      ref={mapRef}
      style={styles.map}
      initialRegion={initialRegion}
      showsUserLocation={showUserLocation}
      scrollEnabled={interactive}
      zoomEnabled={interactive}
    >
      {path.length > 0 && (
        <Polyline
          coordinates={path}
          strokeColor="#FFB84D"
          strokeWidth={4}
        />
      )}
      
      {path.length > 0 && (
        <>
          <Marker coordinate={path[0]} title="시작" />
          <Marker coordinate={path[path.length - 1]} title="종료" />
        </>
      )}
    </MapView>
  );
}
```

### 7.4 PoopSelector

```typescript
// components/form/PoopSelector.tsx
interface PoopSelectorProps {
  value: PoopType;
  onChange: (value: PoopType) => void;
}

export function PoopSelector({ value, onChange }: PoopSelectorProps) {
  const options = [
    { value: 'poop', icon: '💩', label: '대변', color: '#8D6E63' },
    { value: 'pee', icon: '💧', label: '소변', color: '#FFD54F' },
    { value: 'both', icon: '✅', label: '대소변', color: '#4CAF50' },
    { value: 'none', icon: '❌', label: '안함', color: '#BDBDBD' },
  ];
  
  return (
    <View style={styles.container}>
      {options.map(option => (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value as PoopType)}
          style={[
            styles.option,
            value === option.value && { backgroundColor: option.color },
          ]}
        >
          <Text style={styles.icon}>{option.icon}</Text>
          <Text style={styles.label}>{option.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
  },
  option: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 32,
  },
  label: {
    fontSize: 14,
    marginTop: 4,
  },
});
```

---

## 8. 서비스 모듈

### 8.1 Location Service

```typescript
// lib/services/locationService.ts
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';

const LOCATION_TRACKING = 'location-tracking';

class LocationService {
  private isTracking = false;
  private subscription: Location.LocationSubscription | null = null;
  
  async requestPermissions(): Promise<boolean> {
    const { status: foreground } = await Location.requestForegroundPermissionsAsync();
    if (foreground !== 'granted') return false;
    
    const { status: background } = await Location.requestBackgroundPermissionsAsync();
    return background === 'granted';
  }
  
  async startTracking(callback: (location: LocationPoint) => void): Promise<void> {
    if (this.isTracking) return;
    
    this.subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: 5000, // 5초
        distanceInterval: 10, // 10m
      },
      (location) => {
        callback({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          timestamp: new Date(location.timestamp),
          accuracy: location.coords.accuracy ?? undefined,
        });
      }
    );
    
    this.isTracking = true;
  }
  
  async startBackgroundTracking(): Promise<void> {
    await Location.startLocationUpdatesAsync(LOCATION_TRACKING, {
      accuracy: Location.Accuracy.BestForNavigation,
      timeInterval: 5000,
      distanceInterval: 10,
      foregroundService: {
        notificationTitle: '산책 중',
        notificationBody: '멍디가 산책을 기록하고 있어요',
      },
    });
  }
  
  stopTracking(): void {
    this.subscription?.remove();
    this.subscription = null;
    this.isTracking = false;
  }
  
  calculateDistance(points: LocationPoint[]): number {
    let total = 0;
    for (let i = 1; i < points.length; i++) {
      total += this.haversine(points[i - 1], points[i]);
    }
    return total;
  }
  
  private haversine(point1: LocationPoint, point2: LocationPoint): number {
    const R = 6371e3; // 지구 반지름 (m)
    const φ1 = (point1.latitude * Math.PI) / 180;
    const φ2 = (point2.latitude * Math.PI) / 180;
    const Δφ = ((point2.latitude - point1.latitude) * Math.PI) / 180;
    const Δλ = ((point2.longitude - point1.longitude) * Math.PI) / 180;
    
    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    
    return R * c;
  }
}

export const locationService = new LocationService();

// 백그라운드 태스크 정의
TaskManager.defineTask(LOCATION_TRACKING, ({ data, error }) => {
  if (error) {
    console.error(error);
    return;
  }
  if (data) {
    const { locations } = data as any;
    // Store에 위치 업데이트
  }
});
```

### 8.2 Weather Service

```typescript
// lib/services/weatherService.ts
import axios from 'axios';

interface WeatherData {
  condition: string;
  temperature: number;
  humidity: number;
}

class WeatherService {
  private apiKey = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
  
  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            lat,
            lon,
            appid: this.apiKey,
            units: 'metric',
            lang: 'kr',
          },
        }
      );
      
      return {
        condition: this.mapCondition(response.data.weather[0].main),
        temperature: Math.round(response.data.main.temp),
        humidity: response.data.main.humidity,
      };
    } catch (error) {
      console.error('Weather fetch error:', error);
      return {
        condition: 'unknown',
        temperature: 0,
        humidity: 0,
      };
    }
  }
  
  private mapCondition(condition: string): string {
    const mapping: Record<string, string> = {
      Clear: 'sunny',
      Clouds: 'cloudy',
      Rain: 'rainy',
      Snow: 'snowy',
      Drizzle: 'drizzle',
    };
    return mapping[condition] || 'unknown';
  }
}

export const weatherService = new WeatherService();
```

### 8.3 Storage Service (로컬 DB)

```typescript
// lib/services/storageService.ts
import { open } from '@op-engineering/op-sqlite';

class StorageService {
  private db = open({ name: 'meongdi.db' });
  
  async initialize(): Promise<void> {
    // 스키마 생성 (위 3.2 참조)
    await this.db.execute(CREATE_USERS_TABLE);
    await this.db.execute(CREATE_DOGS_TABLE);
    await this.db.execute(CREATE_WALKS_TABLE);
    await this.db.execute(CREATE_SYNC_QUEUE_TABLE);
  }
  
  // Walks
  async saveWalk(walk: Walk): Promise<void> {
    await this.db.execute(
      `INSERT INTO walks (id, dog_id, user_id, start_time, ...) VALUES (?, ?, ?, ?, ...)`,
      [walk.id, walk.dogId, walk.userId, walk.startTime.toISOString(), ...]
    );
  }
  
  async getWalks(dogId: string, filters?: WalkFilters): Promise<Walk[]> {
    let query = 'SELECT * FROM walks WHERE dog_id = ?';
    const params: any[] = [dogId];
    
    if (filters?.startDate) {
      query += ' AND start_time >= ?';
      params.push(filters.startDate.toISOString());
    }
    
    if (filters?.endDate) {
      query += ' AND start_time <= ?';
      params.push(filters.endDate.toISOString());
    }
    
    query += ' ORDER BY start_time DESC';
    
    const result = await this.db.execute(query, params);
    return result.rows._array.map(this.rowToWalk);
  }
  
  private rowToWalk(row: any): Walk {
    return {
      id: row.id,
      dogId: row.dog_id,
      userId: row.user_id,
      startTime: new Date(row.start_time),
      endTime: row.end_time ? new Date(row.end_time) : undefined,
      duration: row.duration,
      distance: row.distance,
      averageSpeed: row.average_speed,
      path: JSON.parse(row.path),
      weather: row.weather ? JSON.parse(row.weather) : undefined,
      poopType: row.poop_type as PoopType,
      condition: row.condition as Condition,
      memo: row.memo,
      photos: row.photos ? JSON.parse(row.photos) : undefined,
      status: row.status as WalkStatus,
      synced: row.synced === 1,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    };
  }
}

export const storageService = new StorageService();
```

### 8.4 Sync Service (오프라인 동기화)

```typescript
// lib/services/syncService.ts
import NetInfo from '@react-native-community/netinfo';

class SyncService {
  private isSyncing = false;
  
  async start(): Promise<void> {
    NetInfo.addEventListener(state => {
      if (state.isConnected && !this.isSyncing) {
        this.sync();
      }
    });
  }
  
  private async sync(): Promise<void> {
    this.isSyncing = true;
    
    try {
      // 1. Sync queue에서 대기 중인 작업 가져오기
      const queue = await storageService.getSyncQueue();
      
      // 2. 각 작업 실행
      for (const item of queue) {
        try {
          await this.syncItem(item);
          await storageService.removeSyncQueueItem(item.id);
        } catch (error) {
          // 재시도 카운트 증가
          await storageService.incrementRetryCount(item.id);
          
          // 3회 실패 시 에러 로깅
          if (item.retry_count >= 3) {
            console.error('Sync failed after 3 retries:', item);
          }
        }
      }
      
      // 3. 서버에서 최신 데이터 가져오기 (pull)
      await this.pullFromServer();
      
    } finally {
      this.isSyncing = false;
    }
  }
  
  private async syncItem(item: SyncQueueItem): Promise<void> {
    switch (item.entity_type) {
      case 'walk':
        if (item.operation === 'create') {
          await api.walks.create(JSON.parse(item.payload));
        } else if (item.operation === 'update') {
          await api.walks.update(item.entity_id, JSON.parse(item.payload));
        } else if (item.operation === 'delete') {
          await api.walks.delete(item.entity_id);
        }
        break;
      // ... 다른 entity 처리
    }
  }
}

export const syncService = new SyncService();
```

---

## 9. API 연동

### 9.1 API Client

```typescript
// lib/api/client.ts
import axios from 'axios';
import { useAuthStore } from '@/lib/stores/useAuthStore';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: 토큰 추가
apiClient.interceptors.request.use(
  (config) => {
    const { tokens } = useAuthStore.getState();
    if (tokens?.accessToken) {
      config.headers.Authorization = `Bearer ${tokens.accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: 토큰 갱신
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        await useAuthStore.getState().refreshToken();
        return apiClient(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);
```

### 9.2 API Endpoints

```typescript
// lib/api/walks.ts
export const walksApi = {
  // 산책 목록 조회
  getList: async (dogId: string, filters?: WalkFilters) => {
    const { data } = await apiClient.get(`/dogs/${dogId}/walks`, {
      params: filters,
    });
    return data;
  },
  
  // 산책 생성
  create: async (walk: Omit<Walk, 'id'>) => {
    const { data } = await apiClient.post('/walks', walk);
    return data;
  },
  
  // 산책 수정
  update: async (walkId: string, updates: Partial<Walk>) => {
    const { data } = await apiClient.patch(`/walks/${walkId}`, updates);
    return data;
  },
  
  // 산책 삭제
  delete: async (walkId: string) => {
    await apiClient.delete(`/walks/${walkId}`);
  },
  
  // 산책 상세 조회
  getDetail: async (walkId: string) => {
    const { data } = await apiClient.get(`/walks/${walkId}`);
    return data;
  },
};

// lib/api/reports.ts
export const reportsApi = {
  getMonthly: async (dogId: string, year: number, month: number) => {
    const { data } = await apiClient.get(`/dogs/${dogId}/reports/monthly`, {
      params: { year, month },
    });
    return data;
  },
};

// lib/api/auth.ts
export const authApi = {
  login: async (email: string, password: string) => {
    const { data } = await apiClient.post('/auth/login', { email, password });
    return data;
  },
  
  signup: async (email: string, password: string, name: string) => {
    const { data } = await apiClient.post('/auth/signup', { email, password, name });
    return data;
  },
  
  refreshToken: async (refreshToken: string) => {
    const { data } = await apiClient.post('/auth/refresh', { refreshToken });
    return data;
  },
  
  logout: async () => {
    await apiClient.post('/auth/logout');
  },
};
```

---

## 10. 성능 최적화

### 10.1 이미지 최적화

```typescript
// components/OptimizedImage.tsx
import { Image } from 'expo-image';

export function OptimizedImage({ uri, ...props }: ImageProps) {
  return (
    <Image
      source={{ uri }}
      contentFit="cover"
      transition={200}
      cachePolicy="memory-disk"
      {...props}
    />
  );
}
```

### 10.2 리스트 최적화

- `FlashList` 사용 (react-native에서 가장 빠른 리스트)
- `estimatedItemSize` 지정
- `keyExtractor` 최적화
- `windowSize` 조정

### 10.3 번들 크기 최적화

```javascript
// metro.config.js
module.exports = {
  transformer: {
    minifierConfig: {
      compress: {
        drop_console: true, // Production에서 console.log 제거
      },
    },
  },
};
```

### 10.4 메모리 최적화

```typescript
// 큰 객체는 useMemo로 캐싱
const processedData = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);

// 콜백은 useCallback으로 메모이제이션
const handlePress = useCallback(() => {
  // ...
}, [dependencies]);
```

---

## 11. 테스팅

### 11.1 유닛 테스트

```typescript
// __tests__/services/locationService.test.ts
import { locationService } from '@/lib/services/locationService';

describe('LocationService', () => {
  describe('calculateDistance', () => {
    it('should calculate correct distance between two points', () => {
      const points = [
        { latitude: 37.5665, longitude: 126.9780, timestamp: new Date() },
        { latitude: 37.5675, longitude: 126.9790, timestamp: new Date() },
      ];
      
      const distance = locationService.calculateDistance(points);
      expect(distance).toBeGreaterThan(0);
      expect(distance).toBeLessThan(200); // ~150m 예상
    });
  });
});
```

### 11.2 컴포넌트 테스트

```typescript
// __tests__/components/Button.test.tsx
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '@/components/ui/Button';

describe('Button', () => {
  it('should call onPress when pressed', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <Button onPress={onPress}>Click me</Button>
    );
    
    fireEvent.press(getByText('Click me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
  
  it('should be disabled when disabled prop is true', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <Button onPress={onPress} disabled>Click me</Button>
    );
    
    fireEvent.press(getByText('Click me'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
```

### 11.3 E2E 테스트 (Phase 2)

```typescript
// e2e/walk.test.ts
describe('Walk Flow', () => {
  it('should start and complete a walk', async () => {
    await device.launchApp();
    
    // 1. 산책 시작
    await element(by.id('start-walk-button')).tap();
    await waitFor(element(by.id('walk-tracking-screen')))
      .toBeVisible()
      .withTimeout(2000);
    
    // 2. 5초 대기
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // 3. 산책 종료
    await element(by.id('end-walk-button')).longPress();
    
    // 4. 상세 입력
    await element(by.id('poop-selector-poop')).tap();
    await element(by.id('save-button')).tap();
    
    // 5. 타임라인에서 확인
    await element(by.id('tab-timeline')).tap();
    await expect(element(by.id('walk-card-0'))).toBeVisible();
  });
});
```

---

## 12. 빌드 & 배포

### 12.1 환경 변수

```env
# .env.development
EXPO_PUBLIC_API_URL=http://localhost:3000/api
EXPO_PUBLIC_WEATHER_API_KEY=your_dev_key

# .env.production
EXPO_PUBLIC_API_URL=https://api.meongdi.com/api
EXPO_PUBLIC_WEATHER_API_KEY=your_prod_key
```

### 12.2 EAS Build

```json
// eas.json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "env": {
        "APP_ENV": "development"
      }
    },
    "preview": {
      "distribution": "internal",
      "env": {
        "APP_ENV": "staging"
      }
    },
    "production": {
      "env": {
        "APP_ENV": "production"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your@email.com",
        "ascAppId": "1234567890",
        "appleTeamId": "ABCD1234"
      },
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json",
        "track": "internal"
      }
    }
  }
}
```

### 12.3 빌드 명령어

```bash
# Development 빌드
eas build --profile development --platform ios

# Production 빌드
eas build --profile production --platform all

# 스토어 제출
eas submit --platform ios --profile production
```

### 12.4 OTA 업데이트

```bash
# 업데이트 배포
eas update --branch production --message "Bug fixes"

# 특정 버전으로 롤백
eas update:rollback --branch production
```

---

## 13. 코딩 컨벤션

### 13.1 파일 네이밍

```
컴포넌트: PascalCase (Button.tsx)
Hooks: camelCase with 'use' prefix (useWalkTracking.ts)
Utils: camelCase (formatDate.ts)
Types: PascalCase (Walk.ts)
Constants: UPPER_SNAKE_CASE (API_BASE_URL)
```

### 13.2 컴포넌트 구조

```typescript
// 1. Imports
import React from 'react';
import { View } from 'react-native';

// 2. Types
interface Props {
  // ...
}

// 3. Component
export function ComponentName({ prop1, prop2 }: Props) {
  // 3.1 Hooks
  const [state, setState] = useState();
  const query = useQuery();
  
  // 3.2 Handlers
  const handlePress = () => {
    // ...
  };
  
  // 3.3 Effects
  useEffect(() => {
    // ...
  }, []);
  
  // 3.4 Render helpers
  const renderItem = () => {
    // ...
  };
  
  // 3.5 JSX
  return (
    <View>
      {/* ... */}
    </View>
  );
}

// 4. Styles
const styles = StyleSheet.create({
  // ...
});
```

### 13.3 Import 순서

```typescript
// 1. React & React Native
import React from 'react';
import { View, Text } from 'react-native';

// 2. Third-party
import { useQuery } from '@tanstack/react-query';

// 3. Components
import { Button, Card } from '@/components/ui';

// 4. Hooks & Utils
import { useWalkStore } from '@/lib/stores/useWalkStore';
import { formatDate } from '@/lib/utils/format';

// 5. Types
import type { Walk } from '@/types/walk';

// 6. Styles & Assets
import { styles } from './styles';
```

---

## 14. Phase별 개발 우선순위

### Phase 1 (MVP - 8주)

#### Week 1-2: 기본 인프라
- [x] 프로젝트 초기 세팅 (Expo, TypeScript, ESLint)
- [x] 디자인 시스템 구축 (theme, UI 컴포넌트)
- [x] 네비게이션 구조
- [x] 인증 (로그인/회원가입)
- [x] 반려견 프로필 등록

#### Week 3-4: 산책 기록 핵심 기능
- [x] GPS 추적 엔진
- [x] 산책 시작/종료
- [x] 실시간 경로 표시
- [x] 로컬 DB 저장
- [x] 백그라운드 추적

#### Week 5-6: 상세 기록 & 타임라인
- [x] 산책 완료 후 상세 입력
- [x] 타임라인 화면
- [x] 산책 카드 컴포넌트
- [x] 필터링 기능
- [x] 오프라인 동기화

#### Week 7-8: 폴리싱
- [x] 온보딩 플로우
- [x] 권한 요청 UX
- [x] 애니메이션 & 햅틱
- [x] 버그 수정
- [x] 베타 테스트

### Phase 2 (3개월 후 - 8주)

- [ ] 월별 리포트 (차트, 통계)
- [ ] 산책 목표 설정
- [ ] 날씨 기반 추천
- [ ] 프리미엄 기능
- [ ] 이미지 공유 기능

### Phase 3 (6개월 후 - 8주)

- [ ] 산책 친구 찾기
- [ ] 산책 챌린지
- [ ] 경로 추천
- [ ] 건강 대시보드

---

## 15. 참고 자료

### 공식 문서
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Router](https://docs.expo.dev/router/introduction/)

### 라이브러리
- [Zustand](https://github.com/pmndrs/zustand)
- [React Query](https://tanstack.com/query/latest)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [FlashList](https://shopify.github.io/flash-list/)

### 도구
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [EAS Submit](https://docs.expo.dev/submit/introduction/)
- [EAS Update](https://docs.expo.dev/eas-update/introduction/)

---

**문서 버전**: v1.0  
**최종 수정일**: 2025년 10월 21일  
**작성자**: 프론트엔드 팀  
**상태**: 개발 준비 완료

