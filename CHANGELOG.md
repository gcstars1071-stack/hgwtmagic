# v0.4.2 — 실제 시간 기반 수업 및 휴식

- 수업별 XP에서 지속시간을 계산: 1 XP = 1초. 마법 주문학/약초학/방어술 각 50 XP = 50초. 전용 수업 화면, 수업 단계 안내, 남은 시간, 진행률 및 보상 표시.
- 수업 중 보상은 지급되지 않고, 다른 수업/다음 날 휴식/결투/마법 연습을 시작할 수 없음. 타이머 종료 후 XP, 별화폐, 주문/식물 발견 및 이수 상태를 자동 처리. 화면을 닫으면 HUD에서 진행 중인 타이머를 다시 열 수 있음.
- 기숙사 휴식은 시작 후 실제 3시간(10,800초). 휴식 중 다음 날로 이동하거나 새 수업을 시작할 수 없음. 종료 후 날짜를 한 번 증가시키고 기존 수업 이수 상태 초기화, HP 100 회복.
- 시작/종료 시각을 기존 저장 데이터에 추가. 새로고침, 종료 후 재접속, 비활성 브라우저 탭에서도 남은 시간/만료를 실제 기기 시각으로 재계산. 동일 사이트 탭 간 저장 변경 갱신. 서버 기준 시간 또는 부정조작 방지는 미구현.
- 기존 저장 키, 기숙사, XP, 퀘스트와 전투 기록 유지. 테스트 모드는 본 저장과 분리됨.
- 자동 회귀 검사: 49,999ms에 XP 미지급, 50,000ms에 1회 지급, 휴식 완료 1ms 이전 날짜/HP/수업 그대로, 3시간 정확히 경과 후 날짜 1회 증가, 재접속 시 만료 처리 및 진행 기록 유지.
# v0.4.1 — 이동과 카메라 개선

- 실제 v0.4 브라우저에서 7단계 별빛 계곡의 회전/후진/전진 조작을 확인. 기존 즉시 45도 시점 변경, 실제 모델 방향 미반영, 카메라 근처 오브젝트 가림, Netlify 표시와 상호작용 버튼 간섭을 개선.
- 부드러운 감쇠 보간 카메라(회전/추적/높이), 화면 드래그, Q/R 연속 회전, F/목표 보기, 장애물 접근 시 카메라 거리를 자동 조절.
- 이동 입력에 가속/감속, 아날로그 조이스틱 데드존, 실제 모델 회전, 보행 애니메이션 적용. W/A/S/D, 방향키, E 상호작용 유지.
- 장소 이동은 페이드 아웃 → 장소/안내 문구 → 새 장면 페이드 인. 전환 중 입력 및 중복 상호작용 차단. 같은 장소에서는 다음 목표를 향해 자연스러운 시점 전환.
- 목표 방향 화살표/거리, 미니맵 시점 삼각형, 모바일 세로 화면 HUD 및 하단 버튼 개선.
- 정적 3D 지오메트리 캐시, 후면/바깥 화면 면 제외, 지면 먼저 그리기, 더 낮은 고해상도 픽셀 상한으로 렌더링 부담 완화.
- 기존 저장 키/형식 유지. ?playtest=1은 본 게임과 분리된 세션 저장을 사용하는 실제 플레이 테스트.
- node test-v04.cjs 통과: 완만한 가속/감속, 조이스틱, 시점 보간/드래그/목표 보기, 9단계 입학, 중복 전환 방지, 캐시, 수업/결투, 구버전 저장, 테스트 모드 격리.

아직 실물 Android 기기 성능/멀티터치 조작 테스트 및 완전한 충돌 물리는 미완료.
# v0.4 — 별빛 마법학교 (2026-12-26)

## Implemented
- Original fantasy academy, original protagonist/custom name, houses and spells. The third-person world uses dependency-free perspective-projected 3D geometry with low-poly visuals and a following camera.
- Landscape-first HUD, pointer/touch joystick, WASD/arrow keys, camera rotation, minimap, contextual interaction and distance marker.
- Nine interactive admission stages (station, ticket gate, train, compartment, snack, window, valley guide, academy entrance, house assignment) plus free exploration. Four houses have equal 25% assignment.
- Existing storage key crh.star.02 and all v0.3 numeric progress, class completion, battle and house indices retained. Automatic raw backup in crh.star.02.v03.backup when migrating a legacy save. Completed admissions remain completed. JSON export/import retained. Existing spell/house names now map by their original indices to original fantasy equivalents.
- Existing 3 classes, 8 spells, 4 herbs, daily rest, student record, basic and learned spell duel effects retained. Lesson +50 XP, practice +20 XP, admission +100 XP; max level 1000. Duel +40 XP and +10 coins preserved.
- Starter item inventory and persistent admission progress/location.

## Provisional design
- 100 XP per level (formula not yet defined in brief); coins and duel rewards remain legacy values. Spell damage values retained. No calendar-based daily constraint; day advances with rest.
- Low-poly geometry, corridor bounds rather than full environment physics, fixed following camera with 45-degree rotation. Window journey is an interaction, not a moving train cutscene. No sound/voice in this version.

## Not implemented
- Continuous large open world, detailed character model/animation, full collision, 8 classes and 18 spells, full gear/shop/crafting, flight, creatures, enemy AI, rare relics and secret quests, school-specific rooms, APK packaging and physical Android testing.
- Protected franchise-specific character designs, story details, locations, names, assets and music are not recreated; mechanics are implemented in an original setting.

## Verification
- node test-v04.cjs: simulated DOM/canvas regression checks for movement/joystick, nine interactions, house, XP, class, practice, duel, reload, legacy migration and all scene render paths.
- Browser direct local file launch was blocked in the execution environment. Physical mobile testing is pending.


## 실제 배포판 플레이 검증
v0.4.1 독립 테스트 캐릭터로 조이스틱을 직접 조작해 9단계 입학 여행을 처음부터 완료. 장소 안내 전환, 카메라 버튼 및 드래그, 목표 보기, 별무리 배정, Lv.2 / 100 XP 보상과 새로고침 복원 확인. 사용자 본 저장과 분리된 세션을 사용함.
재검토 후 알림 위치를 화면 아래로 이동하고, 열차 객실 천장/조명 및 좁은 실내에 적합한 짧고 낮은 카메라 추가. 회귀 테스트 통과.

