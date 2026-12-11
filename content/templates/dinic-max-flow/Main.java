import java.io.*;
import java.util.*;

public class Main {
    static final class Edge {
        final int to;
        long capacity;
        Edge reverse;

        Edge(int to, long capacity) {
            this.to = to;
            this.capacity = capacity;
        }
    }

    static List<Edge>[] graph;
    static int[] level, pointer;

    static void addEdge(int u, int v, long capacity) {
        Edge forward = new Edge(v, capacity);
        Edge backward = new Edge(u, 0);
        forward.reverse = backward;
        backward.reverse = forward;
        graph[u].add(forward);
        graph[v].add(backward);
    }

    static boolean buildLevels(int s, int t) {
        Arrays.fill(level, -1);
        level[s] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(s);
        while (!queue.isEmpty()) {
            int u = queue.poll();
            for (Edge e : graph[u]) {
                if (e.capacity > 0 && level[e.to] < 0) {
                    level[e.to] = level[u] + 1;
                    queue.add(e.to);
                }
            }
        }
        return level[t] >= 0;
    }

    static long augment(int u, int t, long limit) {
        if (u == t) return limit;
        for (; pointer[u] < graph[u].size(); pointer[u]++) {
            Edge e = graph[u].get(pointer[u]);
            if (e.capacity > 0 && level[e.to] == level[u] + 1) {
                long pushed = augment(e.to, t, Math.min(limit, e.capacity));
                if (pushed > 0) {
                    e.capacity -= pushed;
                    e.reverse.capacity += pushed;
                    return pushed;
                }
            }
        }
        return 0;
    }

    @SuppressWarnings("unchecked")
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        graph = new List[n];
        for (int i = 0; i < n; i++) graph[i] = new ArrayList<>();
        while (m-- > 0) {
            in.nextToken();
            int u = (int) in.nval;
            in.nextToken();
            int v = (int) in.nval;
            in.nextToken();
            long c = (long) in.nval;
            addEdge(u - 1, v - 1, c);
        }
        level = new int[n];
        pointer = new int[n];
        long total = 0;
        while (buildLevels(0, n - 1)) {
            Arrays.fill(pointer, 0);
            long pushed;
            while ((pushed = augment(0, n - 1, Long.MAX_VALUE)) > 0) total += pushed;
        }
        System.out.println(total);
    }
}
