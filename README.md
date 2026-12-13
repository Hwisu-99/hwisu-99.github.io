# Hwisu Na — Personal Homepage

GitHub Pages용 정적 웹사이트입니다. 별도 패키지 설치나 빌드 과정이 필요하지 않습니다.

## 배포
1. ZIP 압축을 풉니다.
2. https://github.com/Hwisu-99/hwisu-99.github.io 에서 Add file > Upload files를 선택합니다.
3. index.html, style.css, script.js를 Repository 최상위에 올립니다. 기존 index.html은 교체합니다.
4. Commit changes를 누릅니다.
5. Settings > Pages에서 Deploy from a branch / main / (root)를 선택하고 Save합니다. 이미 설정했다면 생략합니다.
6. Actions에서 배포 성공 여부를 확인하고 https://hwisu-99.github.io 에 접속합니다.

## 수정
- index.html: 자기소개, 연구 프로젝트, 연락처 등
- style.css: 색상, 레이아웃, 반응형 디자인
- script.js: 테마 전환 및 장식용 3D 점군
- CV: 실제 CV.pdf를 저장소에 올리고 CV 섹션의 안내 문구를 `<a href="CV.pdf">Download CV (PDF)</a>`로 교체합니다.
- Email: Contact 섹션의 안내 문구를 실제 이메일을 사용하는 mailto 링크로 교체합니다.
- 연구 프로젝트 설명은 연구 방향을 소개하는 초안이며, 발표 또는 공개 전 검토하세요.

기본 테마는 Dark이며 사용자가 선택한 테마는 브라우저 localStorage에 저장됩니다. 외부 폰트나 라이브러리 의존성은 없습니다.
