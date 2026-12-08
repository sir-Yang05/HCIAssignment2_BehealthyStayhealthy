import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

/**
 * Stay-Healthy - core logic demo for ITS63504 HCI Assignment 2 (Group 24).
 *
 * This is the rule layer of the prototype written in Java: the 12-item check, the
 * score, the red-flag branch, the recipe generator (FR14), the adaptive exercise plan
 * (FR15) and the 4-2-6 calm session (FR16). The user interface is the HTML prototype;
 * this file exists so the same rules can be read, run and tested in VS Code.
 *
 * Run:  java -cp out Main demo          (scripted walkthrough)
 *       java -cp out Main               (interactive menu)
 */
public class Main {

    public static void main(String[] args) throws Exception {
        if (args.length > 0 && args[0].equalsIgnoreCase("demo")) {
            demo();
        } else {
            interactive();
        }
    }

    // ------------------------------------------------------------------ demo
    private static void demo() throws Exception {
        Assessment a = new Assessment();
        a.diet = Assessment.Diet.BALANCED;
        a.waterGlasses = 5;
        a.stress = 6;
        a.sleepHours = 6;
        a.bpSystolic = 128;
        a.bpDiastolic = 82;

        title("Stay-Healthy - core logic demo");
        System.out.println("  Answers: balanced diet, 5 glasses of water, stress 6/10,");
        System.out.println("           6 hours of sleep, BP 128/82, weight 64 kg.");
        System.out.println();

        report(a);

        section("FR14  Recipes from the pantry");
        List<String> pantry = Arrays.asList("eggs", "spinach", "tomatoes", "rice", "sardines", "oil");
        List<RecipeEngine.Recipe> recipes =
                RecipeEngine.generate(pantry, 10.00, true, 3);
        for (RecipeEngine.Recipe r : recipes) {
            System.out.printf("  %-28s %3d kcal  RM %.2f  %2d min%n",
                    r.name, r.kcal, r.cost, r.minutes);
            System.out.println("      why: " + r.why);
        }
        System.out.printf("  Total cost: RM %.2f of RM 10.00%n", RecipeEngine.total(recipes));
        System.out.println();

        section("FR15  Adaptive movement plan");
        ExercisePlan.Plan plan = ExercisePlan.weekly(5, 128, false);
        System.out.println("  " + plan.sessionsPerWeek + " x " + plan.minutesPerSession
                + " min  (" + plan.change + ")");
        System.out.println("  why: " + plan.reason);
        System.out.println("  weekly total: " + plan.weeklyMinutes() + " minutes");
        System.out.println();

        section("FR16  Audio-visual calm session (logic only)");
        CalmSession.run(1, false, 0);
        System.out.println();

        section("FR06  Red flag: the same person ticks chest pain");
        Assessment urgent = new Assessment();
        urgent.symptoms.add("chest");
        if (urgent.hasRedFlag()) {
            System.out.println("  Scoring skipped. Call 999.");
            System.out.println("  Nearest emergency department: Hospital Subang Jaya, 6.4 km.");
        }
        System.out.println();

        title("End of demo - records are not uploaded anywhere");
    }

    // ----------------------------------------------------------- interactive
    private static void interactive() {
        Scanner in = new Scanner(System.in);
        Assessment a = new Assessment();

        title("Stay-Healthy");
        System.out.println("  1  Take the health check");
        System.out.println("  0  Exit");
        System.out.print("  > ");
        String choice = in.nextLine().trim();
        if (!choice.equals("1")) {
            System.out.println("  Bye.");
            return;
        }

        ask(in, a);

        boolean running = true;
        while (running) {
            System.out.println();
            System.out.println("  1  Report      2  Recipes      3  Exercise plan");
            System.out.println("  4  Calm session  5  Retake check  0  Exit");
            System.out.print("  > ");
            String c = in.nextLine().trim();

            try {
                if (c.equals("1")) {
                    report(a);
                } else if (c.equals("2")) {
                    recipesDemo();
                } else if (c.equals("3")) {
                    exerciseDemo(a);
                } else if (c.equals("4")) {
                    System.out.print("  Minutes (3/5/10): ");
                    int m = parseInt(in.nextLine(), 3);
                    CalmSession.run(m, true, 1000);
                } else if (c.equals("5")) {
                    ask(in, a);
                } else if (c.equals("0")) {
                    running = false;
                } else {
                    System.out.println("  Unknown choice.");
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                running = false;
            }
        }
        in.close();
    }

    private static void ask(Scanner in, Assessment a) {
        section("Health check");
        System.out.println("  1 Balanced  2 Rice/noodles  3 Fried  4 Skipped  5 Not sure");
        System.out.print("  Food yesterday [1-5]: ");
        int d = parseInt(in.nextLine(), 1);
        a.diet = Assessment.Diet.values()[Math.max(0, Math.min(4, d - 1))];

        System.out.print("  Glasses of water [0-12]: ");
        a.waterGlasses = parseInt(in.nextLine(), 5);

        System.out.print("  Stress this week [0-10]: ");
        a.stress = Math.max(0, Math.min(10, parseInt(in.nextLine(), 6)));

        System.out.print("  Hours of sleep [3-12]: ");
        a.sleepHours = parseInt(in.nextLine(), 6);

        System.out.print("  Blood pressure systolic [70-200]: ");
        a.bpSystolic = parseInt(in.nextLine(), 128);
        System.out.print("  Blood pressure diastolic [40-130]: ");
        a.bpDiastolic = parseInt(in.nextLine(), 82);

        System.out.print("  Symptoms (chest, breath, faint, cough, tired) or none: ");
        String raw = in.nextLine().trim().toLowerCase();
        a.symptoms.clear();
        if (!raw.isEmpty() && !raw.equals("none")) {
            Set<String> known = new LinkedHashSet<String>(
                    Arrays.asList("chest", "breath", "faint", "cough", "tired"));
            for (String s : raw.split("[,\\s]+")) {
                if (known.contains(s)) a.symptoms.add(s);
            }
        }
    }

    // -------------------------------------------------------------- printers
    private static void report(Assessment a) {
        section("Result");
        if (a.hasRedFlag()) {
            System.out.println("  RED FLAG: " + a.symptomList());
            System.out.println("  Do not score. Call 999 and go to the nearest emergency department.");
            return;
        }
        int score = ScoreEngine.score(a);
        System.out.println("  Score: " + score + "/100   " + ScoreEngine.badge(score));
        List<ScoreEngine.Finding> findings = ScoreEngine.findings(a);
        for (int i = 0; i < findings.size(); i++) {
            ScoreEngine.Finding f = findings.get(i);
            System.out.println("  " + (i + 1) + ". " + f.title);
            System.out.println("     " + f.detail);
        }
        System.out.println("  This is not a diagnosis.");
    }

    private static void recipesDemo() {
        section("Recipes");
        List<String> pantry = Arrays.asList("eggs", "spinach", "tomatoes", "rice", "sardines", "oil");
        List<RecipeEngine.Recipe> recipes = RecipeEngine.generate(pantry, 10.00, true, 3);
        for (RecipeEngine.Recipe r : recipes) {
            System.out.printf("  %-28s RM %.2f  %d min%n", r.name, r.cost, r.minutes);
            System.out.println("      why: " + r.why);
        }
        System.out.printf("  Total: RM %.2f%n", RecipeEngine.total(recipes));
    }

    private static void exerciseDemo(Assessment a) {
        section("Exercise plan");
        ExercisePlan.Plan plan = ExercisePlan.weekly(5, a.bpSystolic, false);
        System.out.println("  " + plan.sessionsPerWeek + " x " + plan.minutesPerSession
                + " min  (" + plan.change + ")");
        System.out.println("  why: " + plan.reason);
    }

    private static void title(String text) {
        String line = repeat('=', 62);
        System.out.println(line);
        System.out.println("  " + text);
        System.out.println(line);
    }

    private static void section(String text) {
        System.out.println("-- " + text + " " + repeat('-', Math.max(0, 58 - text.length())));
    }

    private static String repeat(char c, int n) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(c);
        return sb.toString();
    }

    private static int parseInt(String s, int fallback) {
        try {
            return Integer.parseInt(s.trim());
        } catch (Exception e) {
            return fallback;
        }
    }
}
