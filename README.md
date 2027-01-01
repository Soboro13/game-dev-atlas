# 게임 개발 용어 도감

**[도감 열기](https://soboro13.github.io/game-dev-atlas/)** · [게임별 적용 사례](https://soboro13.github.io/game-dev-atlas/#games)

800개 용어를 130가지 작업 상황으로 나눴습니다. 한글이나 영문으로 검색하고, 도형 애니메이션과 실제 게임 장면을 번갈아 보며 개념을 비교할 수 있습니다. 대표 적용 사례에는 14개 게임의 사례 228건을 담았습니다.

- [코요테 타임](https://soboro13.github.io/game-dev-atlas/#1-1?m=motion)에서 발판을 벗어난 뒤에도 점프가 되는 조건을 확인해 보세요.
- [컬링](https://soboro13.github.io/game-dev-atlas/#6-15?m=motion)에서 기법에 따라 그리기 대상에서 빠지는 물체를 비교해 보세요.
- [구르기 무적](https://soboro13.github.io/game-dev-atlas/#17-2?m=sources), `공격 선딜`, `슬더스2 덱 빌딩`처럼 게임명과 단어를 조합해 검색하세요. 문장형 질문은 지원하지 않습니다.
- [덱 빌딩](https://soboro13.github.io/game-dev-atlas/#27-13?m=motion&pair=1)에서 도형과 슬레이 더 스파이어 2의 보상 화면을 나란히 볼 수 있습니다. 화면 너비가 1080px보다 좁으면 탭으로 전환합니다.
- [합연산과 곱연산](https://soboro13.github.io/game-dev-atlas/#21-3?m=exercise&values=25,40)처럼 직접 실험할 수 있는 용어는 51개입니다. 실험 후 ‘바이블에 담기’를 열면 규칙 초안과 플레이 검증을 따로 추가할 수 있습니다.
- 다른 사람에게 특정 용어나 사례를 보여 주려면 해당 화면의 주소를 복사해 보내세요.

게임 바이블에 작성한 내용은 현재 브라우저에 저장됩니다. 다른 기기로 옮기려면 MD 내보내기와 불러오기를 사용하세요.

## 자료 안내

800개 용어 모두 도형 시연과 사례 자료가 있습니다. 325개는 도감 안에서 영상이나 그림을 볼 수 있고, 나머지 475개에는 도형과 함께 읽을 수 있는 원문이 있습니다. 카드의 **사례 원문**을 누르거나 도형 아래의 게임 이름을 누르면 관찰 지점과 출처를 확인할 수 있습니다. 게임별 대표 사례 228건은 별도 메뉴에서 볼 수 있습니다.

- [단차 오르기](https://soboro13.github.io/game-dev-atlas/#1-17?m=sources)에서 Quake III Arena가 낮은 턱을 넘는 코드를 확인해 보세요.
- [텍스처 필터링](https://soboro13.github.io/game-dev-atlas/#18-2?m=video)에서 Mass Effect 3의 길바닥을 비교한 뒤, 사례 원문에서 Minecraft의 설정을 살펴보세요.
- [죄수의 딜레마](https://soboro13.github.io/game-dev-atlas/#26-12?m=motion)에서 한 명만 쉴 때와 두 명이 모두 쉴 때 점수가 어떻게 변하는지 비교해 보세요.

보강한 항목에는 게임 장면·규칙, 개발 자료, 사례 분석, 샘플 게임을 구분해 표시합니다. 실제 게임 규칙을 바탕으로 한 예시 계산과 개발 도구의 샘플은 해당 출시작의 내부 동작을 입증하지 않습니다.

새 그림의 출처는 [Godot과 WaveFunctionCollapse 자료 표기](media/study/o6/CREDITS.txt), [MIT 라이선스](media/study/o6/LICENSE-WFC.txt), [Nicky Case의 The Evolution of Trust](https://ncase.me/trust/)에서 확인할 수 있습니다.

[초기 용어 목록](https://x.com/ziwenxu_/status/2129076297951322265)과 각 항목에 표시한 출처를 참고했습니다. 도형과 수치 예시에는 원리를 설명하기 위해 단순화한 부분이 있습니다. 일부 영상은 공개용으로 소리를 제외했습니다. 소리 비교 탭에서 별도의 예시 음원을 들을 수 있습니다.

게임 화면, 영상, 발표 자료 등 외부 자료의 권리는 각 권리자에게 있습니다. 출처는 각 자료의 상세 화면에서 확인할 수 있습니다.

## 로컬에서 열기

저장소 전체를 내려받아 압축을 풀고 `index.html`을 브라우저에서 엽니다. 별도의 빌드 과정은 없습니다. 원문 링크를 열려면 인터넷 연결이 필요합니다. 대표 사례의 자료 연결은 `node check-case-videos.cjs`로 검사합니다.

개발용 검사 `node check-study.cjs`는 Chrome과 프로젝트에 설치한 `playwright-core`를 사용합니다. 오프라인에서 용어별 도형, 비교 쌍, 학습 순서, 자료 연결, 실험 출력과 주소 복원을 검사합니다.
