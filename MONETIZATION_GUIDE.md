# InvoiceCraft 무료 배포 & 수익화 실전 가이드

이 프로젝트(`InvoiceCraft`)는 **서버 비용 $0**으로 전 세계 프리랜서에게 서비스할 수 있는 검색 유입형 유틸리티 웹앱입니다. 아래 순서대로 진행하면 자는 동안에도 트래픽과 수익이 쌓이는 자동화 구조를 세팅할 수 있습니다.

---

## 1단계: 무료 배포하기 (비용 $0, 5분 소요)

1. GitHub에 새 저장소를 만들고 이 폴더(`invoicecraft`)를 푸시합니다.
2. **Vercel** 또는 **Cloudflare Pages**에 GitHub 계정으로 로그인합니다.
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy를 누르면 즉시 전 세계 HTTPS 주소가 생성됩니다.
4. *(선택이지만 추천)* Namecheap / Cloudflare Registrar에서 `.com` 또는 `.app` 도메인(연 약 $10)을 연결하면 구글 검색(SEO)과 애드센스 승인에 훨씬 유리합니다.
   - 도메인 연결 후 `public/robots.txt`의 `yourdomain.com`을 본인 도메인으로 변경하세요.

---

## 2단계: 구글 검색 노출(SEO) 세팅

1. **Google Search Console**에 도메인을 등록하고 색인 생성을 요청합니다.
2. 이미 `index.html`에 다음이 적용되어 있습니다:
   - `WebApplication` & `FAQPage` 구조화 데이터(JSON-LD)
   - OpenGraph / Twitter 카드 메타태그
   - `SeoContent.tsx` 내 프리랜서 인보이스 체크리스트 & FAQ 콘텐츠

### 트래픽을 10배 키우는 다음 확장 아이디어 (Programmatic SEO)
초기 버전이 색인되기 시작하면 아래와 같은 **직군별 전용 랜딩 페이지**를 추가하면 검색 유입이 크게 늘어납니다:
- `/freelance-designer-invoice-template` (프리랜서 디자이너용)
- `/software-developer-invoice-generator` (개발자용)
- `/video-editor-invoice-template` (영상 편집자용)
- `/consulting-invoice-generator` (컨설턴트용)

---

## 3단계: 수익화 연결하기 (2중 수익 구조)

### ① 고단가 제휴마케팅 (Affiliate) — 트래픽이 적을 때도 바로 수익 발생
해외 프리랜서는 달러/유로 정산 수수료에 매우 민감하기 때문에, 해외 송금·회계 서비스 제휴 단가가 매우 높습니다.
- **추천 제휴 프로그램**:
  - **Wise Affiliate Program** (프리랜서가 해외 계좌 개설/송금 시 건당 $10~$50+ 커미션)
  - **Payoneer Affiliate Program**
  - **FreshBooks / QuickBooks / Bonsai** (프리랜서 회계·계약 SaaS 제휴, 20~30% 반복 커미션)
- **링크 교체 위치**:
  - `src/components/MonetizationBanner.tsx` 파일 상단의 `AFFILIATE_PARTNERS` 배열에서 `url`을 본인의 제휴 링크로 교체하세요.

### ② Google AdSense (구글 애드센스) — 방문자가 늘수록 완전 자동 수익
비즈니스·인보이스·세무 키워드는 클릭당 단가(CPC)가 높은 편입니다.
- 구글 애드센스 승인 후:
  1. `index.html`의 `<head>`에 애드센스 스크립트를 추가합니다.
  2. `src/components/MonetizationBanner.tsx`의 `#adsense-slot-horizontal` 영역에 애드센스 `<ins>` 태그를 붙여넣으세요.

---

## 4단계: 첫 방문자 1,000명 무료로 모으기 (초기 홍보)

구글 SEO는 보통 1~3개월이 걸리므로, 출시 직후 아래 커뮤니티에 **"No sign-up, 100% browser-private free invoice generator"** 포인트로 소개해 보세요:
1. **Product Hunt**: 무료 유틸리티 도구는 반응이 좋습니다.
2. **Reddit**: `r/freelance`, `r/SideProject`, `r/InternetIsBeautiful`, `r/webdev` (각 서브레딧 홍보 규칙 준수)
3. **Hacker News**: `Show HN: InvoiceCraft – Free, local-first vector PDF invoice generator`
4. **AlternativeTo / Free-for-dev / SaaSHub**: 무료 도구 디렉터리에 등록하면 자연스러운 백링크(SEO 점수 상승)도 함께 얻습니다.
