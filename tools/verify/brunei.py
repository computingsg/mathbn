# Independent check of js/content/brunei.js, the eight "Maths in Life" lessons about Brunei.
# Every practice answer is worked out again here from the numbers in the question.
import json, os, subprocess
from fractions import Fraction as F

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
js = """
import { BRUNEI } from './js/content/brunei.js';
const o = {};
for (const [id, t] of Object.entries(BRUNEI)) for (const q of t.practice || [])
  o[id + '/' + q.id] = q.type === 'mcq' ? [].concat(q.answer) : q.blanks.map(b => b.answer);
console.log(JSON.stringify(o));
"""
stored = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=ROOT))
C = {}
only = lambda xs: xs[0] if len(xs) == 1 else (_ for _ in ()).throw(AssertionError(f'not unique: {xs}'))

# p1L5 water taxi with 10 seats
C['p1L5/a'] = [10 - 7]; C['p1L5/b'] = [only([n for n in range(11) if 8 + n == 10])]; C['p1L5/c'] = [5 * 1]
C['p1L5/d'] = [only([i for i, (a, b) in enumerate([(4, 5), (6, 4), (7, 2)]) if a + b == 10])]
C['p1L5/e'] = [9 - 3 + 2]; C['p1L5/f'] = [14 - 10]
C['p1L5/g'] = only([[a, b] for a in range(11) for b in range(11) if a + b == 10 and a - b == 2])

# p2L6 nasi katok: packet $1, drink $2
C['p2L6/a'] = [8]; C['p2L6/b'] = [4 * 1 + 3 * 2]; C['p2L6/c'] = [10 - 7]
C['p2L6/d'] = [0]   # 5 packets + 5 drinks = 5 + 10; he counted one drink only
assert 5 * 1 + 1 * 2 == 7 != 5 * 1 + 5 * 2
C['p2L6/e'] = [12 // 3]; C['p2L6/f'] = [30 - 18]
C['p2L6/g'] = [only([d for d in range(8) if (7 - d) * 1 + d * 2 == 10])]

# p2L7 pictograph (one dot = 2 pupils) and bar chart
dots = {'malaya': 5, 'Kelupis': 4, 'Penyaram': 3, 'Kuih cincin': 2}; votes = {k: 2 * v for k, v in dots.items()}
boxes = {'Fri': 20, 'Sat': 35, 'Sun': 30, 'Mon': 15}
C['p2L7/a'] = [votes['Penyaram']]; C['p2L7/b'] = [votes['malaya'] - votes['Kuih cincin']]; C['p2L7/c'] = [sum(votes.values())]
C['p2L7/d'] = [12 // 2]; C['p2L7/e'] = [boxes['Sat']]; C['p2L7/f'] = [sum(boxes.values())]
def tie(k):
    v = dict(votes); v[k] += 4; m = max(v.values()); return list(v.values()).count(m) == 2
C['p2L7/g'] = [only([i for i, k in enumerate(['Kelupis', 'Penyaram', 'Kuih cincin']) if tie(k)])]

# p3L5 weaving and mirror lines
grid = {(1, 1), (1, 5), (2, 1), (2, 2), (2, 4), (2, 5)} | {(r, c) for r in (3, 4) for c in range(1, 6)}
lines = ({(r, 6 - c) for r, c in grid} == grid) + ({(5 - r, c) for r, c in grid} == grid)
C['p3L5/a'] = [7 + 7]; C['p3L5/b'] = [[0, 1, 2].index(lines)]
C['p3L5/c'] = [list(range(10, 0, -1))[3 - 1]]
strip = (['diamond', 'star', 'leaf', 'leaf'] * 5)[18 - 1]; C['p3L5/d'] = [['diamond', 'star', 'leaf'].index(strip)]
C['p3L5/e'] = [12 * 9]; C['p3L5/f'] = [5 + 8 + 8]; C['p3L5/g'] = [min(m for m in range(26) if (25 - m) % 2 == 0)]

# p3L6 tamu bar chart
b = {'Paku': 40, 'kangkong': 55, 'cucumber': 30, 'limes': 45}
C['p3L6/a'] = [b['limes']]; C['p3L6/b'] = [b['kangkong'] - b['cucumber']]; C['p3L6/c'] = [sum(b.values())]; C['p3L6/d'] = [b['Paku'] * 2]
C['p3L6/e'] = [i for i, (x, y) in enumerate([('Paku', 'limes'), ('kangkong', 'cucumber'), ('Paku', 'kangkong')]) if b[x] + b[y] == 85]
C['p3L6/f'] = [150 - 40 - 65]

# L3 Temburong Bridge
C['L3/a'] = [F(30, 60) * 60]; C['L3/b'] = [F('3.6') + F('14.5') + F('11.8')]; C['L3/c'] = [F('14.5') - F('11.8')]
C['L3/d'] = [60 // 12]; C['L3/e'] = [5 * F('0.53')]; C['L3/f'] = list(divmod(15 * 2 * 5, 60)); C['L3/g'] = [(F(30, 60) - F(30, 80)) * 60]

# p5L4 tide and rain graphs
tide = {6: F('0.6'), 8: F(1), 10: F('1.6'), 12: F(2), 14: F('1.7'), 16: F('1.1'), 18: F('0.6')}; rain = [310, 150, 120, 200, 240, 210]
C['p5L4/a'] = [tide[10]]; C['p5L4/b'] = [max(tide.values()) - min(tide.values())]
rise = [tide[h + 2] - tide[h] for h in (6, 8, 10)]; assert rise.count(max(rise)) == 1; C['p5L4/c'] = [rise.index(max(rise))]
C['p5L4/d'] = [(tide[12] + tide[14]) / 2]; C['p5L4/e'] = [rain[0] - rain[2]]; C['p5L4/f'] = [F(sum(rain), 6)]
assert sum(rain) == 1230; C['p5L4/g'] = [200 * 7 - 1230]

# p6L5 dollars and ringgit: B$1 = S$1, practice rate $1 = RM3.20
r = F('3.2'); pct = lambda p: F(100 - p, 100)
C['p6L5/a'] = [25]; C['p6L5/b'] = [40 * pct(15)]
P, Q = 100 * pct(20), 100 * pct(10) * pct(10); C['p6L5/c'] = [0 if P < Q else 1 if Q < P else 2]
C['p6L5/d'] = [160 / r]; C['p6L5/e'] = [(52 - 2) * r]; C['p6L5/f'] = [36 / pct(25)]; C['p6L5/g'] = [120 / r - 45 * pct(20)]

bad = [k for k in stored if [float(x) for x in C.get(k, [])] != [float(x) for x in stored[k]]]
for k in bad: print('MISMATCH', k, C.get(k), stored[k])
assert set(C) == set(stored), set(C) ^ set(stored)
print(f'{len(stored)} questions,', 'PROBLEMS' if bad else 'ALL OK')
