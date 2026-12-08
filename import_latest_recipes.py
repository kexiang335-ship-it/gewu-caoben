"""Convert the current DOCX recipe set into publishable Markdown and site data."""
import json
import os
import re
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

SITE = Path(__file__).resolve().parent
SOURCE = Path(os.environ.get('RECIPE_SOURCE_DIR', SITE.parent / '食谱'))
if not SOURCE.is_dir():
    raise SystemExit('Set RECIPE_SOURCE_DIR to the current DOCX recipe directory.')
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
W = '{' + NS['w'] + '}'


def text_of(node):
    return ''.join(t.text or '' for t in node.findall('.//w:t', NS)).strip()


def docx_markdown(path):
    with ZipFile(path) as archive:
        body = ET.fromstring(archive.read('word/document.xml')).find('w:body', NS)
    lines = []
    for node in body:
        kind = node.tag.rsplit('}', 1)[-1]
        if kind == 'p':
            content = text_of(node)
            if not content:
                continue
            style = node.find('w:pPr/w:pStyle', NS)
            style = style.get(W + 'val', '') if style is not None else ''
            level = {'Heading1': 1, 'Heading2': 2, 'Heading3': 3}.get(style)
            if level:
                content = '#' * level + ' ' + content
            lines.append(content)
        elif kind == 'tbl':
            rows = []
            for row in node.findall('w:tr', NS):
                cells = [text_of(cell).replace('|', r'\|') for cell in row.findall('w:tc', NS)]
                if cells:
                    rows.append(cells)
            if rows:
                width = max(map(len, rows))
                rows = [row + [''] * (width - len(row)) for row in rows]
                lines.append('| ' + ' | '.join(rows[0]) + ' |')
                lines.append('| ' + ' | '.join(['---'] * width) + ' |')
                lines.extend('| ' + ' | '.join(row) + ' |' for row in rows[1:])
    if lines and lines[0].startswith('出处：'):
        title_index = next((i for i, line in enumerate(lines) if line.startswith('# ')), None)
        if title_index is not None:
            lines.insert(0, lines.pop(title_index))
    return '\n\n'.join(lines).replace('\n\n|', '\n|').replace('|\n\n|', '|\n|') + '\n'


raw = (SITE / 'data/content.js').read_text(encoding='utf-8')
data = json.loads(raw.split('window.SITE_DATA = ', 1)[1].rsplit(';', 1)[0])
by_id = {recipe['id']: recipe for recipe in data['recipes']}
files = [p for p in SOURCE.rglob('*.docx')
         if len(p.relative_to(SOURCE).parts) == 3
         and f'{p.relative_to(SOURCE).parts[0]}-{p.relative_to(SOURCE).parts[1]}-{p.stem}' in by_id]
assert len(files) == 17, f'Expected 17 current recipe files, got {len(files)}'
dest = SITE / 'content/recipes'
dest.mkdir(parents=True, exist_ok=True)
for number, path in enumerate(sorted(files), start=1):
    species, age, filename = path.relative_to(SOURCE).parts
    rid = f'{species}-{age}-{path.stem}'
    recipe = by_id[rid]
    markdown = docx_markdown(path)
    output = dest / f'recipe-{number:02d}.md'
    output.write_text(markdown, encoding='utf-8')
    recipe['content'] = markdown
    recipe['title'] = next(line[2:] for line in markdown.splitlines() if line.startswith('# '))
    recipe['excerpt'] = next((line[:120] for line in markdown.splitlines() if line and not line.startswith('#') and not line.startswith('出处：') and not line.startswith('整理日期：')), '')
    recipe['download'] = f'content/recipes/{output.name}'
    recipe['version'] = '2026-12-08 当前版'

guide = docx_markdown(next(SOURCE.glob('00-*.docx')))
if not guide.startswith('# '):
    guide = '# ' + guide
(dest / 'guide.md').write_text(guide, encoding='utf-8')
data['recipeGuide'] = guide
data['meta']['recipeVersion'] = '2026-12-08 当前版'
(SITE / 'data/content.js').write_text(
    '/* 从中药食养资料生成的站点数据；食谱以“食谱”目录当前版 DOCX 为准 */\n'
    + 'window.SITE_DATA = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n',
    encoding='utf-8',
)
print(f'Imported {len(files)} current DOCX recipes and guide into {dest}')
