/* Further reading and worked examples for game feel, play and interface design. */
Object.assign(window.atlasDepth, {
  '1-1': {
    topics: [
      {"name":"접지 유예의 소모 (Jump grace timer)","body":"발이 닿아 있는 동안 유예 시간을 갱신하고 점프를 실행하면 남은 시간을 지운다. 낭떠러지에서 걸어 나온 뒤에는 한 번 뛸 수 있지만, 그 점프 직후 다시 눌러도 한 번 더 뛰지는 않는다."}
    ],
    sources: [
      {"title":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/"},
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-2': {
    topics: [
      {"name":"선입력의 수명 (Buffer lifetime)","body":"버튼을 누른 시점부터 착지까지의 간격을 바꿔 본다. 너무 일찍 누른 입력까지 살아 있으면 착지 후 멈추고 싶어도 캐릭터가 다시 뛴다."},
      {"name":"버튼 유지 조건 (Hold through landing)","body":"셀레스트 개발자가 시연한 예에서는 착지 직전에 누른 점프 버튼을 착지 때까지 유지한다. 한 번 눌렀다 뗀 입력까지 저장하는 설계와 구별해 검사할 수 있다."}
    ],
    sources: [
      {"title":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/"},
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-3': {
    topics: [
      {"name":"명령과 실행 주체 (Command object)","body":"버튼 번호를 바로 재생 동작에 연결하는 대신 ‘점프’ 같은 명령을 보관할 수 있다. 같은 입력 기록을 다른 캐릭터에게 보내면 각 캐릭터의 상태에 맞춰 명령을 처리할 수 있다."},
      {"name":"버퍼 소비 (Input consumption)","body":"회복 동작 중 받은 입력을 다음 공격 시작 때 꺼내고 비운다. 공격 버튼을 한 번만 눌렀는데 후속기가 두 번 나가면 같은 입력을 여러 번 읽었는지 확인한다."}
    ],
    sources: [
      {"title":"Robert Nystrom · Command","url":"https://gameprogrammingpatterns.com/command.html"},
      {"title":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/"}
    ]
  },
  '1-4': {
    topics: [
      {"name":"정지 중 피격 떨림 (Hitstop vibration)","body":"사쿠라이의 발차기 예시에서 공격자는 다리를 뻗은 자세를 잠시 유지하지만 상대 머리는 그 사이에도 흔들린다. 정지 시간과 피격 부위의 흔들림을 따로 조절하면 어느 쪽이 맞았는지 읽힌다."}
    ],
    sources: [
      {"title":"사쿠라이 마사히로 · Eight Hit Stop Techniques","url":"https://www.youtube.com/watch?v=tycbMSjDDLg"}
    ]
  },
  '1-5': {
    topics: [
      {"name":"실루엣과 명암 대비 (Silhouette contrast)","body":"닿기 직전과 직후의 평상색 프레임 사이에 접촉점만 밝은 그림을 넣어 본다. 전체 화면을 연속으로 반전시키는 방식은 섬광 자극을 늘리므로 반복 타격에서도 대비를 어디에 얼마나 쓰는지 따로 확인한다."}
    ],
    sources: [
      {"title":"IBM Design Language · Classic animation principles","url":"https://www.ibm.com/design/language/animation/classic-principles/"},
      {"title":"Microsoft · Xbox Accessibility Guideline 118","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/118"}
    ]
  },
  '1-6': {
    topics: [
      {"name":"충격량의 비선형 변환 (Trauma to amplitude)","body":"작은 충격은 약하게, 연속된 큰 충격은 뚜렷하게 보이도록 누적량의 제곱을 흔들림 폭에 쓰는 방법이 있다. 충격을 두 번 연달아 줬을 때 정해 둔 최대 흔들림을 넘는지 비교한다."},
      {"name":"움직임 강도 설정 (Shake intensity)","body":"카메라 흔들림을 줄였을 때에도 방패의 반동이나 충돌음이 남아야 타격 시점을 읽을 수 있다."}
    ],
    sources: [
      {"title":"Squirrel Eiserloh · Math for Game Programmers, Juicing Your Cameras with Math","url":"https://www.youtube.com/watch?v=tu-Qe66AvtY"},
      {"title":"Microsoft · Xbox Accessibility Guideline 117","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117"}
    ]
  },
  '1-7': {
    topics: [
      {"name":"앞보기 시간 (Lookahead time)","body":"현재 이동을 짧은 시간 앞으로 예측해 화면 중심을 잡는다. 달리는 방향의 장애물은 먼저 보이지만 제자리 보행의 작은 흔들림도 움직임으로 읽힐 수 있어 예측 신호를 평활화한다."}
    ],
    sources: [
      {"title":"Unity Cinemachine · Framing Transposer","url":"https://docs.unity3d.com/Packages/com.unity.cinemachine@2.9/manual/CinemachineBodyFramingTransposer.html"}
    ]
  },
  '1-8': {
    topics: [
      {"name":"데드존 (Dead zone)","body":"화면 중앙의 허용 구역 안에서는 대상이 움직여도 카메라가 따라가지 않는다. 제자리에서 좌우로 한 발씩 옮겨 보면 작은 움직임에 화면이 밀리지 않는다."},
      {"name":"축별 감쇠 (Axis damping)","body":"가로와 세로에 서로 다른 추적 시간을 준다. 짧게 뛰어도 수평선은 안정적인 반면, 빠른 엘리베이터에서는 세로 감쇠가 커서 발판을 늦게 따라갈 수 있다."}
    ],
    sources: [
      {"title":"Unity Cinemachine · Framing Transposer","url":"https://docs.unity3d.com/Packages/com.unity.cinemachine@2.9/manual/CinemachineBodyFramingTransposer.html"}
    ]
  },
  '1-9': {
    topics: [
      {"name":"목표 속도 접근 (Approach target speed)","body":"목표 속도까지 한 물리 갱신에서 바꿀 수 있는 속도량을 제한한다. 같은 최고 속도여도 그 제한이 작으면 짧은 발판에서 끝까지 달려도 최고 속도에 도달하지 못한다."}
    ],
    sources: [
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-10': {
    topics: [
      {"name":"가속과 감속의 분리 (Acceleration and reduction)","body":"최고 속도에 도달할 때 쓰는 값과 초과 속도를 줄이는 값을 따로 둘 수 있다. 빠른 대시 직후 같은 방향을 계속 눌러도 걷기 최고 속도로 서서히 돌아가는 모습에서 차이가 드러난다."}
    ],
    sources: [
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-11': {
    topics: [
      {"name":"공중 가속 배율 (Air acceleration multiplier)","body":"지상과 공중의 목표 속도가 같아도 공중에서는 그 속도에 접근하는 양을 줄일 수 있다. 오른쪽으로 뛰다가 왼쪽을 누르면 방향 전환보다 먼저 기존 속도가 줄고, 짧은 점프는 반전 전에 끝난다."}
    ],
    sources: [
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-12': {
    topics: [
      {"name":"상승 속도 유지 시간 (Variable jump timer)","body":"일정 시간 동안 버튼을 유지하는 동안만 상승 속도를 보전하는 구현이 있다. 같은 발판에서 짧게 누른 경우와 오래 누른 경우를 겹치면 출발 직후는 같고 최대 높이에서 갈라진다."}
    ],
    sources: [
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-13': {
    topics: [
      {"name":"정점 속도 구간 (Apex velocity band)","body":"높이 좌표 대신 수직 속도의 절댓값이 작은 구간을 정점으로 잡을 수 있다. 셀레스트처럼 점프 버튼을 유지할 때만 중력을 낮추면 같은 점프에서도 버튼을 놓은 궤적과 체공 시간이 달라진다."}
    ],
    sources: [
      {"title":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/"},
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-14': {
    topics: [
      {"name":"최대 낙하 속도 (Terminal fall speed)","body":"셀레스트의 이동 코드에서는 아래를 눌렀을 때 일반 최대 낙하 속도 부근에서 더 빠른 낙하 한도를 향해 바뀐다. 점프 시작 직후 아래를 누르는 것과 이미 오래 떨어진 뒤 누르는 결과가 다르다."}
    ],
    sources: [
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-15': {
    topics: [
      {"name":"보정 탐색 거리 (Corner correction distance)","body":"머리만 천장 귀퉁이에 걸렸을 때 옆으로 조금씩 떨어진 후보 위치가 비는지 찾는다. 같은 모서리에서도 겹침 폭을 허용 거리보다 크게 하면 보정이 사라져야 한다."},
      {"name":"방향별 보정 (Directional correction)","body":"셀레스트는 위로 뛸 때 천장에 걸리는 경우와 수평 대시가 발판 끝에 걸리는 경우를 구분한다. 앞은 옆으로, 뒤는 위로 약간 보정해 원래 이동을 잇는다."}
    ],
    sources: [
      {"title":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/"},
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-16': {
    topics: [
      {"name":"감지 거리와 붙는 위치 (Grab detection and snap)","body":"셀레스트의 벽 잡기는 진행 방향의 짧은 거리에서 잡을 수 있는 면을 검사하고, 잡기 시작 때 벽 쪽으로 조금 붙인다. 난간 잡기도 손이 닿았다고 인정할 범위와 매달린 뒤 손이 놓일 자리를 따로 정하면, 여유를 줘도 손이 허공에 남지 않는다."}
    ],
    sources: [
      {"title":"Maddy Makes Games · Celeste Player.cs","url":"https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs"}
    ]
  },
  '1-17': {
    topics: [
      {"name":"단차 허용 높이 (Step offset)","body":"같은 단차 높이 설정에서 계단 한 칸의 높이만 조금씩 키워 본다. 한계 아래에서는 걷기로 올라가고, 한계를 넘으면 점프나 다른 경로가 필요하다."},
      {"name":"충돌 껍질 (Skin width)","body":"캐릭터와 벽의 미세한 겹침을 어느 정도 허용하면 계단 가장자리의 떨림과 끼임을 줄일 수 있다. 값이 지나치게 작으면 낮은 턱에서도 이동이 끊길 수 있다."}
    ],
    sources: [
      {"title":"Unity · Character Controller component reference","url":"https://docs.unity3d.com/Manual/class-CharacterController.html"}
    ]
  },
  '1-18': {
    topics: [
      {"name":"지면에 붙이기 (Floor snapping)","body":"경사 꼭대기를 넘어 내리막에 진입할 때 아래 방향의 짧은 탐색으로 바닥 접촉을 유지한다. 탐색 거리가 부족하면 작은 굴곡에서도 잠깐 공중 상태가 된다."},
      {"name":"경사 속도 정책 (Constant speed on slope)","body":"경사면을 따라 잰 속도를 평지와 같게 유지할지 정한다. 같은 시간 이동한 거리를 경사면 위에서 재면, 화면 가로 거리만 비교했을 때와 다른 결과가 보인다."}
    ],
    sources: [
      {"title":"Godot Engine · CharacterBody2D","url":"https://docs.godotengine.org/en/stable/classes/class_characterbody2d.html"},
      {"title":"Unity · Character Controller component reference","url":"https://docs.unity3d.com/Manual/class-CharacterController.html"}
    ]
  },
  '1-19': {
    topics: [
      {"name":"로망 캔슬의 상태별 차이 (Roman Cancel types)","body":"길티기어 스트라이브에서는 공격이 닿았을 때 쓰는 빨간 로망 캔슬과 가드 중 쓰는 노란 로망 캔슬의 용도가 다르다. 같은 명령을 콤보 도중과 수비 도중에 써서 누가 먼저 다음 행동을 얻는지 비교한다."}
    ],
    sources: [
      {"title":"Arc System Works · Guilty Gear -Strive- How to Play","url":"https://www.guiltygear.com/ggst/en/howto/"}
    ]
  },
  '1-20': {
    topics: [
      {"name":"예비 동작 (Anticipation)","body":"크게 던지기 전에 팔을 뒤로 빼면 던질 방향과 시작 시점이 먼저 읽힌다. 예고를 늘릴수록 상대가 피할 여유도 커진다."},
      {"name":"후속 동작 (Follow-through)","body":"몸통이 멎은 뒤에도 긴 망토 끝은 뒤늦게 움직인다. 멈추는 부위의 순서를 바꾸면 재질과 무게 인상이 달라진다."},
      {"name":"목표 통과 (Overshoot)","body":"캐릭터가 고개를 돌릴 때 시선이 목표를 조금 지난 뒤 되돌아온다. 주동작 뒤에 다른 부위가 따라오는 후속 동작과 구분할 수 있다."}
    ],
    sources: [
      {"title":"John Lasseter · Principles of Traditional Animation Applied to 3D Computer Animation","url":"https://cgvr.cs.uni-bremen.de/teaching/cg_literatur/Principles%20of%20traditional%20animation%20applied%20to%203D%20computer%20animation.pdf"},
      {"title":"MDN · Easing functions","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function"}
    ]
  },
  '1-21': {
    topics: [
      {"name":"부피 보존 (Volume preservation)","body":"둥근 공을 세로로 눌렀다면 가로 폭을 함께 늘린다. 두 축을 모두 줄이면 화면에서 공이 찌그러진 느낌보다 작아진 느낌이 강해진다."}
    ],
    sources: [
      {"title":"John Lasseter · Principles of Traditional Animation Applied to 3D Computer Animation","url":"https://cgvr.cs.uni-bremen.de/teaching/cg_literatur/Principles%20of%20traditional%20animation%20applied%20to%203D%20computer%20animation.pdf"}
    ]
  },
  '1-22': {
    topics: [
      {"name":"곡선의 접선 기울기 (Easing slope)","body":"가로축이 경과 시간, 세로축이 이동 비율이면 기울기가 순간 속도를 뜻한다. 같은 거리의 패널이라도 끝부분이 평평한 곡선은 도착 직전에 천천히 움직인다."},
      {"name":"단계형 변화 (Step easing)","body":"연속 곡선 대신 정해진 구간 경계에서만 값을 바꿀 수 있다. 네 칸짜리 게이지에 쓰면 부드럽게 미는 패널과 달리 한 칸씩 끊어 차오른다."}
    ],
    sources: [
      {"title":"MDN · Easing functions","url":"https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function"}
    ]
  },
  '1-23': {
    topics: [
      {"name":"축별 루트 추출 (Bake Into Pose)","body":"점프 클립의 높이 변화는 포즈에 남기고 수평 이동만 게임 캐릭터에 적용할 수 있다. 실제 충돌체 높이까지 물리로 움직일 때 애니메이션의 높이를 다시 더하면 발이 두 번 떠오른다."},
      {"name":"회전과 이동 분리 (Root transform rotation)","body":"방향 전환 클립의 루트 회전을 가져올지 정한다. 회전이 포즈에만 남으면 몸은 돌아 보이는데 다음 이동 방향은 그대로일 수 있다."}
    ],
    sources: [
      {"title":"Unity · Root Motion, how it works","url":"https://docs.unity3d.com/Manual/RootMotion.html"}
    ]
  },
  '1-24': {
    topics: [
      {"name":"검색 특성과 가중치 (Pose search channels)","body":"발의 위치·속도와 앞으로 갈 궤적을 함께 비교한다. 목표 궤적에 큰 비중을 주면 급회전을 빨리 찾지만 현재 발 디딤과 차이가 큰 샘플로 전환될 수 있다."},
      {"name":"동작 자료의 범위 (Database coverage)","body":"느린 좌회전 자료만 있는 데이터베이스에서 전력 질주 우회전을 요구해 본다. 검색 가중치를 조정해도 자료에 없는 동작은 직접 선택할 수 없다."}
    ],
    sources: [
      {"title":"Epic Games · Motion Matching","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/motion-matching-in-unreal-engine"}
    ]
  },
  '1-25': {
    topics: [
      {"name":"무릎 굽힘 방향 (Hint)","body":"발목의 목표 위치만 같아도 무릎은 다른 방향으로 꺾일 수 있다. 계단 위에 발을 고정한 채 무릎 힌트를 옆으로 옮겨 굽힘면 변화를 본다."},
      {"name":"접지 가중치 (IK weight)","body":"디딘 발은 목표 위치의 영향을 높이고, 앞으로 내딛는 발은 낮춘다. 두 발 모두 계속 강하게 고정하면 보행 애니메이션이 발을 떼도 제자리에 묶인다."}
    ],
    sources: [
      {"title":"Unity Animation Rigging · Two Bone IK Constraint","url":"https://docs.unity3d.com/Packages/com.unity.animation.rigging@1.2/manual/constraints/TwoBoneIKConstraint.html"}
    ]
  },
  '1-26': {
    topics: [
      {"name":"몸통과 말단의 역할 (Procedural pose adjustment)","body":"몸의 이동 경로와 발의 접촉 목표를 따로 정하면 같은 걸음도 바닥 높이에 맞춰 달라진다. 디딤발이 몸통을 매 순간 그대로 따라가면 바닥을 쓸고 가는 모습이 보인다."}
    ],
    sources: [
      {"title":"Unity · Exploring procedural design in Rain World","url":"https://unity.com/blog/exploring-procedural-design-rain-world"},
      {"title":"Unity Animation Rigging · Two Bone IK Constraint","url":"https://docs.unity3d.com/Packages/com.unity.animation.rigging@1.2/manual/constraints/TwoBoneIKConstraint.html"}
    ]
  },
  '1-27': {
    topics: [
      {"name":"수동 관절 제한 (Joint limits)","body":"쓰러지는 팔의 굽힘 각도를 제한하면 충돌 후에도 팔꿈치가 뒤집히는 자세를 막는다. 제한이 너무 작으면 몸 전체가 한 덩어리처럼 넘어간다."},
      {"name":"목표 자세 구동 (Spring–damper drive)","body":"목표 각도로 되돌리는 스프링과 흔들림을 줄이는 감쇠를 나눠 조절한다. 같은 밀침에도 감쇠가 낮으면 서려는 몸이 목표 자세 양옆으로 여러 번 흔들린다."}
    ],
    sources: [
      {"title":"Unity · Configurable Joint","url":"https://docs.unity3d.com/Manual/class-ConfigurableJoint.html"}
    ]
  },
  '1-28': {
    topics: [
      {"name":"같은 규칙으로 연출 비교 (Juice comparison)","body":"벽돌의 체력과 공의 속도를 고정한 채 깨질 때의 음, 파편, 짧은 크기 변화만 하나씩 켠다. 점수나 난도 변화 없이 어느 반응이 명중을 읽기 쉽게 했는지 비교할 수 있다."}
    ],
    sources: [
      {"title":"Martin Jonasson · Petri Purho · Juice it or lose it","url":"https://www.youtube.com/watch?v=Fy0aCDmgnxg"}
    ]
  },
  '1-29': {
    topics: [
      {"name":"감각 간 중복 단서 (Multisensory cues)","body":"방어 성공을 소리, 실루엣 변화, 진동으로 함께 알린다. 각각을 하나씩 껐을 때에도 성공과 실패를 구별할 수 있어야 상황이나 기기에 따라 한 채널을 놓쳐도 된다."}
    ],
    sources: [
      {"title":"Microsoft · Xbox Accessibility Guideline 103","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103"},
      {"title":"Naughty Dog · The Last of Us Part II accessibility features","url":"https://blog.playstation.com/2020/06/09/the-last-of-us-part-ii-accessibility-features-detailed/"}
    ]
  },
  '1-30': {
    topics: [
      {"name":"두 모터의 주파수 차이 (Dual-motor rumble)","body":"XInput 패드의 왼쪽 모터는 낮은 주파수, 오른쪽은 높은 주파수 진동을 낸다. 같은 시간이라도 묵직한 바닥 충격과 잘게 떨리는 표면을 서로 다른 모터 조합으로 전달할 수 있다."}
    ],
    sources: [
      {"title":"Microsoft · XINPUT_VIBRATION structure","url":"https://learn.microsoft.com/en-us/windows/win32/api/xinput/ns-xinput-xinput_vibration"},
      {"title":"Microsoft · Xbox Accessibility Guideline 103","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103"}
    ]
  },
  '1-31': {
    topics: [
      {"name":"트리거 저항 (Trigger resistance)","body":"활시위가 팽팽해지는 구간과 줄을 놓는 순간의 저항 변화를 대비시킨다. 진동이 손잡이에서 울리는 경우와 달리 손가락으로 눌러 가는 과정 자체에서 상태를 읽는다."},
      {"name":"조작 대안 (Alternative input)","body":"저항을 끄거나 별도 버튼으로 바꾼 뒤에도 완전히 당긴 시점을 알 수 있도록 활의 자세나 소리를 함께 준다."}
    ],
    sources: [
      {"title":"PlayStation · DualSense wireless controller","url":"https://www.playstation.com/en-us/accessories/dualsense-wireless-controller/"},
      {"title":"Housemarque · Returnal DualSense controller effects","url":"https://blog.playstation.com/?p=349009"},
      {"title":"Microsoft · Xbox Accessibility Guideline 107","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107"}
    ]
  },
  '1-32': {
    topics: [
      {"name":"표적 고정 (Lock-on aim)","body":"조준을 시작할 때 표적 쪽으로 붙이는 방식과, 표적 근처에서 사용자의 조준 속도만 낮추는 방식은 다르다. 나란히 선 두 표적 사이를 천천히 옮겨 보면 강한 고정이 의도하지 않은 표적에 머무를 수 있다."}
    ],
    sources: [
      {"title":"Naughty Dog · The Last of Us Part II accessibility features","url":"https://blog.playstation.com/2020/06/09/the-last-of-us-part-ii-accessibility-features-detailed/"}
    ]
  },
  '1-33': {
    topics: [
      {"name":"방사형 데드존 (Radial dead zone)","body":"가로·세로를 따로 자르는 대신 스틱 벡터 길이로 중앙 범위를 판정한다. 대각선으로 작은 원을 그려 보며 방향에 따라 입력이 갑자기 열리는지 비교한다."},
      {"name":"범위 재매핑 (Range normalization)","body":"데드존 바깥의 남은 범위를 다시 0~1로 펼친 뒤 비선형 곡선을 적용한다. 경계를 막 넘은 손동작이 큰 출력으로 튀는 현상을 줄일 수 있다."}
    ],
    sources: [
      {"title":"Microsoft · Getting Started With XInput","url":"https://learn.microsoft.com/en-us/windows/win32/xinput/getting-started-with-xinput"}
    ]
  },
  '1-34': {
    topics: [
      {"name":"비선형 감도 (Nonlinear sensitivity)","body":"정규화한 기울기를 제곱하면 작은 조작 때 회전을 느리게 하면서 끝까지 밀었을 때의 최고 회전 속도는 유지할 수 있다. 반쯤 기울인 상태와 끝까지 기울인 상태의 회전을 따로 비교한다."}
    ],
    sources: [
      {"title":"Microsoft · Getting Started With XInput","url":"https://learn.microsoft.com/en-us/windows/win32/xinput/getting-started-with-xinput"}
    ]
  },
  '1-35': {
    topics: [
      {"name":"공격 전조와 결과 신호 (Telegraph and confirmation)","body":"메트로이드 드레드의 적이 돌진하기 전 보이는 번쩍임은 반격을 준비할 신호다. 공격이 닿은 뒤의 섬광과 나란히 보면 같은 빛도 표시 시점에 따라 결정을 돕거나 결과를 확인한다."}
    ],
    sources: [
      {"title":"Nintendo · Metroid Dread, Samus Aran","url":"https://metroid.nintendo.com/dread/samus/"},
      {"title":"Microsoft · Xbox Accessibility Guideline 103","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103"}
    ]
  },
  '1-36': {
    topics: [
      {"name":"동작 간격과 정착 (Spacing and settling)","body":"같은 거리로 상자를 내려놓되 닿기 직전의 프레임 간격과 닿은 뒤 몸이 멎는 시간을 바꾼다. 상자는 곧바로 멎고 팔과 무릎만 더 내려가면 몸이 하중을 받아낸다는 인상이 생긴다."}
    ],
    sources: [
      {"title":"John Lasseter · Principles of Traditional Animation Applied to 3D Computer Animation","url":"https://cgvr.cs.uni-bremen.de/teaching/cg_literatur/Principles%20of%20traditional%20animation%20applied%20to%203D%20computer%20animation.pdf"}
    ]
  },
  '1-37': {
    topics: [
      {"name":"발판 이탈 속도 (Platform on leave)","body":"움직이는 발판에서 내릴 때 발판 속도를 전부 넘기거나, 아래로 향하는 성분을 빼거나, 전혀 넘기지 않을 수 있다. 하강하는 승강기에서 같은 점프를 해 보면 도달 높이가 달라진다."}
    ],
    sources: [
      {"title":"Godot Engine · CharacterBody2D","url":"https://docs.godotengine.org/en/stable/classes/class_characterbody2d.html"},
      {"title":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/"}
    ]
  },
  '2-1': {
    topics: [
      {"name":"행동·결과의 되먹임 (Action–feedback loop)","body":"곡괭이를 강화한 다음 같은 광맥으로 돌아가 보자. 전보다 적은 횟수로 광석이 깨지면 ‘채굴→강화’의 마지막 결과가 다음 채굴 행동을 어떻게 바꾸는지 확인할 수 있다."}
    ],
    sources: [
      {"title":"Daniel Cook · The Chemistry of Game Design","url":"https://lostgarden.com/2021/03/13/the-chemistry-of-game-design-2/"}
    ]
  },
  '2-2': {
    topics: [
      {"name":"판 안의 보상과 영구 성장 (Run upgrades and permanent progression)","body":"하데스에서 이번 탈출 도중 받은 신의 은혜와 귀환 후 남는 영구 강화를 구분해 본다. 쓰러진 뒤 무엇이 초기화되고 무엇이 다음 시도의 출발 조건이 되는지가 두 순환의 경계다."}
    ],
    sources: [
      {"title":"Supergiant Games · Hades 공식 게임 소개","url":"https://store.steampowered.com/app/1145360/Hades/"}
    ]
  },
  '2-3': {
    topics: [
      {"name":"도전 선택권 (Player-adjusted challenge)","body":"같은 공간에 쉬운 길과 어려운 길을 놓으면 플레이어가 손에 익은 정도에 맞춰 과제를 고를 수 있다. 막힘 없이 진행했다는 기록만으로 몰입을 단정하기 어려워, 무엇에 주의를 기울였는지도 함께 살핀다."}
    ],
    sources: [
      {"title":"Jenova Chen · Flow in Games","url":"https://www.jenovachen.com/flowingames/flowtheory.htm"},
      {"title":"Daniel Cook · The Chemistry of Game Design","url":"https://lostgarden.com/2021/03/13/the-chemistry-of-game-design-2/"}
    ]
  },
  '2-4': {
    topics: [
      {"name":"조합에서 나오는 전략 (Emergent strategies)","body":"상자는 뜨고, 물살은 부유물을 밀며, 캐릭터는 상자 위에 설 수 있다고 하자. 물살 방향만 바꿨을 때도 뗏목 이동 경로가 달라지면 세 규칙의 조합으로 해결책이 생긴 것이다."}
    ],
    sources: [
      {"title":"Jesper Juul · The Open and the Closed","url":"https://www.jesperjuul.net/text/openandtheclosed.html"}
    ]
  },
  '2-5': {
    topics: [
      {"name":"공유 상태 (Shared state)","body":"불붙은 물체가 접촉한 나무로 열을 옮기는 규칙을 여러 오브젝트가 함께 쓰면, 처음 불이 붙은 위치만 바꿔도 다른 결과가 나온다. 각 장면에 개별 폭발 연출을 둔 설계와 비교할 수 있다."}
    ],
    sources: [
      {"title":"Jesper Juul · The Open and the Closed","url":"https://www.jesperjuul.net/text/openandtheclosed.html"},
      {"title":"Mojang · What is Minecraft?","url":"https://www.minecraft.net/en-us/about-minecraft"}
    ]
  },
  '2-6': {
    topics: [
      {"name":"행위자와 환경의 관계 (Actor–environment fit)","body":"낮은 통로의 폭을 그대로 두고 사무스의 형태만 바꿔 본다. 서 있을 때는 막히던 공간을 모프볼로 통과한다. 통로의 실제 통과 가능성과 통로를 알아보게 칠한 색은 별개의 설계다."}
    ],
    sources: [
      {"title":"Don Norman · Signifiers, not affordances","url":"https://jnd.org/signifiers-not-affordances/"},
      {"title":"Nintendo · Metroid Dread, Samus Aran","url":"https://metroid.nintendo.com/dread/samus/"}
    ]
  },
  '2-7': {
    topics: [
      {"name":"자연히 생긴 단서 (Incidental signifier)","body":"눈밭에 남은 발자국은 별도 화살표를 놓지 않아도 다른 이가 지나간 길을 알려 준다. 발자국을 지운 뒤에도 길을 걸을 수 있다면 달라진 것은 경로를 알아볼 단서다."}
    ],
    sources: [
      {"title":"Don Norman · Signifiers, not affordances","url":"https://jnd.org/signifiers-not-affordances/"}
    ]
  },
  '2-8': {
    topics: [
      {"name":"탐지와 접근의 분리 (Detection versus access)","body":"메트로이드 드레드에서 펄스 레이더로 숨은 블록의 위치를 먼저 볼 수 있다. 위치를 알아낸 직후와 대응하는 행동으로 실제 통로를 연 뒤를 비교하면 발견과 접근을 구분할 수 있다."}
    ],
    sources: [
      {"title":"Nintendo · Metroid Dread, Samus Aran","url":"https://metroid.nintendo.com/dread/samus/"},
      {"title":"Robert Yang 외 · The Level Design Book, Wayfinding","url":"https://book.leveldesignbook.com/process/blockout/wayfinding"}
    ]
  },
  '2-9': {
    topics: [
      {"name":"가중치 추첨 (Weighted selection)","body":"같은 풀 안에서 다른 조건이 같다면 항목의 당첨 확률은 자기 가중치를 유효한 가중치의 합으로 나눈 값이다. 희귀 재료의 가중치를 그대로 둬도 일반 재료를 풀에 더하면 희귀 재료의 비중이 줄어든다."},
      {"name":"추첨 횟수 (Roll count)","body":"한 번에 많이 주는 것과 같은 표를 여러 번 뽑는 것은 다르다. 여러 번 뽑으면 서로 다른 재료가 함께 나올 수 있다."}
    ],
    sources: [
      {"title":"Mojang · Introduction to Loot Tables","url":"https://learn.microsoft.com/en-us/minecraft/creator/documents/introductiontoloottables?view=minecraft-bedrock-stable"}
    ]
  },
  '2-10': {
    topics: [
      {"name":"자율성과 유능감 (Autonomy and competence)","body":"같은 시간 동안 퍼즐을 풀어도 자신이 난도를 고르고 풀이가 나아지는 것을 확인할 수 있으면 활동 자체에 흥미가 생길 여지가 있다. 보상 개수와 별도로 보상 없이 다시 풀고 싶은지 살핀다."},
      {"name":"외적 동기의 내면화 (Internalization)","body":"보상을 받으려고 시작한 일도 플레이어가 그 목표에 가치를 부여하면 자발적으로 이어갈 수 있다. 같은 일일 과제를 해도 ‘왜 하는가’에 따라 동기가 달라진다."}
    ],
    sources: [
      {"title":"Ryan · Deci · Intrinsic and Extrinsic Motivations","url":"https://selfdeterminationtheory.org/SDT/documents/2000_RyanDeci_IntExtDefs.pdf"}
    ]
  },
  '2-11': {
    topics: [
      {"name":"하위 기술의 결합 (Skill atoms and chains)","body":"이동 중 조준과 적 패턴 읽기를 따로 익힌 뒤 동시에 요구한다. 조준만 하는 과제는 성공하는데 합친 과제에서 막힌다면, 수치를 올리기 전에 어느 하위 기술에서 놓치는지 분리해 본다."}
    ],
    sources: [
      {"title":"Daniel Cook · The Chemistry of Game Design","url":"https://lostgarden.com/2021/03/13/the-chemistry-of-game-design-2/"}
    ]
  },
  '2-12': {
    topics: [
      {"name":"강도와 휴식의 배치 (Intensity and respite)","body":"강한 전투 두 번 사이에 짧은 탐색 구간을 둔다. 적의 체력과 공격력을 그대로 두고 전투 사이 간격만 줄여도 회복과 재정비 시간이 달라져 체감 난도가 바뀐다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Pacing","url":"https://book.leveldesignbook.com/process/preproduction/pacing"}
    ]
  },
  '2-13': {
    topics: [
      {"name":"격차를 줄이는 되먹임 (Balancing feedback)","body":"후발 주자에게 선두와의 거리만큼 추격 보정을 주되 가까워지면 이를 줄인다. 선두를 따라잡고도 보정이 계속되면 추월 뒤에도 격차가 반대로 커질 수 있다."}
    ],
    sources: [
      {"title":"Machinations · Feedback loops in game systems","url":"https://machinations.io/articles/game-systems-feedback-loops-and-how-they-help-craft-player-experiences"}
    ]
  },
  '2-14': {
    topics: [
      {"name":"실패 비용과 회수 가능성 (Risk exposure)","body":"보상이 같은 두 지름길에서도 실패하면 바로 재도전하는 길과 지금까지 모은 자원을 잃는 길은 다르게 느껴진다. 위험을 설계할 때 실패 확률, 잃는 것, 되찾는 시간을 나눠 본다."}
    ],
    sources: [
      {"title":"Sid Meier · Interesting Decisions, GDC","url":"https://www.gdcvault.com/play/1015756/Do-Say-The-Right-Thing"}
    ]
  },
  '2-15': {
    topics: [
      {"name":"기회비용 (Opportunity cost)","body":"약초 하나로 당장 회복하거나 다음 방에 쓸 해독제를 만들 수 있다. 두 선택에 같은 자원을 쓰게 하면 지금 살아남을 확률과 다음 방까지 남길 대비책이 갈린다."},
      {"name":"상대에게도 돌아가는 이득 (Reciprocal benefit)","body":"마리오 카트 8 디럭스의 반중력 구간에서는 상대 카트와 부딪히면 양쪽이 가속하고, 스핀 부스트 기둥에 닿으면 자신만 가속한다. 같은 부스트라도 무엇에 닿을지 고르는 의미가 다르다."}
    ],
    sources: [
      {"title":"Sid Meier · Interesting Decisions, GDC","url":"https://www.gdcvault.com/play/1015756/Do-Say-The-Right-Thing"},
      {"title":"Nintendo · Mario Kart 8 Deluxe beginner guide","url":"https://www.nintendo.com/jp/ichikara/aabpa/index_en.html"}
    ]
  },
  '2-16': {
    topics: [
      {"name":"목표 선택과 해결 수단 (Goal and means)","body":"다리를 만들라는 목표가 같아도 길이·재료·우회로를 고르게 하면 해결 수단에 주도권이 생긴다. 목표 자체까지 고르게 할 것인지는 별도로 정할 수 있다."}
    ],
    sources: [
      {"title":"Jesper Juul · The Open and the Closed","url":"https://www.jesperjuul.net/text/openandtheclosed.html"},
      {"title":"Mojang · What is Minecraft?","url":"https://www.minecraft.net/en-us/about-minecraft"}
    ]
  },
  '2-17': {
    topics: [
      {"name":"성능과 외형의 분리 (Cosmetic expression)","body":"같은 보호 성능을 유지한 채 깃발 무늬나 색만 바꿀 수 있게 해 보자. 전투 결과가 같아도 플레이어가 만든 조합이 화면에 남아 취향을 드러낸다."}
    ],
    sources: [
      {"title":"Hunicke · LeBlanc · Zubek · MDA","url":"https://users.cs.northwestern.edu/~hunicke/MDA.pdf"},
      {"title":"Mojang · What is Minecraft?","url":"https://www.minecraft.net/en-us/about-minecraft"}
    ]
  },
  '2-18': {
    topics: [
      {"name":"재료 제약과 실험 비용 (Creative mode constraints)","body":"마인크래프트의 크리에이티브 모드처럼 재료를 자유롭게 쓰면 무너뜨리고 다시 짓는 비용이 작아진다. 같은 집을 생존 모드에서 지으면 실험 전에 재료 확보와 생존 계획이 끼어든다."}
    ],
    sources: [
      {"title":"Mojang · What is Minecraft?","url":"https://www.minecraft.net/en-us/about-minecraft"},
      {"title":"Nintendo · Tears of the Kingdom gameplay demonstration","url":"https://www.youtube.com/watch?v=a6qna-ZCbxA"}
    ]
  },
  '2-19': {
    topics: [
      {"name":"흔적에서 원인 추론 (Environmental evidence)","body":"잠긴 창문과 방 안쪽의 진흙 발자국을 함께 둔다. 한쪽만 지운 버전을 보여 주고 방문자가 추측한 사건을 비교하면 어느 흔적이 해석을 좁혔는지 알 수 있다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Storytelling","url":"https://book.leveldesignbook.com/process/env-art/storytelling"}
    ]
  },
  '2-20': {
    topics: [
      {"name":"근접 반응 (Proximity response)","body":"고스트 오브 쓰시마의 해변 생물은 평소 행동을 하다가 인물이 접근하면 흩어진다. 멀리서 본 모습과 가까이 왔을 때를 비교하면 배경 무리와 플레이어의 관계가 드러난다."},
      {"name":"조건부 일과 (Conditional AI package)","body":"상인이 영업할 시간이라도 주변 상황이 달라지면 다른 행동을 먼저 실행하게 할 수 있다. 같은 시간대에 평상시와 소동이 생긴 경우의 행동을 대조한다."}
    ],
    sources: [
      {"title":"Matt Vainio · How visual effects bring Ghost of Tsushima to life","url":"https://blog.playstation.com/2021/01/12/how-stunning-visual-effects-bring-ghost-of-tsushima-to-life/"},
      {"title":"Bethesda · Creation Kit, Packages","url":"https://starfield.creationkit.bethesda.net/Packages"}
    ]
  },
  '2-21': {
    topics: [
      {"name":"이동 시간으로 본 간격 (Travel-time spacing)","body":"지도에서 같은 거리의 두 탑이라도 한쪽 사이에 협곡이 있으면 다음 관심 지점까지 더 오래 걸린다. 지도 면적당 개수와 플레이 중 새 목표를 만나는 시간 간격을 따로 기록해 본다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Circulation","url":"https://book.leveldesignbook.com/process/layout/flow/circulation"},
      {"title":"Robert Yang 외 · The Level Design Book, Wayfinding","url":"https://book.leveldesignbook.com/process/blockout/wayfinding"}
    ]
  },
  '2-22': {
    topics: [
      {"name":"시야선과 재노출 (Sightline and reorientation)","body":"출발지에서 탑 꼭대기를 먼저 보여 주고 골목을 돈 뒤 같은 꼭대기를 다시 보이게 한다. 같은 장소인지 알아보려면 실루엣이 배경에서 구별되고 돌아선 쪽에서도 식별돼야 한다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Wayfinding","url":"https://book.leveldesignbook.com/process/blockout/wayfinding"}
    ]
  },
  '2-23': {
    topics: [
      {"name":"필수 관문과 합류점 (Critical path and convergence)","body":"서로 다른 곁길이 같은 성문에서 합쳐지게 하면 성문 이후의 필수 사건은 한 번만 설계할 수 있다. 각 곁길에서 열쇠가 꼭 필요한지 추적하면 선택 탐험이 필수로 바뀐 곳을 찾을 수 있다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Circulation","url":"https://book.leveldesignbook.com/process/layout/flow/circulation"},
      {"title":"Robert Yang 외 · The Level Design Book, Pacing","url":"https://book.leveldesignbook.com/process/preproduction/pacing"}
    ]
  },
  '2-24': {
    topics: [
      {"name":"다음 단서의 가시성 (Sequential cues)","body":"첫 동전을 집은 자리에서 다음 동전 하나가 보이도록 놓고, 굽은 길 너머의 나머지는 숨긴다. 단서 간격을 늘려 다음 표식이 시야 밖으로 나가는 지점에서 길 안내가 끊긴다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Wayfinding","url":"https://book.leveldesignbook.com/process/blockout/wayfinding"},
      {"title":"PlayStation · A beginner’s guide to Ghost of Tsushima","url":"https://www.playstation.com/en-us/editorial/ghost-of-tsushima-beginners-guide/"}
    ]
  },
  '2-25': {
    topics: [
      {"name":"안전한 첫 시도 (Safe first encounter)","body":"새 입력을 알려 준 직후에는 다른 실패 원인을 줄인다. 첫 점프 구간에서 적까지 동시에 다가오면 떨어진 이유가 조작 미숙인지 적의 공격인지 구분하기 어렵다."}
    ],
    sources: [
      {"title":"Nintendo · Iwata Asks, Letting Everyone Know It Was a Good Mushroom","url":"https://iwataasks.nintendo.com/interviews/wii/nsmb/0/3/"},
      {"title":"Daniel Cook · The Chemistry of Game Design","url":"https://lostgarden.com/2021/03/13/the-chemistry-of-game-design-2/"}
    ]
  },
  '2-26': {
    topics: [
      {"name":"환경이 만드는 재시도 (Teaching through layout)","body":"초대 슈퍼 마리오에서 버섯을 피하려 뛰어도 위 블록에 머리가 닿아 버섯 쪽으로 내려오게 배치했다. 닿으면 몸이 커지는 결과를 직접 보면서 적과 다른 대상임을 익힌다."}
    ],
    sources: [
      {"title":"Nintendo · Iwata Asks, Letting Everyone Know It Was a Good Mushroom","url":"https://iwataasks.nintendo.com/interviews/wii/nsmb/0/3/"}
    ]
  },
  '2-27': {
    topics: [
      {"name":"세계 속 화면의 가시성 (In-world display visibility)","body":"데드 스페이스처럼 몸에 붙은 표시를 쓰면 카메라 방향과 인물의 자세가 가독성에도 영향을 준다. 조준하거나 좁은 벽에 붙었을 때 체력 표시가 가려지는지 별도로 확인한다."}
    ],
    sources: [
      {"title":"Dino Ignacio · Crafting Destruction, the Dead Space User Interface","url":"https://gdcvault.com/play/1018819/Crafting-Destruction-The-Evolution-of"}
    ]
  },
  '2-28': {
    topics: [
      {"name":"비동기 흔적 (Asynchronous presence)","body":"엘든 링의 혈흔이나 메시지는 작성자가 지금 옆에서 플레이하지 않아도 이전 행동의 흔적을 남긴다. 흔적을 보고 위험을 짐작하는 것과 실제 동료를 불러 함께 행동하는 것을 구분할 수 있다."}
    ],
    sources: [
      {"title":"FromSoftware · Elden Ring 온라인 매뉴얼, 네트워크 플레이","url":"https://www.fromsoftware.jp/manual/eldenring/ps5/networkplay1.html"}
    ]
  },
  '2-29': {
    topics: [
      {"name":"진척도 기록 (Incremental achievement)","body":"처치 수가 늘어난 사실과 목표 수를 채워 업적이 열리는 사건을 나눈다. 9/10에서 게임을 껐다 켰을 때 수치가 남고 마지막 한 번만 해금 알림이 뜨는지 확인한다."}
    ],
    sources: [
      {"title":"Valve · Steamworks, Stats and Achievements","url":"https://partner.steamgames.com/doc/features/achievements"}
    ]
  },
  '2-30': {
    topics: [
      {"name":"시간표와 예외 조건 (Schedule and conditions)","body":"정오에 가게에 가는 기본 시간표 위에 축제일 행동을 먼저 검사할 수 있다. 같은 시각에 평일과 축제일을 불러와 주민이 서로 다른 장소에 있는지 확인한다."}
    ],
    sources: [
      {"title":"Bethesda · Creation Kit, Packages","url":"https://starfield.creationkit.bethesda.net/Packages"},
      {"title":"ConcernedApe · Stardew Valley","url":"https://www.stardewvalley.net/"}
    ]
  },
  '2-31': {
    topics: [
      {"name":"화각과 피사계 심도 (Field of view and depth of field)","body":"화각을 좁히면 프레임 안에 들어오는 배경 범위가 줄고, 초점을 맞출 대상과 흐림 설정을 바꾸면 같은 구도에서도 선명한 대상이 달라진다. 인물을 중앙에 둔 채 한 설정씩 바꿔 비교한다."}
    ],
    sources: [
      {"title":"Sucker Punch · Ghost of Tsushima Photo Mode gallery and tips","url":"https://blog.playstation.com/2020/07/16/ghost-of-tsushima-photo-mode-gallery-and-tips-guide/"}
    ]
  },
  '2-32': {
    topics: [
      {"name":"조합에 따른 재도전 (Build variety)","body":"같은 방과 적을 다시 만나도 이번 시도에 고른 무기와 강화 조합이 다르면 유리한 거리와 행동 순서가 바뀐다. 방의 배치만 달라졌을 때와 행동 전략까지 달라졌을 때를 나눠 본다."}
    ],
    sources: [
      {"title":"Supergiant Games · Hades 공식 게임 소개","url":"https://store.steampowered.com/app/1145360/Hades/"},
      {"title":"Jesper Juul · The Open and the Closed","url":"https://www.jesperjuul.net/text/openandtheclosed.html"}
    ]
  },
  '3-1': {
    topics: [
      {"name":"최초 반응과 완료 시간 (Time to first feedback)","body":"입력 직후 문고리가 돌아가고 방 전환은 나중에 끝나는 장면을 찍는다. 입력에서 첫 변화까지와 조작이 다시 가능해질 때까지를 따로 재야, 어떤 기다림을 줄였는지 알 수 있다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · Response Times, The 3 Important Limits","url":"https://www.nngroup.com/articles/response-times-3-important-limits/"}
    ]
  },
  '3-2': {
    topics: [
      {"name":"임시 상태와 확정 상태 (Optimistic and confirmed state)","body":"즐겨찾기 목록에 아이템을 즉시 올리되 서버가 확인할 때까지 저장 중임을 표시한다. 실패하면 마지막 확정 목록을 복원하고 같은 아이템을 다시 저장할 수 있게 한다."},
      {"name":"진행 중의 재계산 (Rebase over pending updates)","body":"두 아이템을 연달아 즐겨찾기에 넣고 첫 요청만 실패시켜 본다. 목록 전체를 예전 모습으로 덮으면 성공한 두 번째 변경까지 사라진다. 확정 목록에 남은 변경만 다시 적용해 차이를 확인한다."}
    ],
    sources: [
      {"title":"React · useOptimistic","url":"https://react.dev/reference/react/useOptimistic"}
    ]
  },
  '3-3': {
    topics: [
      {"name":"과업 단위 대체 수단 (Functional fallback)","body":"3D 장비 미리보기가 열리지 않을 때 정지 아이콘과 능력치로 장비 선택을 마칠 수 있게 한다. 대체 화면에서 실제로 장착까지 해 보면 무엇이 핵심 기능인지 드러난다."}
    ],
    sources: [
      {"title":"MDN · Graceful degradation","url":"https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation"}
    ]
  },
  '3-4': {
    topics: [
      {"name":"기능 탐지 (Capability detection)","body":"기본 장비 목록과 장착 조작을 먼저 제공하고, 3D 표시가 가능한 환경에서만 회전 미리보기를 덧붙인다. 향상 기능을 꺼도 기본 경로에 있던 확인 버튼을 계속 쓸 수 있어야 한다."}
    ],
    sources: [
      {"title":"MDN · Progressive enhancement","url":"https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement"},
      {"title":"MDN · Graceful degradation","url":"https://developer.mozilla.org/en-US/docs/Glossary/Graceful_degradation"}
    ]
  },
  '3-5': {
    topics: [
      {"name":"레이아웃 예약 (Layout reservation)","body":"설명문 길이는 몰라도 카드 그림과 가격 영역의 크기를 미리 잡을 수 있다. 목록을 읽던 중 이미지가 도착해도 가리키던 행이 다른 곳으로 밀리지 않는지 본다."},
      {"name":"불확정 진행 표시 (Indeterminate loading)","body":"회전 표시는 작업이 진행 중이라는 사실을, 카드 뼈대는 앞으로 나올 화면 구조를 보여 준다. 둘 다 실제 완료 비율을 알려 주는 것은 아니다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · Skeleton Screens 101","url":"https://www.nngroup.com/articles/skeleton-screens/"}
    ]
  },
  '3-6': {
    topics: [
      {"name":"입력 접수와 결과의 분리 (Acknowledgement versus outcome)","body":"구매 버튼의 눌림 효과는 입력을 받았다는 뜻이다. 잔액 부족이면 뒤이어 실패 원인이 보여야 한다. 누른 상태만 보고 구매가 끝난 것으로 읽히지 않게 두 피드백을 구별한다."}
    ],
    sources: [
      {"title":"Microsoft · Guidelines for visual feedback","url":"https://learn.microsoft.com/en-us/windows/apps/develop/input/guidelines-for-visualfeedback"},
      {"title":"Nielsen Norman Group · Response Times, The 3 Important Limits","url":"https://www.nngroup.com/articles/response-times-3-important-limits/"}
    ]
  },
  '3-7': {
    topics: [
      {"name":"마지막 입력 뒤 실행 (Trailing-edge debounce)","body":"연속 타이핑 때마다 대기 시간을 새로 시작한다. 입력을 계속하는 동안 검색 요청은 보류되고, 마지막 글자 뒤에 한 번 결과가 바뀐다."},
      {"name":"주기당 호출 제한 (Throttling)","body":"지도를 드래그할 때에는 조작이 이어져도 일정 간격으로 좌표를 갱신한다. 손을 오래 움직여 두 방식 중 어느 쪽에서 중간 좌표가 실제로 표시되는지 비교한다."}
    ],
    sources: [
      {"title":"MDN · Debounce","url":"https://developer.mozilla.org/en-US/docs/Glossary/Debounce"},
      {"title":"MDN · Throttle","url":"https://developer.mozilla.org/en-US/docs/Glossary/Throttle"}
    ]
  },
  '3-8': {
    topics: [
      {"name":"예측 실패 비용 (Unused prefetch)","body":"갈림길의 오른쪽 지역을 미리 읽었는데 왼쪽으로 가면 읽은 데이터가 쓰이지 않을 수 있다. 양쪽을 모두 읽기 전에 줄이는 대기 시간과 추가 메모리·전송량을 비교한다."}
    ],
    sources: [
      {"title":"MDN · rel=prefetch","url":"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/prefetch"},
      {"title":"Epic Games · Level Streaming Overview","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/level-streaming-overview-in-unreal-engine"}
    ]
  },
  '3-9': {
    topics: [
      {"name":"진입 전 스트리밍 구역 (Streaming volume)","body":"엘리베이터 문 앞이나 긴 복도 입구에서 다음 공간의 읽기를 먼저 시작한다. 연출이 끝났을 때도 데이터가 준비되지 않았다면 출구 개방을 늦춰 빈 공간이 보이지 않게 한다."},
      {"name":"표시와 로드 분리 (Loaded versus visible)","body":"옆방 데이터를 메모리에 올려도 문이 열릴 때까지 숨길 수 있다. 열자마자 방을 보일지, 로딩이 완료된 뒤 연출을 시작할지에 따라 기다림이 나타나는 위치가 달라진다."}
    ],
    sources: [
      {"title":"Epic Games · Level Streaming Overview","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/level-streaming-overview-in-unreal-engine"}
    ]
  },
  '4-1': {
    topics: [
      {"name":"첫 화면에 남길 결정 (Primary and secondary options)","body":"장비 강화 화면에 비용과 예상 공격력을 먼저 보이고, 속성별 보정식은 ‘계산 내역’으로 펼친다. 매번 확인해야 하는 비용까지 접어 넣으면 가장 흔한 선택에 조작이 하나씩 늘어난다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · Progressive Disclosure","url":"https://www.nngroup.com/articles/progressive-disclosure/"}
    ]
  },
  '4-2': {
    topics: [
      {"name":"링크 문구와 주변 맥락 (Link label and context)","body":"‘상세’라고만 적힌 링크는 어디로 가는지 알아내기 어렵다. 같은 자리에 ‘광석 획득처’와 광산 아이콘을 표시하고 처음 보는 사람이 실제로 원하는 항목으로 들어가는지 본다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · Information Scent","url":"https://www.nngroup.com/articles/information-scent/"}
    ]
  },
  '4-3': {
    topics: [
      {"name":"강조의 상대성 (Relative visual weight)","body":"승패와 보상을 모두 같은 크기의 밝은 글자로 표시하면 먼저 볼 곳이 갈린다. 승패 제목만 크게 하고 보상 개수는 가까이 묶은 뒤 화면을 잠깐 보여 주고 먼저 읽힌 정보를 비교한다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · 5 Principles of Visual Design","url":"https://www.nngroup.com/articles/principles-visual-design/"}
    ]
  },
  '4-4': {
    topics: [
      {"name":"근접성 (Proximity)","body":"공격 수치와 단위를 서로 붙이고 다음 능력치와 사이를 벌린다. 선을 그리지 않아도 어떤 숫자와 단위가 한 쌍인지 읽힌다."},
      {"name":"유사성 (Similarity)","body":"같은 색과 형태의 보석은 떨어져 있어도 같은 계열처럼 보인다. 같은 색이 서로 다른 의미에 중복되면 거리로 만든 묶음과 충돌할 수 있다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · Proximity Principle in Visual Design","url":"https://www.nngroup.com/articles/gestalt-proximity/"},
      {"title":"Nielsen Norman Group · 5 Principles of Visual Design","url":"https://www.nngroup.com/articles/principles-visual-design/"}
    ]
  },
  '4-5': {
    topics: [
      {"name":"이동축을 따른 표적 폭 (Effective target width)","body":"가늘고 긴 슬라이더 손잡이도 가로로 접근할 때와 세로로 접근할 때의 목표 폭이 다르다. 포인터가 출발한 위치를 고정하고 목표의 폭이나 거리 중 하나만 바꿔 도달 시간을 비교한다."}
    ],
    sources: [
      {"title":"I. Scott MacKenzie · Fitts’ Law as a Research and Design Tool","url":"https://www.yorku.ca/mack/hci1992.html"}
    ]
  },
  '4-6': {
    topics: [
      {"name":"선택 복잡도 (Choice complexity)","body":"모든 명령을 한꺼번에 보여 줄 때와 사냥·제작처럼 목적별로 좁힌 뒤 고를 때를 비교한다. 첫 선택은 쉬워져도 하위 메뉴를 여는 시간이 더해지므로 전체 과업 시간을 함께 본다."}
    ],
    sources: [
      {"title":"Jon Yablonski · Hick’s Law","url":"https://lawsofux.com/hicks-law/"}
    ]
  },
  '4-7': {
    topics: [
      {"name":"상태의 외부화 (Recognition cues)","body":"재료 아이콘 옆에 보유량과 필요량을 함께 적으면 앞 화면에서 본 수량을 기억할 필요가 없다. 부족한 항목은 모양이나 글자로도 표시해 색을 놓쳐도 구별하게 한다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · 10 Usability Heuristics","url":"https://www.nngroup.com/articles/ten-usability-heuristics/"}
    ]
  },
  '4-8': {
    topics: [
      {"name":"내적 일관성 (Internal consistency)","body":"상점에서 좌우 버튼이 탭을 바꾼다면 제작 창에서도 같은 방향으로 이동하게 한다. 같은 버튼이 한 화면에서만 구매로 바뀌면 익힌 조작이 실수로 이어진다."},
      {"name":"플랫폼 관례 (Platform conventions)","body":"기기에 따라 확인·취소 버튼의 기대가 달라질 수 있다. 물리 버튼 그림을 고정해 넣기보다 현재 조작 체계에 맞춰 화면의 기호와 실제 동작을 맞춘다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · 10 Usability Heuristics","url":"https://www.nngroup.com/articles/ten-usability-heuristics/"}
    ]
  },
  '4-9': {
    topics: [
      {"name":"개념 모형의 불일치 (Model mismatch)","body":"‘보관함’에 옮긴 아이템은 남아 있다고 예상하지만 앱이 폐기 처리한다면 사용자의 예측과 결과가 갈린다. 목록에서 사라지기 전에 이동할 곳과 되찾는 방법을 보여 주고 결과를 예측하게 해 본다."}
    ],
    sources: [
      {"title":"Nielsen Norman Group · Mental Models","url":"https://www.nngroup.com/articles/mental-models/"}
    ]
  },
  '4-10': {
    topics: [
      {"name":"갈림길에서 방향 회복 (Reorientation)","body":"분기점 전에는 목적지를 가리키고 분기를 돈 뒤에는 같은 표식을 다시 보여 준다. 길을 잘못 들었다 되돌아오는 경우에도 출발 방향을 알아차릴 단서가 있는지 역방향으로 걸어 본다."}
    ],
    sources: [
      {"title":"Robert Yang 외 · The Level Design Book, Wayfinding","url":"https://book.leveldesignbook.com/process/blockout/wayfinding"},
      {"title":"PlayStation · A beginner’s guide to Ghost of Tsushima","url":"https://www.playstation.com/en-us/editorial/ghost-of-tsushima-beginners-guide/"}
    ]
  },
  '4-11': {
    topics: [
      {"name":"북쪽 고정과 진행 방향 고정 (North-up / track-up)","body":"북쪽 고정 지도에서는 캐릭터 화살표가 돌고, 진행 방향 고정 지도에서는 길과 기호가 회전한다. 같은 갈림길을 반대 방향에서 다시 만나 각 방식에서 무엇이 안정적으로 남는지 비교한다."},
      {"name":"방위와 연결 경로 (Bearing versus route)","body":"나침반은 탑이 동쪽에 있다고 알려 줄 수 있지만 바로 앞 강을 건너는 다리까지 알려 주지는 않는다. 미니맵의 도로 연결과 방위 표시를 함께 읽어야 하는 경우다."}
    ],
    sources: [
      {"title":"Garmin · eTrex Touch, Changing the Map Orientation","url":"https://www8.garmin.com/manuals/webhelp/GUID-8D90560B-85C8-4152-B6AB-6D738460D100/EN-US/GUID-A2942AF4-B8E1-4790-9CE2-F8058FD39719.html"},
      {"title":"PlayStation · A beginner’s guide to Ghost of Tsushima","url":"https://www.playstation.com/en-us/editorial/ghost-of-tsushima-beginners-guide/"}
    ]
  },
  '4-12': {
    topics: [
      {"name":"경유점과 목적지 (Waypoint versus destination)","body":"절벽 위 캠프로 갈 때 현재 목표 표시를 바로 위에 두면 오르는 길을 찾기 어렵다. 다리와 계단 입구를 먼저 거치는 경유점으로 두고 통과할 때 다음 표시로 넘겨 본다."}
    ],
    sources: [
      {"title":"PlayStation · A beginner’s guide to Ghost of Tsushima","url":"https://www.playstation.com/en-us/editorial/ghost-of-tsushima-beginners-guide/"},
      {"title":"Robert Yang 외 · The Level Design Book, Wayfinding","url":"https://book.leveldesignbook.com/process/blockout/wayfinding"}
    ]
  },
  '4-13': {
    topics: [
      {"name":"거리·시야 조건 (Activation distance and line of sight)","body":"상자에 가까워도 중간에 벽이 있으면 ‘열기’ 표시를 숨길 수 있다. 벽을 사이에 둔 같은 거리와 실제로 손이 닿는 쪽에서 표시가 달라지는지 비교한다."},
      {"name":"입력 충돌 조정 (Prompt exclusivity)","body":"상자 두 개가 같은 키를 쓸 때 한 대상만 안내하도록 정할 수 있다. 둘 사이에 선 채 카메라를 돌려 어떤 안내와 대상이 함께 바뀌는지 확인한다."}
    ],
    sources: [
      {"title":"Roblox Creator Hub · Proximity prompts","url":"https://create.roblox.com/docs/ui/proximity-prompts"}
    ]
  },
  '4-14': {
    topics: [
      {"name":"포커스 순서 (Focus order)","body":"십자키로 모든 조작 가능 항목을 방문한 뒤 원래 위치로 돌아올 수 있는지 본다. 화면에 보이는 항목이 건너뛰어지거나 비활성 버튼에 갇히면 포커스 이웃 관계를 확인한다."},
      {"name":"포커스와 선택 분리 (Focus versus selection)","body":"현재 장착한 검은 체크 표시로 남기고, 방패로 이동한 커서는 테두리로 보여 준다. 확인하기 전까지 실제 장착물과 다음 입력 대상은 다르다."}
    ],
    sources: [
      {"title":"Microsoft · Xbox Accessibility Guideline 109","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/109"}
    ]
  },
  '4-15': {
    topics: [
      {"name":"시청 거리와 글자 크기 (Viewing distance)","body":"같은 픽셀 높이의 자막도 멀리서 보면 작은 시야각을 차지한다. 모니터 앞에서 만든 설정을 TV 시청 거리에서 다시 읽어 보고, 크기 변경 뒤 줄바꿈과 잘림도 확인한다."},
      {"name":"배경과 대비 (Text contrast)","body":"글자색을 유지한 채 밝은 눈밭과 어두운 동굴에서 읽어 본다. 자막 뒤에 조절 가능한 배경을 두면 밝기가 크게 바뀌는 장면에서도 획이 묻히는 것을 줄일 수 있다."}
    ],
    sources: [
      {"title":"Microsoft · Xbox Accessibility Guideline 101","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101"},
      {"title":"Microsoft · Xbox Accessibility Guideline 102","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102"}
    ]
  },
  '4-16': {
    topics: [
      {"name":"오버스캔 (Overscan)","body":"TV가 가장자리를 잘라 표시하면 중앙 화면은 정상이어도 모서리의 체력 숫자 한 자리가 사라질 수 있다. 바깥쪽부터 잘라 보는 테스트로 영향을 받는 정보를 찾는다."},
      {"name":"안전 영역 고정 (Safe-area anchoring)","body":"체력·자막 등 읽어야 하는 요소는 안전 영역 안쪽에 두고 배경 그림은 끝까지 채울 수 있다. 기기에서 사용 가능 영역이 바뀔 때 고정 픽셀 여백보다 기준 사각형을 따라 배치한다."}
    ],
    sources: [
      {"title":"Microsoft · Introduction to the 10-foot experience for game developers","url":"https://learn.microsoft.com/en-us/windows/win32/dxtecharts/introduction-to-the-10-foot-experience-for-windows-game-developers"},
      {"title":"Unity · Screen.safeArea","url":"https://docs.unity3d.com/ScriptReference/Screen-safeArea.html"}
    ]
  },
  '4-17': {
    topics: [
      {"name":"입력 재지정 (Control remapping)","body":"동작에 연결한 버튼을 바꿨다면 튜토리얼과 상황별 안내의 기호도 같이 바뀌어야 한다. 기본 배치의 ‘점프’ 설명이 남는지 재지정 직후 확인한다."},
      {"name":"자막과 색상의 대체 단서 (Captions and redundant cues)","body":"화면 밖 소리는 자막에 화자·방향을 넣고, 위험 색에는 모양이나 기호를 곁들인다. 소리를 끄거나 색을 구별하기 어려운 상황에서도 같은 위험을 읽을 수 있다."},
      {"name":"움직임 편의 (Motion comfort)","body":"화면 흔들림이나 카메라 흔들림 효과의 강도를 따로 조절한다. 강도를 낮춰도 피격 방향과 피해 여부가 남은 단서로 전달되는지 확인한다."}
    ],
    sources: [
      {"title":"Microsoft · Xbox Accessibility Guideline 107","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107"},
      {"title":"Microsoft · Xbox Accessibility Guideline 104","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104"},
      {"title":"Santa Monica Studio · God of War Ragnarök accessibility","url":"https://www.playstation.com/en-us/games/god-of-war-ragnarok/accessibility/"},
      {"title":"Microsoft · Xbox Accessibility Guideline 117","url":"https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117"}
    ]
  },
  '4-18': {
    topics: [
      {"name":"문자열 길이 팽창 (Text expansion)","body":"짧은 버튼일수록 번역 뒤 폭이 몇 배로 늘어날 수 있다. 원문에 딱 맞춘 버튼에 긴 표현을 넣어 보고 줄바꿈·최소 너비·아이콘 간격을 함께 점검한다."},
      {"name":"복수형 범주 (Plural categories)","body":"‘아이템 1개’에서 숫자만 바꿔 끼우는 방식은 일부 언어에서 문법이 어긋난다. 언어별 복수형 규칙을 적용하고 0, 1, 2처럼 형태가 갈리는 수량을 실제 화면에 넣어 본다."}
    ],
    sources: [
      {"title":"W3C Internationalization · Text size in translation","url":"https://www.w3.org/International/articles/article-text-size/"},
      {"title":"Unicode CLDR · Language Plural Rules","url":"https://cldr.unicode.org/index/cldr-spec/plural-rules"}
    ]
  }
});

