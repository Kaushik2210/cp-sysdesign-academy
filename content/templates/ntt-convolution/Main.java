import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L, ROOT = 3L;

    static long power(long base, long exponent) {
        long result = 1;
        for (base %= MOD; exponent > 0; exponent >>= 1) {
            if ((exponent & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
        }
        return result;
    }

    static void ntt(long[] a, boolean invert) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) { long t = a[i]; a[i] = a[j]; a[j] = t; }
        }
        for (int length = 2; length <= n; length *= 2) {
            long step = power(ROOT, (MOD - 1) / length);
            if (invert) step = power(step, MOD - 2);
            for (int start = 0; start < n; start += length) {
                long w = 1;
                for (int k = start; k < start + length / 2; k++) {
                    long u = a[k], v = a[k + length / 2] * w % MOD;
                    a[k] = (u + v) % MOD;
                    a[k + length / 2] = (u - v + MOD) % MOD;
                    w = w * step % MOD;
                }
            }
        }
        if (invert) {
            long inverse = power(n, MOD - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * inverse % MOD;
        }
    }

    static long next(StreamTokenizer in) throws IOException {
        in.nextToken();
        return (long) in.nval;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedInputStream(System.in));
        int n = (int) next(in);
        int m = (int) next(in);
        int need = n + m - 1;
        int size = 1;
        while (size < need) size *= 2;
        long[] a = new long[size], b = new long[size];
        for (int i = 0; i < n; i++) a[i] = Math.floorMod(next(in), MOD);
        for (int i = 0; i < m; i++) b[i] = Math.floorMod(next(in), MOD);
        ntt(a, false);
        ntt(b, false);
        for (int i = 0; i < size; i++) a[i] = a[i] * b[i] % MOD;
        ntt(a, true);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < need; i++) {
            if (i > 0) sb.append(' ');
            sb.append(a[i]);
        }
        System.out.println(sb);
    }
}
