/**
 * FR16 without the graphics: the same 4-2-6 breathing rhythm that the WebGL session
 * uses in the prototype, printed to the console so the logic can be tested in Java.
 */
public class CalmSession {

    private static final String[] PHASES = {"Breathe in", "Hold", "Breathe out"};
    private static final int[] SECONDS = {4, 2, 6};

    /**
     * @param minutes        length chosen on the entry screen (3, 5 or 10)
     * @param verbose        print every second, as the app does
     * @param millisPerTick  time to wait per second; 0 runs instantly for tests
     */
    public static void run(int minutes, boolean verbose, int millisPerTick)
            throws InterruptedException {
        int cycleLength = 4 + 2 + 6;
        int cycles = Math.max(1, (minutes * 60) / cycleLength);

        for (int c = 1; c <= cycles; c++) {
            for (int p = 0; p < PHASES.length; p++) {
                for (int s = SECONDS[p]; s > 0; s--) {
                    if (verbose) {
                        System.out.println("    " + PHASES[p] + " ... " + s);
                    }
                    if (millisPerTick > 0) Thread.sleep(millisPerTick);
                }
            }
            if (!verbose) {
                System.out.println("    cycle " + c + "/" + cycles + "  in 4 - hold 2 - out 6");
            }
        }
        System.out.println("    Session complete: " + minutes + " minute(s), "
                + cycles + " cycles.");
    }
}
