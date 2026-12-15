#!/usr/bin/env python3
"""Recompute every numeric answer in the lessons.

Each problem carries lines like   check: sqrt(2*9.81*3) ~ 7.67
The left side is evaluated and must match the right side within 1%
(or the tolerance given as `tol 0.05`).  Also checks problem structure.
"""
import glob, os, re, sys
from math import *
def atan2d(y, x): return degrees(atan2(y, x))

here = os.path.dirname(os.path.abspath(__file__))
bad = n = 0
mc = fr = part = 0
letters = {}
for path in sorted(glob.glob(os.path.join(here, '..', 'src', 'lessons', '*.md'))):
    name = os.path.basename(path)
    lesson = ''
    block = None
    for i, line in enumerate(open(path, encoding='utf8'), 1):
        line = line.rstrip('\n')
        if line.startswith('=== '): lesson = line[4:].strip()
        m = re.match(r'\?(mc|fr|part)\b(.*)', line)
        if m:
            block = dict(kind=m[1], arg=m[2].split(), line=i, opts='', sol=False, ans=False, checks=0)
        elif line == '?end':
            k = block['kind']
            if k == 'mc':
                mc += 1; a = block['arg'][1]; letters[a] = letters.get(a, 0) + 1
                if a.lower() not in block['opts']: print(f'{name}:{block["line"]} answer {a} not an option'); bad += 1
                if not block['opts'] in ('abcd', 'abcde'): print(f'{name}:{block["line"]} options {block["opts"]}'); bad += 1
            elif k == 'fr': fr += 1
            else: part += 1
            if not block['sol']: print(f'{name}:{block["line"]} no solution'); bad += 1
            if k != 'mc' and not block['ans']: print(f'{name}:{block["line"]} no answer'); bad += 1
            block = None
        elif block:
            if re.match(r'[a-e]\) ', line): block['opts'] += line[0]
            if line == 'sol:': block['sol'] = True
            if line.startswith('ans:'): block['ans'] = True
            c = re.match(r'check: (.*) ~ (\S+)(?: tol (\S+))?$', line)
            if c:
                n += 1
                got, want, tol = eval(c[1]), eval(c[2]), float(c[3] or 0.01)
                if abs(got - want) > tol * abs(want):
                    print(f'{name}:{i} [{lesson}] {c[1]} = {got:.5g}, expected {want:g}'); bad += 1
            elif line.startswith('check:'):
                print(f'{name}:{i} unreadable check'); bad += 1
print(f'{mc} multiple choice, {fr} written, {part} long-problem parts; {n} calculations; answer letters {dict(sorted(letters.items()))}')
print('All good.' if not bad else f'{bad} problem(s).')
sys.exit(bool(bad))
