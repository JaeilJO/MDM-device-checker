# MDM Device Checker

Microsoft Intune에 등록된 기기를 자동으로 점검해, 오래 연결되지 않았거나 보안 정책에 미충족한 기기를 찾아 Slack으로 알림을 보내는 도구입니다.

## 개요

Microsoft Graph API로 관리 중인 단말의 상태를 수집하고, 이상 징후가 있는 기기를 선제적으로 감지해 Slack으로 통보합니다. MDM 운영에서 반복되는 단말 상태 점검을 자동화하는 것이 목표입니다.

## 동작 흐름

```
로그인(토큰 발급) → 기기 목록 수집 → 문제 판단 → 화면 출력 + Slack 알림
```

1. **인증** — Entra ID 앱 등록 자격 증명으로 Graph API 접근 토큰을 획득합니다.
2. **수집** — `managedDevices` 엔드포인트에서 등록된 전체 기기 목록을 조회합니다.
3. **판단** — 각 기기를 두 기준으로 검사합니다.
   - 마지막 동기화가 기준일(기본 7일) 이상 경과 → "오래 연결 없음"
   - 컴플라이언스 상태가 `compliant`가 아님 → "보안 상태 미충족"
4. **알림** — 문제가 있는 기기를 화면과 Slack으로 통보합니다.

## 사용 기술

| 구분      | 기술                                                  |
| --------- | ----------------------------------------------------- |
| 언어      | TypeScript (Node.js)                                  |
| 인증      | Microsoft Entra ID 앱 등록, MSAL (client credentials) |
| API       | Microsoft Graph API                                   |
| 알림      | Slack Incoming Webhook                                |
| 비밀 관리 | dotenv (`.env`) + `.gitignore`                        |

## 프로젝트 구조

```
mdm-device-checker/
├── .env                # 비밀값 (git 제외)
├── .env.example        # 비밀값 템플릿
├── .gitignore
├── index.ts            # 진입점: 전체 흐름 조율
└── src/
    ├── config.ts       # 설정값 로드 (.env)
    ├── types.ts        # 데이터 타입 정의
    ├── auth.ts         # 로그인 / 토큰 발급
    ├── devices.ts      # 기기 목록 조회
    ├── checker.ts      # 문제 판단 로직
    └── slack.ts        # Slack 알림 전송
```

각 파일이 하나의 책임만 갖도록 분리했습니다. 판단 기준을 바꾸려면 `checker.ts`만, 알림 방식을 바꾸려면 `slack.ts`만 수정하면 됩니다.

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example`을 복사해 `.env`를 만들고 값을 채웁니다.

```bash
cp .env.example .env
```

```
TENANT_ID=your-tenant-id
CLIENT_ID=your-client-id
CLIENT_SECRET=your-client-secret
SLACK_WEBHOOK_URL=your-slack-webhook-url
```

- `TENANT_ID`, `CLIENT_ID`, `CLIENT_SECRET` — Entra ID 앱 등록에서 발급
- 필요한 권한: `DeviceManagementManagedDevices.Read.All` (애플리케이션 권한, 관리자 동의 필요)
- `SLACK_WEBHOOK_URL` — Slack Incoming Webhook에서 발급

### 3. 실행

```bash
npx tsx index.ts
```

## 실행 결과 예시

```
등록된 기기 3대

⚠️  문제 있는 기기 1대:
- Win2
    └ 12일째 연결 없음
    └ 보안 상태: noncompliant
```

## 향후 개선 방향

- **선제 조치 자동화** — 감지·알림을 넘어 미사용 단말 정리 등 조치 계층 추가 (dry-run → 승인 → 실행 순의 안전장치 포함)
- **클라우드 스케줄링** — 로컬 cron 대신 Azure Functions Timer Trigger로 상시 자동 실행
- **구성 프로파일 관리** — Wi-Fi / VPN 프로파일을 코드로 배포하는 기능 확장

## 보안

민감 정보(Tenant ID, Client ID, Client Secret, Slack Webhook URL)는 코드에 하드코딩하지 않고 `.env`로 분리했으며, `.gitignore`로 저장소에 올라가지 않도록 차단했습니다.
