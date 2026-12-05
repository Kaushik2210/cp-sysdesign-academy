import sys

def main():
    tokens = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(tokens), next(tokens)
    parent = [0, 1] + [next(tokens) for _ in range(2, n + 1)]
    children = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        children[parent[v]].append(v)

    depth = [0] * (n + 1)
    stack = [1]
    while stack:
        u = stack.pop()
        for v in children[u]:
            depth[v] = depth[u] + 1
            stack.append(v)

    up = [parent]
    for _ in range(1, n.bit_length()):
        prev = up[-1]
        up.append([prev[prev[v]] for v in range(n + 1)])

    def lca(u, v):
        if depth[u] < depth[v]:
            u, v = v, u
        diff = depth[u] - depth[v]
        for bit, row in enumerate(up):
            if diff >> bit & 1:
                u = row[u]
        if u == v:
            return u
        for row in reversed(up):
            if row[u] != row[v]:
                u, v = row[u], row[v]
        return parent[u]

    answers = [str(lca(next(tokens), next(tokens))) for _ in range(q)]
    sys.stdout.write("\n".join(answers) + ("\n" if answers else ""))

if __name__ == "__main__":
    main()
