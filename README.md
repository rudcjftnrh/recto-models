# recto-models

Recto(크롬 확장)의 기기 안 번역에 쓰는 Mozilla 번역 모델의 사본입니다. Recto는 평소 Mozilla의 공개 저장소에서 모델을 받고, 그곳에서 받지 못할 때만 이 사본을 씁니다.

- 출처: Mozilla가 공개한 Google Cloud Storage 저장소 `moz-fx-translations-data--303e-prod-translations-data`(모델 목록 `db/models.json`). 파일은 고치지 않고 그대로 둡니다.
- 사용 조건: Mozilla Public License 2.0(LICENSE). Mozilla의 번역 모델 저장소(mozilla/translations, mozilla/firefox-translations-models)가 밝힌 조건을 따릅니다.
- 담긴 것: Recto가 다루는 현대어와 영어 사이의 출시 모델 전부(PC용 base, 휴대전화용 base-memory, 작은 tiny). 영어가 아닌 두 언어 사이는 영어를 거쳐 번역합니다.
- 파일은 저장소가 아니라 Releases 첨부 파일로 둡니다(저장소 크기 권장선 1GB를 넘기 때문). 첨부 파일 이름은 원래 경로의 `/`를 `__`로 바꾼 것입니다. 각 릴리스에 고른 모델의 목록(`db__models.json`)과 파일 해시(`SHA256SUMS`)가 함께 있습니다.
- 만드는 법: Actions 탭의 'mirror models'를 태그를 넣어 돌립니다(`tools/mirror.py`). 모델 파일은 목록의 해시와 맞을 때만 올라갑니다.
