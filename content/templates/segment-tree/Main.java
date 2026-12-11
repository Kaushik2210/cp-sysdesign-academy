import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long[] tree;

    static void update(int index, long value) {
        int i = index + n;
        tree[i] = value;
        for (i /= 2; i >= 1; i /= 2) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
    }

    // minimum of the half-open range [lo, hi)
    static long query(int lo, int hi) {
        long best = Long.MAX_VALUE;
        for (lo += n, hi += n; lo < hi; lo /= 2, hi /= 2) {
            if ((lo & 1) == 1) best = Math.min(best, tree[lo++]);
            if ((hi & 1) == 1) best = Math.min(best, tree[--hi]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));
        in.nextToken();
        n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        tree = new long[2 * n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            tree[n + i] = (long) in.nval;
        }
        for (int i = n - 1; i > 0; i--) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
        StringBuilder sb = new StringBuilder();
        while (q-- > 0) {
            in.nextToken();
            int t = (int) in.nval;
            in.nextToken();
            int a = (int) in.nval;
            in.nextToken();
            long b = (long) in.nval;
            if (t == 1) update(a - 1, b);
            else sb.append(query(a - 1, (int) b)).append('\n');
        }
        System.out.print(sb);
    }
}
