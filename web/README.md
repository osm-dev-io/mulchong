# 물총칼국수 새 사이트

Astro와 TypeScript를 사용해 정적 HTML을 빌드합니다. Tailwind CSS 4와 daisyUI 5의 기본 `light` 테마를 적용했습니다. 한국어 단일 페이지 사이트입니다.

## 로컬 개발

Node.js 24와 pnpm 10을 사용합니다. 저장소 루트에서 실행합니다.

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

- `src/pages/index.astro`는 `src/layouts/Landing.astro`를 사용합니다.
- 매장, 대표 메뉴, 가맹 절차, 전화번호는 `src/content.ts`에서 관리합니다.
- 매장 목록의 주소와 층수는 각 지점의 네이버 지도에서 확인했습니다. 영업 여부와 메뉴판은 배포 전 다시 확인하세요.
- 매장 약도는 [통계청 2018년 시군구 경계 자료](https://github.com/southkorea/southkorea-maps/tree/master/kostat/2018/json)를 단순화한 정적 이미지입니다. 지점을 추가하거나 이전하면 `src/content.ts`와 `src/assets/stores/store-map.svg`를 함께 수정하세요.
- 가맹 문의는 상담 전화로 연결합니다.
- 사진, 영상, 메뉴판은 기존 사이트 자료를 사용했습니다. 출처와 승인 범위는 [기존 자료 기록](../site/SOURCES.md)을 참고하세요.
- 후기 원문 발췌, 별점, 지점별 네이버 지도 링크는 `src/reviews.ts`에서 관리합니다. 2026년 12월 20일에 네이버 플레이스의 영수증·결제 내역 인증 리뷰를 대조했습니다. 카드 날짜는 네이버에 표시된 방문일이며 배지는 해당 지점의 리뷰 목록으로 연결됩니다. 프로필은 익명으로 표시합니다.
- Tailwind CSS와 daisyUI 설정은 `src/styles/global.css`에 있습니다.
- `pnpm check`로 타입을 확인하고 `pnpm build` 후 `pnpm preview`로 정적 결과물을 확인합니다.

## 이미지 라이브러리

개발 서버를 실행하고 [이미지 라이브러리](http://localhost:4321/assets/)를 엽니다. 개발 서버에서만 제공되므로 정적 빌드와 GitHub Pages에는 관리 화면과 원본 제공 경로가 포함되지 않습니다.

- `web/src/`, `web/public/`, `site/assets/`, `site/public/`, `reference/` 아래의 이미지 파일을 새로고침할 때 다시 읽습니다. 내용이 같은 파일은 한 장으로 묶고 상세 화면에서 모든 경로를 보여줍니다.
- `/`로 검색창에 이동하고, 상세 화면에서 좌우 화살표로 이동하거나 Esc로 닫습니다. 복사한 경로는 저장소 루트 기준입니다. 즐겨찾기는 현재 브라우저에 저장됩니다.
- 목록 저장은 현재 검색 및 필터 결과를 CSV 파일로 내려받습니다. 이미지 원본은 상세 화면에서 받습니다.
- 파일을 추가하면 자동으로 표시됩니다. 별도 한글 이름, 분류, 사용 위치는 `src/library/catalog.ts`의 `labels`에서 관리합니다. 보관 위치는 파일 경로를 기준으로 합니다.
- 가맹 안내 원본은 [참고 자료 지침](../reference/franchise-info/README.md)에 따라 참고 전용으로 구분합니다.

## GitHub Pages

`main`에 `web/` 또는 [배포 워크플로](../.github/workflows/pages.yml) 변경 사항을 푸시하면 GitHub Actions가 `pnpm check`와 `pnpm build`를 실행하고 `web/dist/`만 배포합니다. Actions에서 수동 실행도 가능합니다. 기존 `site/`는 참고용으로 보관합니다.

빌드 시 GitHub Pages에서 받은 주소를 `PAGES_URL`로 전달합니다. 현재 운영 주소에 맞춰 미리 보려면 `web/`에서 다음 명령을 실행합니다.

```sh
PAGES_URL=https://www.mulchong.com/ pnpm build
PAGES_URL=https://www.mulchong.com/ pnpm preview
```

저장소 하위 경로를 테스트할 때는 두 명령 모두 `PAGES_URL=https://osm-dev-io.github.io/mulchong/`을 사용합니다.
