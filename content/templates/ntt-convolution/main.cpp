#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;  // 119 * 2^23 + 1, so lengths up to 2^23 work
const long long ROOT = 3;         // a primitive root of MOD

long long power(long long base, long long exponent) {
    long long result = 1;
    for (base %= MOD; exponent > 0; exponent >>= 1) {
        if (exponent & 1) result = result * base % MOD;
        base = base * base % MOD;
    }
    return result;
}

void ntt(vector<long long>& a, bool invert) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int length = 2; length <= n; length *= 2) {
        long long step = power(ROOT, (MOD - 1) / length);
        if (invert) step = power(step, MOD - 2);
        for (int start = 0; start < n; start += length) {
            long long w = 1;
            for (int k = start; k < start + length / 2; k++) {
                long long u = a[k], v = a[k + length / 2] * w % MOD;
                a[k] = (u + v) % MOD;
                a[k + length / 2] = (u - v + MOD) % MOD;
                w = w * step % MOD;
            }
        }
    }
    if (invert) {
        long long inverse = power(n, MOD - 2);
        for (auto& x : a) x = x * inverse % MOD;
    }
}

vector<long long> convolve(vector<long long> a, vector<long long> b) {
    int need = a.size() + b.size() - 1;
    int size = 1;
    while (size < need) size *= 2;
    a.resize(size);
    b.resize(size);
    ntt(a, false);
    ntt(b, false);
    for (int i = 0; i < size; i++) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    a.resize(need);
    return a;
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<long long> a(n), b(m);
    for (auto& x : a) { scanf("%lld", &x); x = ((x % MOD) + MOD) % MOD; }
    for (auto& x : b) { scanf("%lld", &x); x = ((x % MOD) + MOD) % MOD; }
    vector<long long> c = convolve(a, b);
    for (size_t i = 0; i < c.size(); i++) printf("%s%lld", i ? " " : "", c[i]);
    printf("\n");
    return 0;
}
