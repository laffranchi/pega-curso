#!/usr/bin/env python3
"""Lança uma atualização do Pega!. Uso: python3 lanca.py "O que mudou"
Depois, commit e push na main. Quem tem o app vê "Nova versão disponível" na próxima abertura."""
import json, pathlib, re, sys
raiz = pathlib.Path(__file__).resolve().parent
arq, sw = raiz / 'versao.json', raiz / 'sw.js'
v = json.loads(arq.read_text('utf-8'))['versao'] + 1 if arq.exists() else 1
tipos = {'.html', '.js', '.css', '.woff2', '.png', '.svg', '.webmanifest'}
l = ['./'] + sorted(f.relative_to(raiz).as_posix() for f in raiz.rglob('*') if f.suffix in tipos and f != sw and '.git' not in f.parts)
novo, n = re.subn(r'const VERSAO = .*', lambda _: f'const VERSAO = {v}, ARQUIVOS = {json.dumps(l)};', sw.read_text('utf-8'), count=1)
assert n == 1, 'linha VERSAO não encontrada em sw.js'
sw.write_text(novo, 'utf-8')
arq.write_text(json.dumps({'versao': v, 'novidades': sys.argv[1] if len(sys.argv) > 1 else 'Melhorias no curso.'}, ensure_ascii=False) + '\n', 'utf-8')
print('Versão', v, 'pronta')
