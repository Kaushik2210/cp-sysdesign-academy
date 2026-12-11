import sys

MOD = 998244353          # 119 * 2**23 + 1, so lengths up to 2**23 work
ROOT = 3                 # a primitive root of MOD


def ntt(a, invert):
    n = len(a)
    j = 0
    for i in range(1, n):                   # bit-reversal permutation
        bit = n >> 1
        while j & bit:
            j ^= bit
            bit >>= 1
        j |= bit
        if i < j:
            a[i], a[j] = a[j], a[i]
    length = 2
    while length <= n:
        step = pow(ROOT, (MOD - 1) // length, MOD)
        if invert:
            step = pow(step, MOD - 2, MOD)
        half = length // 2
        for start in range(0, n, length):
            w = 1
            for k in range(start, start + half):
                u, v = a[k], a[k + half] * w % MOD
                a[k] = (u + v) % MOD
                a[k + half] = (u - v) % MOD
                w = w * step % MOD
        length *= 2
    if invert:
        inverse = pow(n, MOD - 2, MOD)
        for i in range(n):
            a[i] = a[i] * inverse % MOD


def convolve(a, b):
    need = len(a) + len(b) - 1
    size = 1
    while size < need:
        size *= 2
    fa = [x % MOD for x in a] + [0] * (size - len(a))
    fb = [x % MOD for x in b] + [0] * (size - len(b))
    ntt(fa, False)
    ntt(fb, False)
    product = [x * y % MOD for x, y in zip(fa, fb)]
    ntt(product, True)
    return product[:need]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*convolve(data[2:2 + n], data[2 + n:2 + n + m]))


main()
