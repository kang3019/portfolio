# 강민권 (Kang Min-gwon) — Developer Portfolio

> 신구대학교 컴퓨터소프트웨어과 (2022136043) 기말과제 포트폴리오 웹사이트 및 제출 자료

- **Live Website**: https://kang3019.github.io/portfolio/
- **GitHub**: https://github.com/kang3019
- **Email**: kang834130@gmail.com

## 참고 문헌 반영 구조 (Information Architecture)
강의자료 4종(국내외 개발자 포트폴리오 레퍼런스, 프론트엔드 취업 포트폴리오 메뉴 구성, 백엔드 개발자 포트폴리오 국내외 사이트 분석, 백엔드 개발자 취업 포트폴리오)의 평가 기준을 통합 설계했습니다.

- **6개 메인 메뉴**: `Home` · `Projects` · `Engineering` · `Tech Stack` · `About` · `Contact`
- **Hybrid 구조**: 간결한 메인 페이지 + 깊이 있는 3개 대표 프로젝트 Case Study 서브페이지(`case-study/*.html`)
- **검증된 사실 기반**: 실제 커밋·테스트(446건)·ADR·KAICTS 2026 논문 결과만 수록하고 미측정 수치·Known Gap을 정직하게 명시

## 폴더 구성
```text
portfolio/
├── index.html                  # 메인 페이지 (반응형 · 다크/라이트 테마 · 키보드 접근성)
├── styles.css                  # 디자인 시스템 및 반응형 레이아웃
├── app.js                      # 탭 전환 · Engineering 필터 · Scroll-spy · 이메일 복사
├── case-study/
│   ├── coachfit.html           # Case Study 01: CoachFit (10단계 상세)
│   ├── slay-the-flutter.html   # Case Study 02: Slay the Flutter
│   └── campusrun.html          # Case Study 03: 지각 5분전 (CampusRun)
├── assets/
│   └── 2022136043_강민권_개발자_포트폴리오_기말과제.pdf
└── submission/                 # 기말과제 제출용 캡쳐 이미지 및 종합 PDF
```
