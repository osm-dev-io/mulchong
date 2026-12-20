# 물총칼국수 새 사이트

Astro와 TypeScript를 사용해 정적 HTML을 빌드합니다. Tailwind CSS 4와 daisyUI 5의 기본 `light` 테마를 적용했습니다. 첫 페이지는 비어 있습니다.

## 로컬 개발

Node.js 24와 pnpm 10을 사용합니다. 저장소 루트에서 실행합니다.

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

- 첫 페이지는 `src/pages/index.astro`에서 편집합니다.
- Tailwind CSS와 daisyUI 설정은 `src/styles/global.css`에 있습니다.
- `pnpm check`로 타입을 확인하고 `pnpm build` 후 `pnpm preview`로 정적 결과물을 확인합니다.

## GitHub Pages

현재 배포는 기존 `site/`를 사용합니다. `web/`만 수정해도 운영 사이트는 바뀌지 않습니다.

저장소 하위 경로에서 확인하려면 `web/`에서 다음 명령을 실행합니다.

```sh
PAGES_URL=https://osm-dev-io.github.io/mulchong/ pnpm build
PAGES_URL=https://osm-dev-io.github.io/mulchong/ pnpm preview
```

나중에 배포 대상을 전환할 때는 `.github/workflows/pages.yml`의 변경 감지 경로와 빌드 폴더를 `web/`으로 바꾸고 Node.js와 pnpm으로 빌드합니다. GitHub Pages의 실제 주소를 `PAGES_URL`로 전달하고 `web/dist/`를 업로드합니다.
