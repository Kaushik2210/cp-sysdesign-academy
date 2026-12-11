import sys


class SegmentTree:
    """Iterative segment tree: set one value, query the minimum of a half-open range [lo, hi)."""

    def __init__(self, values):
        self.n = len(values)
        self.tree = [0] * self.n + list(values)
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = min(self.tree[2 * i], self.tree[2 * i + 1])

    def update(self, index, value):
        i = index + self.n
        self.tree[i] = value
        i //= 2
        while i >= 1:
            self.tree[i] = min(self.tree[2 * i], self.tree[2 * i + 1])
            i //= 2

    def query(self, lo, hi):
        best = float("inf")                 # identity of min: change it together with the operation
        lo += self.n
        hi += self.n
        while lo < hi:
            if lo & 1:
                best = min(best, self.tree[lo])
                lo += 1
            if hi & 1:
                hi -= 1
                best = min(best, self.tree[hi])
            lo //= 2
            hi //= 2
        return best


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    seg = SegmentTree([int(x) for x in data[2:2 + n]])
    out = []
    pos = 2 + n
    for _ in range(q):
        t, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        if t == 1:
            seg.update(a - 1, b)
        else:
            out.append(str(seg.query(a - 1, b)))
    print("\n".join(out))


main()
