#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n, q;
    if (!(std::cin >> n >> q)) return 0;
    int levels = 1;
    while ((1LL << levels) <= n) ++levels;
    std::vector<std::vector<int>> up(levels, std::vector<int>(n + 1));
    std::vector<std::vector<int>> children(n + 1);
    up[0][1] = 1;
    for (int v = 2; v <= n; ++v) {
        std::cin >> up[0][v];
        children[up[0][v]].push_back(v);
    }

    std::vector<int> depth(n + 1), stack{1};
    while (!stack.empty()) {
        int u = stack.back();
        stack.pop_back();
        for (int v : children[u]) {
            depth[v] = depth[u] + 1;
            stack.push_back(v);
        }
    }
    for (int k = 1; k < levels; ++k) {
        for (int v = 1; v <= n; ++v) {
            up[k][v] = up[k - 1][up[k - 1][v]];
        }
    }

    const auto lca = [&](int u, int v) {
        if (depth[u] < depth[v]) std::swap(u, v);
        int diff = depth[u] - depth[v];
        for (int k = 0; k < levels; ++k) {
            if ((diff >> k) & 1) u = up[k][u];
        }
        if (u == v) return u;
        for (int k = levels - 1; k >= 0; --k) {
            if (up[k][u] != up[k][v]) {
                u = up[k][u];
                v = up[k][v];
            }
        }
        return up[0][u];
    };
    while (q--) {
        int u, v;
        std::cin >> u >> v;
        std::cout << lca(u, v) << '\n';
    }
}
