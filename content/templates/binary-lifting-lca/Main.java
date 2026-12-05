import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.StringTokenizer;

class Main {
    static final BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer tokens = new StringTokenizer("");

    static int nextInt() throws Exception {
        while (!tokens.hasMoreTokens()) tokens = new StringTokenizer(input.readLine());
        return Integer.parseInt(tokens.nextToken());
    }

    static int lca(int u, int v, int[][] up, int[] depth) {
        if (depth[u] < depth[v]) {
            int swap = u;
            u = v;
            v = swap;
        }
        int diff = depth[u] - depth[v];
        for (int k = 0; k < up.length; k++) {
            if (((diff >> k) & 1) != 0) u = up[k][u];
        }
        if (u == v) return u;
        for (int k = up.length - 1; k >= 0; k--) {
            if (up[k][u] != up[k][v]) {
                u = up[k][u];
                v = up[k][v];
            }
        }
        return up[0][u];
    }

    public static void main(String[] args) throws Exception {
        int n = nextInt(), q = nextInt();
        int levels = Integer.SIZE - Integer.numberOfLeadingZeros(n);
        int[][] up = new int[levels][n + 1];
        List<List<Integer>> children = new ArrayList<>(n + 1);
        for (int v = 0; v <= n; v++) children.add(new ArrayList<>());
        up[0][1] = 1;
        for (int v = 2; v <= n; v++) {
            up[0][v] = nextInt();
            children.get(up[0][v]).add(v);
        }
        int[] depth = new int[n + 1], stack = new int[n];
        int size = 0;
        stack[size++] = 1;
        while (size > 0) {
            int u = stack[--size];
            for (int v : children.get(u)) {
                depth[v] = depth[u] + 1;
                stack[size++] = v;
            }
        }
        for (int k = 1; k < levels; k++) {
            for (int v = 1; v <= n; v++) {
                up[k][v] = up[k - 1][up[k - 1][v]];
            }
        }

        StringBuilder answer = new StringBuilder();
        for (int i = 0; i < q; i++) {
            answer.append(lca(nextInt(), nextInt(), up, depth)).append('\n');
        }
        System.out.print(answer);
    }
}
