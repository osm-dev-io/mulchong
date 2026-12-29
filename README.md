# 물총칼국수 웹사이트

운영 사이트는 [web/](web/README.md)의 Astro 프로젝트입니다. Node.js 24와 pnpm 10으로 개발합니다.

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

## GitHub Pages 배포

`main` 브랜치에 `web/` 또는 [pages.yml](.github/workflows/pages.yml)의 변경 사항을 푸시하면 GitHub Actions가 `web/dist/`를 [물총칼국수 홈페이지](https://www.mulchong.com/)에 배포합니다.

## 자료 관리

사진과 메뉴판의 [출처 및 승인 범위](reference/SOURCES.md)를 확인하세요. [보관 이미지](reference/legacy/)는 [개발용 이미지 라이브러리](web/README.md#이미지-라이브러리)에서 볼 수 있습니다.
