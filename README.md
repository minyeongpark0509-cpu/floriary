# 꽃 도감 (Flower Diary)

꽃 사진을 촬영·업로드하면 Plant.id API로 이름을 찾고, 브라우저 IndexedDB에 저장해 모아보는 모바일 웹앱 MVP입니다.

## 기술 스택

- React + Vite + Tailwind CSS
- IndexedDB (로컬 저장)
- Plant.id API v3
- Vercel 배포

## 시작하기

```bash
npm install
cp .env.example .env   # API 키 설정
npm run dev
```

## 환경 변수

| 변수 | 설명 |
|------|------|
| `VITE_PLANT_ID_API_KEY` | [Plant.id](https://plant.id) API 키 |
| `VITE_NATURE_API_KEY` | [공공데이터포털](https://www.data.go.kr) 식물 API 서비스 키 |

## 배포 (Vercel)

1. GitHub에 푸시
2. Vercel에서 프로젝트 import
3. Environment Variables에 `VITE_PLANT_ID_API_KEY`, `VITE_NATURE_API_KEY` 추가
4. Deploy

## 프로젝트 구조

```
src/
├── components/     # UI 컴포넌트
├── lib/            # IndexedDB, Plant.id API
├── pages/          # 홈, 꽃 이름 찾기, 상세
├── App.jsx         # 라우팅
└── index.css       # 글로벌 스타일 + Tailwind
```
