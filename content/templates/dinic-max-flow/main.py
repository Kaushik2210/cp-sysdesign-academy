import sys
from collections import deque


class Dinic:
    """Maximum flow: BFS builds levels, then augmenting paths only step one level forward."""

    def __init__(self, n):
        self.graph = [[] for _ in range(n)]     # each edge is [to, capacity, index of reverse edge]

    def add_edge(self, u, v, capacity):
        self.graph[u].append([v, capacity, len(self.graph[v])])
        self.graph[v].append([u, 0, len(self.graph[u]) - 1])

    def levels(self, s):
        level = [-1] * len(self.graph)
        level[s] = 0
        queue = deque([s])
        while queue:
            u = queue.popleft()
            for v, capacity, _ in self.graph[u]:
                if capacity > 0 and level[v] < 0:
                    level[v] = level[u] + 1
                    queue.append(v)
        return level

    def augment(self, s, t, level, pointer):
        # iterative depth-first search, so long paths cannot overflow the call stack
        path = []
        u = s
        while u != t:
            edges = self.graph[u]
            while pointer[u] < len(edges):
                v, capacity, _ = edges[pointer[u]]
                if capacity > 0 and level[v] == level[u] + 1:
                    break
                pointer[u] += 1
            if pointer[u] < len(edges):
                path.append(edges[pointer[u]])
                u = edges[pointer[u]][0]
            elif path:
                level[u] = -1                   # dead end: never come here again in this phase
                edge = path.pop()
                u = self.graph[edge[0]][edge[2]][0]
                pointer[u] += 1
            else:
                return 0
        pushed = min(edge[1] for edge in path)
        for edge in path:
            edge[1] -= pushed
            self.graph[edge[0]][edge[2]][1] += pushed
        return pushed

    def max_flow(self, s, t):
        total = 0
        while True:
            level = self.levels(s)
            if level[t] < 0:
                return total
            pointer = [0] * len(self.graph)
            while True:
                pushed = self.augment(s, t, level, pointer)
                if not pushed:
                    break
                total += pushed


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flow = Dinic(n)
    for i in range(m):
        u, v, c = data[2 + 3 * i:5 + 3 * i]
        flow.add_edge(u - 1, v - 1, c)
    print(flow.max_flow(0, n - 1))


main()
