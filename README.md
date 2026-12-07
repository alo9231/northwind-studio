# Northwind Studio

Nuxt 3 기반 웹 애플리케이션을 **Nuxt 4 (`app/` 디렉토리 구조)**로 마이그레이션하고, 재사용 가능한 UI 컴포넌트 설계 및 상태 관리 패턴을 적용한 웹 프로젝트입니다.

🔗 **Live Demo:** [https://northwind-studio-five.vercel.app](https://northwind-studio-five.vercel.app)

---

## 🛠️ Tech Stack

* **Framework:** Nuxt 4 (Vue 3 Composition API)
* **Language:** TypeScript (`strict: true`)
* **State Management:** Pinia (`@pinia/nuxt`)
* **Styling:** Custom CSS (`main.css`, CSS Variables & Responsive Layout)
* **Deployment:** Vercel (SPA Static Hosting)

---

## 📂 Project Structure (Nuxt 4 Convention)

Nuxt 4의 새로운 표준 디렉토리 구조(`app/`)를 적용하여 애플리케이션 코드와 설정 파일을 명확히 분리했습니다.

```text
northwind-studio/
├── app/
│   ├── assets/css/          # 전역 스타일 및 디자인 토큰 (main.css)
│   ├── components/          # 재사용 가능한 공통 UI 컴포넌트
│   │   ├── AppAccordion.vue
│   │   ├── AppHeader.vue
│   │   ├── AppModal.vue
│   │   ├── AppPagination.vue
│   │   ├── AppTabs.vue
│   │   └── ContactModal.vue
│   ├── pages/               # 파일 기반 라우팅 페이지
│   │   ├── board/
│   │   │   ├── index.vue    # 게시판 목록 및 페이지네이션
│   │   │   └── [id].vue     # 게시글 상세 페이지
│   │   ├── index.vue        # 메인 랜딩 페이지
│   │   ├── services.vue     # 서비스 소개 페이지
│   │   └── support.vue      # 고객 지원 (FAQ 아코디언 / 탭)
│   ├── stores/              # Pinia 전역 상태 관리 (posts.ts)
│   ├── types/               # TypeScript 인터페이스 정의 (post.ts)
│   ├── utils/               # 비동기 목업 API 유틸리티 (mockApi.ts)
│   └── app.vue              # 루트 레이아웃 및 공통 모달 연결
├── nuxt.config.ts
├── package.json
└── tsconfig.json
