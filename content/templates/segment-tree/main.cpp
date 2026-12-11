#include <bits/stdc++.h>
using namespace std;

// Iterative segment tree: set one value, query the minimum of a half-open range [lo, hi).
struct SegmentTree {
    int n;
    vector<long long> tree;
    explicit SegmentTree(const vector<long long>& values) : n(values.size()), tree(2 * values.size()) {
        copy(values.begin(), values.end(), tree.begin() + n);
        for (int i = n - 1; i > 0; i--) tree[i] = min(tree[2 * i], tree[2 * i + 1]);
    }

    void update(int index, long long value) {
        int i = index + n;
        tree[i] = value;
        for (i /= 2; i >= 1; i /= 2) tree[i] = min(tree[2 * i], tree[2 * i + 1]);
    }

    long long query(int lo, int hi) const {
        long long best = LLONG_MAX;
        for (lo += n, hi += n; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) best = min(best, tree[lo++]);
            if (hi & 1) best = min(best, tree[--hi]);
        }
        return best;
    }
};

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<long long> values(n);
    for (auto& v : values) scanf("%lld", &v);
    SegmentTree seg(values);
    while (q--) {
        int t, a;
        long long b;
        scanf("%d %d %lld", &t, &a, &b);
        if (t == 1) seg.update(a - 1, b);
        else printf("%lld\n", seg.query(a - 1, (int)b));
    }
    return 0;
}
