#include <bits/stdc++.h>
using namespace std;

// Dinic's maximum flow: BFS builds levels, then augmenting paths only step one level forward.
struct Dinic {
    struct Edge {
        int to;
        long long capacity;
        int reverse;
    };
    vector<vector<Edge>> graph;
    vector<int> level, pointer;
    explicit Dinic(int n) : graph(n), level(n), pointer(n) {}

    void addEdge(int u, int v, long long capacity) {
        graph[u].push_back({v, capacity, (int)graph[v].size()});
        graph[v].push_back({u, 0, (int)graph[u].size() - 1});
    }

    bool buildLevels(int s, int t) {
        fill(level.begin(), level.end(), -1);
        level[s] = 0;
        queue<int> q;
        q.push(s);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (const Edge& e : graph[u]) {
                if (e.capacity > 0 && level[e.to] < 0) {
                    level[e.to] = level[u] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[t] >= 0;
    }

    long long augment(int u, int t, long long limit) {
        if (u == t) return limit;
        for (int& i = pointer[u]; i < (int)graph[u].size(); i++) {
            Edge& e = graph[u][i];
            if (e.capacity > 0 && level[e.to] == level[u] + 1) {
                long long pushed = augment(e.to, t, min(limit, e.capacity));
                if (pushed > 0) {
                    e.capacity -= pushed;
                    graph[e.to][e.reverse].capacity += pushed;
                    return pushed;
                }
            }
        }
        return 0;
    }

    long long maxFlow(int s, int t) {
        long long total = 0;
        while (buildLevels(s, t)) {
            fill(pointer.begin(), pointer.end(), 0);
            while (long long pushed = augment(s, t, LLONG_MAX)) total += pushed;
        }
        return total;
    }
};

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    Dinic flow(n);
    while (m--) {
        int u, v;
        long long c;
        scanf("%d %d %lld", &u, &v, &c);
        flow.addEdge(u - 1, v - 1, c);
    }
    printf("%lld\n", flow.maxFlow(0, n - 1));
    return 0;
}
