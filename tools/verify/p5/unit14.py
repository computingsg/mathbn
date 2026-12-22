# Independent check of the data pages: Year 5 unit 14 and Year 6 unit 10. Stored answers are read from the site's own files.
import json, subprocess, os
from statistics import mean, median, mode
from itertools import product
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')
js = "Promise.all([import('./js/content/p5/index.js'),import('./js/content/p6/index.js')]).then(m=>{const T={...m[0].TOPICS,...m[1].TOPICS},o={};for(const id of ['p5t27','p5t28','p5t29','p6t22','p6t23'])for(const q of T[id].practice)o[id+'/'+q.id]=q.type==='mcq'?[].concat(q.answer):q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))})"
stored = json.loads(subprocess.check_output(['node', '-e', js], cwd=root))
C = {}
rng = lambda x: max(x) - min(x)
C['p5t27/a'] = [mode([3, 4, 4, 5, 4, 6])]; C['p5t27/b'] = [rng([31, 34, 33, 30, 32])]
C['p5t27/c'] = [median([7, 2, 5, 9, 4])]; C['p5t27/d'] = [mean([12, 15, 9, 8])]
C['p5t27/e'] = [median([130, 142, 136, 128, 140, 134])]; C['p5t27/f'] = [median([8, 3, 9, 5, 7])]
k = [20, 30, 30, 40, 50]; C['p5t27/g'] = [mode(k), mean(k)]
C['p5t27/h'] = [x for x in range(50) if mean([7, 9, 10, 5, x]) == 8]
sol = [(a, c) for a in range(6) for c in range(5, 30) if a + 5 + c == 18 and c - a == 7]; assert len(sol) == 1
C['p5t27/i'] = list(sol[0])
C['p5t28/a'] = [mean([9, 10, 10, 11])]; d = [5, 6, 6, 7, 51]; C['p5t28/b'] = [mean(d), median(d)]; C['p5t28/c'] = [1]; C['p5t28/d'] = [2]
A, B = [4, 5, 6, 5], [0, 1, 9, 10]; C['p5t28/e'] = [1 if mean(A) == mean(B) and rng(A) < rng(B) else -1]
C['p5t28/f'] = [(5 * 12 + 18) / 6]; r = [2, 3, 3, 4, 18]
C['p5t28/g'] = [i for i, x in enumerate([sum(mean(r) > v for v in r) == 4, median(r) == 3, rng(r) == 15, mean(r[:4]) == 3]) if x]
C['p5t28/h'] = [x for x in range(101) if (4 * 75 + x) / 5 == 78]; C['p5t28/i'] = [(20 * 70 + 30 * 80) / 50]
C['p5t29/a'] = [0]; C['p5t29/b'] = [36 / 2, 36 / 4]; C['p5t29/c'] = [100 - 40 - 35]; C['p5t29/d'] = [200 * 30 / 100]
C['p5t29/e'] = [60 - 25 - 15]; C['p5t29/f'] = [n for n in range(1, 500) if 20 * n == 800]; p, q = 100 * 50 / 100, 300 * 30 / 100
C['p5t29/g'] = [0 if p > q else 1 if q > p else 2]; C['p5t29/h'] = [1200 * (100 - 50 - 20) / 2 / 100]
C['p5t29/i'] = [n for n in range(1, 500) if 40 * n - 25 * n == 600]
ang = lambda x, n: 360 * x / n
C['p6t22/a'] = [ang(1, 4), ang(1, 8)]; C['p6t22/b'] = [24 * 180 / 360]; C['p6t22/c'] = [360 - 180 - 90 - 45]
C['p6t22/d'] = [16 * 90 / 360, 16 * 45 / 360]; C['p6t22/e'] = [ang(16, 32), ang(8, 32), ang(4, 32)]
C['p6t22/f'] = [1 if 180 + 90 + 90 + 45 > 360 else -1]; C['p6t22/g'] = [6 * 360 / 45, 6 * 90 / 45]
C['p6t22/h'] = [120 * ((360 - 180) / 3) / 360]; C['p6t22/i'] = [ang(20 - 5, 40), ang(10 + 5, 40)]
def word(k, n): return 0 if k == 0 else 4 if k == n else 2 if 2 * k == n else 3 if 2 * k > n else 1
C['p6t23/a'] = [word(sum(x > 3 for x in range(1, 11)), 10)]; C['p6t23/b'] = [word('MALAYSIA'.count('A'), 8)]; C['p6t23/c'] = [word(0, 6)]
C['p6t23/d'] = [1]; C['p6t23/e'] = [word(3, 20)]
n = dict(P=sum(x % 2 == 0 for x in range(1, 7)), Q=sum(x < 6 for x in range(1, 7)), R=1)
C['p6t23/f'] = [['R, P, Q', 'P, R, Q', 'Q, P, R'].index(', '.join(sorted(n, key=n.get)))]
C['p6t23/g'] = [word(sum(a + b == 1 for a, b in product([0, 1], repeat=2)), 4)]
C['p6t23/h'] = [next(x for x in range(50) if 4 + x > 8)]
two = [a + b for a, b in product(range(1, 7), repeat=2)]; C['p6t23/i'] = [two.count(7), two.count(12)]
bad = 0
for k in stored:
    good = [float(x) for x in C.get(k, [])] == [float(x) for x in stored[k]]
    bad += not good
    print(f"{k}: computed {[float(x) for x in C.get(k, [])]} stored {stored[k]} {'OK' if good else 'MISMATCH'}")
assert set(C) == set(stored)
print('ALL MATCH' if not bad else 'PROBLEMS')
