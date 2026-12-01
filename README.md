# 자스트미디어 (JAST MEDIA)

진로·채용·교육을 읽는 편집 데스크. 정책·제도 브리핑, 채용·산업 동향, 진학·교육 뉴스, 커리어 리포트를 공식 자료 기준으로 정리하는 뉴스·미디어 사이트입니다.

- 라이브: <https://jastmedia.pages.dev/>
- 배포: Cloudflare Pages 프로젝트 `jastmedia` (GitHub `wolhyong/jastmedia.github.io` 연결)
- 빌드: Jekyll 4.3 / `bundle exec jekyll build` / 출력 `_site` / `JEKYLL_ENV=production`

## 구조

```
_config.yml          사이트 설정 (GA4, 서치콘솔, 애드센스 슬롯)
_data/categories.yml 4개 섹션 정의
_data/desk.yml       홈 데스크 노트
_includes/           head·header·footer·SEO 스키마·광고 슬롯
_layouts/            default / post / page / category
_posts/              기사 (Markdown)
category/            섹션 목록 페이지
posts/index.html     전체 기사 아카이브
about / privacy / disclaimer
assets/css/main.css  에디토리얼 신문 레이아웃
assets/js/main.js    모바일 메뉴·목차·읽기 진행률
```

## 기사 쓰기

`_posts/YYYY-MM-DD-slug.md` 파일을 만들고 상단에 다음을 적습니다.

```yaml
---
layout: post
title: "기사 제목"
description: "검색·공유에 쓰이는 1~2문장 요약"
date: 2026-12-02 09:00:00 +0900
categories: [policy-brief]   # policy-brief | job-market | edu-career | career-column
tags: [태그1, 태그2]
kicker: "브리핑"
source_note: "자료 기준일 안내"
keypoints:
  - 핵심 요약 1
  - 핵심 요약 2
---
```

본문은 Markdown으로 쓰고, 강조 박스는 `<div class="note-box">`, 출처 목록은 `<div class="source-list">`를 사용합니다. 목차(TOC)는 본문의 `h2`·`h3`에서 자동으로 생성됩니다.

## 배포

`main` 브랜치에 푸시하면 Cloudflare Pages가 빌드합니다. Git 연동이 끊긴 경우 대시보드의 Deploy Hook으로 배포합니다.

GitHub Pages는 사용하지 않습니다.
