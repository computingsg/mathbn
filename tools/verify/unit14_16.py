# Independent check of units 14 to 16 (Everyday Maths, Year 4). Stored answers are read from the site's own files.
import json, subprocess, os
from math import gcd
from decimal import Decimal as D, ROUND_HALF_UP
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
js = "import('./js/content/index.js').then(({TOPICS:T})=>{const o={};for(const id of ['t27','t28','t29','t30','t31','t32'])for(const q of T[id].practice)o[id+'/'+q.id]=q.type==='mcq'?[].concat(q.answer):q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))})"
stored = json.loads(subprocess.check_output(['node', '-e', js], cwd=root))
C = {}
rain = dict(Oct=15, Nov=20, Dec=25, Jan=10); satay = [4, 6, 5]
C['t27/a'] = [rain['Nov']]; C['t27/b'] = [rain['Dec'] - rain['Jan']]
C['t27/c'] = [satay[1] * 20]; C['t27/d'] = [sum(satay) * 20]; C['t27/e'] = [80 // 20]; C['t27/f'] = [(80 + 100) // 2]
ticks = [0, 10, 20, 40, 50]; C['t27/g'] = [1 if len({b - a for a, b in zip(ticks, ticks[1:])}) > 1 else 0]
C['t27/h'] = [120 - 30 - 45 - 20]; C['t27/i'] = [gcd(gcd(150, 200), 350)]
C['t28/a'] = [70 - 60, 2 * 60]; C['t28/b'] = [0]; C['t28/c'] = [2]
C['t28/d'] = [10, 5 * 10, 20, 3 * 20]
# still true from 0: the scores and their difference; the bars are no longer twice as tall
C['t28/j'] = [i for i, x in enumerate([70 == 70, 70 - 60 == 10, (70 - 0) == 2 * (60 - 0)]) if x]; C['t28/e'] = [1]
m, t, w, h = 20, 35, 30, 10
C['t28/f'] = [i for i, x in enumerate([t == max(m, t, w, h), w == 3 * h, 2 * m == t, m + t + w + h == 95]) if x]
C['t28/g'] = [(140 - 100) // (120 - 100), 140 - 120]; C['t28/h'] = [120 // 20, 140 // 20]; C['t28/i'] = [40 + 3 * (50 - 40)]
C['t29/a'] = [20 - 14]; C['t29/b'] = [next(n for n in range(1, 99) if 9 * n >= 45)]; C['t29/c'] = [1]
C['t29/d'] = [25 + 10, 18 + 4, 35 - 22]; C['t29/e'] = [2 if 30 - 8 - 12 == 15 - 5 else -1]; C['t29/f'] = [500 - 220 - 180]
C['t29/g'] = [40 + 15 - 22 - 8]; C['t29/h'] = [max(s for s in range(26) if 6 * (25 - s) >= 90)]
C['t29/i'] = [n for n in range(100) if 18 + 4 * n == 6 + 7 * n]
r5 = lambda x: (D(x) / D('0.05')).quantize(D(1), ROUND_HALF_UP) * D('0.05')
C['t30/a'] = [D(10) / 4]; C['t30/b'] = [50 - D('12.30') - D('8.70')]; C['t30/c'] = [2]
C['t30/d'] = [0 if D('9.00') / 6 < D('6.40') / 4 else 1]; C['t30/e'] = [r5('7.43'), r5('12.61')]
C['t30/f'] = [10 - 3 * D('2.35')]; on = 80 - 15 + D('6.50'); C['t30/g'] = [on, on - 70]
C['t30/h'] = [sum(D('1.20') for i in range(1, 10) if i % 3)]; C['t30/i'] = [2 * r5('2.42'), r5(2 * D('2.42'))]
C['t31/a'] = [1]; C['t31/b'] = [30 * 3]; C['t31/c'] = [15 * 1]; C['t31/d'] = [20000 // 10000]; C['t31/e'] = [60 // 3]
C['t31/f'] = [1 if 20 * 3 > 50 else 0]; C['t31/g'] = [60 // 3, 24 - 60 // 3]; C['t31/h'] = [200 * D('3.20') - 200 * D('3.00')]; C['t31/i'] = [(100 * 3 - 210) // 3]
def word(k, n): return 0 if k == 0 else 4 if k == n else 2 if 2 * k == n else 3 if 2 * k > n else 1
C['t32/a'] = [word(0, 6)]; C['t32/b'] = [word(4, 8)]; C['t32/c'] = [word(sum(x < 7 for x in range(1, 7)), 6)]
C['t32/d'] = [word(1, 10)]; C['t32/e'] = [word(24, 30)]
C['t32/f'] = [i for i, (r, b) in enumerate([(3, 5), (4, 4), (2, 6)]) if r == b]; C['t32/g'] = [0 if D(3) / 4 > D(5) / 10 else 1]
C['t32/h'] = [2]; C['t32/i'] = [n for n in range(50) if 2 * (3 + n) == 9 + n]
bad = 0
for k in stored:
    good = [float(x) for x in C.get(k, [])] == [float(x) for x in stored[k]]
    bad += not good
    print(f"{k}: computed {[float(x) for x in C.get(k, [])]} stored {stored[k]} {'OK' if good else 'MISMATCH'}")
assert set(C) == set(stored)
print('ALL MATCH' if not bad else 'PROBLEMS')
