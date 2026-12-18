#!/usr/bin/env python3
"""Mozilla 번역 모델 사본 만들기(Recto 기기 안 번역의 대비용 사본).

Mozilla가 공개한 Google Cloud Storage 저장소의 모델 목록(db/models.json)에서, 아래 LANGS의 언어와 영어 사이
출시 모델(releaseStatus가 'Release'로 시작)을 모두 받아 OUT 폴더에 GitHub Releases 첨부 파일 이름으로 둡니다.
첨부 파일 이름은 저장소 안 경로의 '/'를 '__'로 바꾼 것입니다(예: models/en-ko/.../vocab.enko.spm.gz → models__en-ko__...__vocab.enko.spm.gz).
- 모델 파일은 목록의 uncompressedHash(푼 파일의 SHA-256)와 견줘 맞지 않으면 멈춥니다.
- 고른 모델만 남긴 목록을 db__models.json으로, 받은 파일 전부의 SHA-256을 SHA256SUMS로 둡니다.
쓰는 법:
  python3 mirror.py OUT                 모델을 받아 OUT에 둠
  python3 mirror.py --signature [목록]   고른 모델의 지문(경로·해시로 만든 SHA-256). 목록을 주지 않으면 Mozilla 목록에서.
                                         지난 릴리스의 db__models.json과 지문이 같으면 새 릴리스를 만들지 않습니다.
  python3 mirror.py --tag               Mozilla 목록 생성일로 만든 태그(models-YYYY-MM-DD)
"""
import gzip, hashlib, json, os, sys, urllib.request

BUCKET = 'https://storage.googleapis.com/moz-fx-translations-data--303e-prod-translations-data'
# Recto가 다루는 현대어(한국어 포함). 모델이 없는 언어(예: 티베트어)는 건너뜁니다.
LANGS = ['ko', 'ja', 'zh', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'vi', 'th', 'id', 'tr', 'ar', 'hi',
         'nl', 'pl', 'uk', 'cs', 'sv', 'fa', 'he', 'el', 'bn', 'ms', 'bo']
FILE_KEYS = ['model', 'lexicalShortlist', 'vocab', 'srcVocab', 'trgVocab']


def get(url):
    with urllib.request.urlopen(url, timeout=300) as r:
        return r.read()


def asset(path):
    return path.replace('/', '__')


def select(reg):
    """LANGS와 영어 사이의 출시 모델. → ({방향: [모델]}, [모델 없는 방향])"""
    keep, missing = {}, []
    for lang in LANGS:
        for pair in (f'{lang}-en', f'en-{lang}'):
            rel = [m for m in reg['models'].get(pair, []) if str(m.get('releaseStatus') or '').startswith('Release')]
            if rel:
                keep[pair] = rel
            else:
                missing.append(pair)
    return keep, missing


def signature(reg):
    """고른 모델의 파일 경로와 해시로 만든 지문. 목록의 생성 시각처럼 모델과 상관없는 값은 넣지 않습니다."""
    keep, _ = select(reg)
    rows = sorted(
        f"{pair}|{m.get('architecture')}|{k}|{f['path']}|{f.get('uncompressedHash', '')}"
        for pair, ms in keep.items() for m in ms for k, f in (m.get('files') or {}).items() if k in FILE_KEYS
    )
    return hashlib.sha256('\n'.join(rows).encode()).hexdigest()


def main():
    if sys.argv[1] == '--signature':
        reg = json.load(open(sys.argv[2], encoding='utf-8')) if len(sys.argv) > 2 else json.loads(get(f'{BUCKET}/db/models.json'))
        print(signature(reg))
        return
    if sys.argv[1] == '--tag':
        reg = json.loads(get(f'{BUCKET}/db/models.json'))
        print('models-' + str(reg.get('generated', ''))[:10])
        return
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    reg = json.loads(get(f'{BUCKET}/db/models.json'))
    keep, missing = select(reg)
    sums, total = [], 0
    for pair, rel in keep.items():
        for m in rel:
            for k in FILE_KEYS:
                f = (m.get('files') or {}).get(k)
                if not f:
                    continue
                data = get(f"{BUCKET}/{f['path']}")
                want = f.get('uncompressedHash')
                if want:
                    got = hashlib.sha256(gzip.decompress(data) if f['path'].endswith('.gz') else data).hexdigest()
                    if got != want:
                        sys.exit(f"해시 불일치: {f['path']} ({got} != {want})")
                name = asset(f['path'])
                with open(os.path.join(out, name), 'wb') as fh:
                    fh.write(data)
                sums.append(f'{hashlib.sha256(data).hexdigest()}  {name}')
                total += len(data)
                print(f"{pair} {m.get('architecture')} {k} {len(data) / 1048576:.1f}MB", flush=True)
    sub = {k: v for k, v in reg.items() if k != 'models'}
    sub['models'] = keep
    sub['mirroredFrom'] = BUCKET
    with open(os.path.join(out, 'db__models.json'), 'w', encoding='utf-8') as fh:
        json.dump(sub, fh, ensure_ascii=False)
    with open(os.path.join(out, 'SHA256SUMS'), 'w') as fh:
        fh.write('\n'.join(sums) + '\n')
    print(f'방향 {len(keep)}개, 파일 {len(sums)}개, {total / 1048576:.0f}MB. 모델 없음: {", ".join(missing) or "없음"}')
    print(f"목록 생성 시각: {reg.get('generated')}")


if __name__ == '__main__':
    main()
