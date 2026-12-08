#!/usr/bin/env python3
"""把上级「中药食养」目录中的资料整理成网站可用的 data/content.js"""
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PARENT = ROOT.parent


def first_title(text, fallback):
    for line in text.splitlines():
        line = line.strip()
        if line.startswith('# '):
            return line[2:].strip()
    return fallback


def excerpt(text, limit=120):
    lines = []
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith('#') or s.startswith('|') or s.startswith('---'):
            continue
        if s.startswith('>') or s.startswith('-') or s.startswith('*'):
            continue
        s = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', s)
        s = re.sub(r'https?://\S+', '', s)
        s = re.sub(r'[*`\[\]]', '', s)
        if not s.strip():
            continue
        lines.append(s)
        if len(''.join(lines)) > limit:
            break
    return (' '.join(lines))[:limit]


def read(path):
    return path.read_text(encoding='utf-8', errors='replace')


# 1. 原创辨证食养文章
articles = []
for p in sorted((ROOT / 'content' / 'articles').glob('*.md')):
    text = read(p)
    articles.append({
        'id': p.stem,
        'title': first_title(text, p.stem),
        'content': text,
        'excerpt': excerpt(text),
    })

# 2. 鲜食食谱
recipes = []
recipe_root = PARENT / '互联网狗饭食谱'
for species_dir, species in [('狗', '犬'), ('猫', '猫')]:
    for age_dir in sorted((recipe_root / species_dir).iterdir()):
        if not age_dir.is_dir():
            continue
        age = age_dir.name
        for p in sorted(age_dir.glob('*.md')):
            text = read(p)
            recipes.append({
                'id': f'{species_dir}-{age}-{p.stem}',
                'species': species,
                'age': age,
                'breed': p.stem,
                'title': first_title(text, p.stem),
                'content': text,
                'excerpt': excerpt(text),
            })

# 3. 食材营养表
nutrition = []
nut_dir = recipe_root / '各食物营养成分表'
for p in sorted(nut_dir.glob('*.md')):
    text = read(p)
    nutrition.append({
        'id': 'nut-' + p.stem,
        'title': first_title(text, p.stem),
        'content': text,
        'excerpt': excerpt(text),
    })

# 4. 典籍目录（只登记元数据，不嵌入 OCR 全文）
books = []
for folder, group in [
    ('宠物生理病理库/宠物生理病理库.markdown格式资料库', '宠物生理病理库'),
    ('药膳资料书籍库/药膳资料书籍库.markdown格式资料库', '药膳资料书籍库'),
]:
    base = PARENT / folder
    if not base.exists():
        continue
    for p in sorted(base.rglob('*.md')):
        if '_assets' in p.parts:
            continue
        name = p.name
        title = re.split(r'\s+\(|_', name)[0].strip()
        category = p.parent.name if p.parent != base else '综合'
        books.append({
            'id': f'{group}-{p.stem[:24]}',
            'group': group,
            'category': category,
            'title': title,
            'filename': name,
            'sizeKB': round(p.stat().st_size / 1024),
        })

# 5. 资料库总说明
source_notes = []
for p in [recipe_root / 'README.md', nut_dir / 'README.md']:
    if p.exists():
        text = read(p)
        source_notes.append({
            'id': 'note-' + p.stem,
            'title': first_title(text, p.stem),
            'content': text,
        })

data = {
    'meta': {
        'title': '格物草本网',
        'tagline': '中兽医宠物食养知识库',
        'built': '2026-12-08',
    },
    'articles': articles,
    'recipes': recipes,
    'nutrition': nutrition,
    'books': books,
    'sourceNotes': source_notes,
}

out = ROOT / 'data' / 'content.js'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(
    '/* 由 build_data.py 从「中药食养」资料目录生成，请勿直接编辑 */\n'
    'window.SITE_DATA = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n',
    encoding='utf-8',
)

print(f'articles={len(articles)} recipes={len(recipes)} nutrition={len(nutrition)} '
      f'books={len(books)} notes={len(source_notes)}')
print(f'output={out} size={out.stat().st_size // 1024}KB')
