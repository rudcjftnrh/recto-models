# recto-models

Recto(크롬 확장)의 기기 안 번역에 쓰는 Mozilla 번역 모델의 사본입니다. Recto는 평소 Mozilla의 공개 저장소에서 모델을 받고, 그곳에서 받지 못할 때만 이 사본을 씁니다.

- 출처: Mozilla가 공개한 Google Cloud Storage 저장소 `moz-fx-translations-data--303e-prod-translations-data`(모델 목록 `db/models.json`). 파일은 고치지 않고 그대로 둡니다.
- 사용 조건: Mozilla Public License 2.0(LICENSE). Mozilla의 번역 모델 저장소(mozilla/translations, mozilla/firefox-translations-models)가 밝힌 조건을 따릅니다.
- 담긴 것: Recto가 다루는 현대어와 영어 사이의 출시 모델 전부(PC용 base, 휴대전화용 base-memory, 작은 tiny). 영어가 아닌 두 언어 사이는 영어를 거쳐 번역합니다.
- 파일은 저장소가 아니라 Releases 첨부 파일로 둡니다(저장소 크기 권장선 1GB를 넘기 때문). 첨부 파일 이름은 원래 경로의 `/`를 `__`로 바꾼 것입니다. 각 릴리스에 고른 모델의 목록(`db__models.json`)과 파일 해시(`SHA256SUMS`)가 함께 있습니다.
- 갱신: Actions의 'update models'가 매주 월요일(UTC 03:17) Mozilla 목록을 보고, 고른 모델의 경로·해시가 지난 릴리스와 다를 때만 새 릴리스를 만들어 '최신'으로 표시합니다(`tools/mirror.py`). Actions 탭에서 바로 돌릴 수도 있습니다. 모델 파일은 목록의 해시와 맞을 때만 올라갑니다.
- Recto는 `releases/latest/download/<첨부 파일>`로 받으므로 새 릴리스를 따라 저절로 바뀝니다.

## 모델 정보표

`catalog.json`은 Recto가 유료 번역에 쓰는 AI 모델(Claude, Gemini, OpenAI)의 이름과 요금, 설정을 적은 자료 파일입니다. Recto가 하루 한 번 읽습니다. 고치는 절차는 `CATALOG.md`에 있고, 올리기 전에 `tools/check-catalog.mjs`로 검사합니다.
