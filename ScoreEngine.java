import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/**
 * Deterministic scoring. The rule layer is deliberately separate from any language
 * model, so the same answers always produce the same score (FR04 in Assignment 1).
 */
public class ScoreEngine {

    public static class Finding {
        public final int weight;
        public final String title;
        public final String detail;

        Finding(int weight, String title, String detail) {
            this.weight = weight;
            this.title = title;
            this.detail = detail;
        }
    }

    public static int score(Assessment a) {
        int dietPenalty;
        switch (a.diet) {
            case CARB:   dietPenalty = 6;  break;
            case FRIED:  dietPenalty = 11; break;
            case SKIP:   dietPenalty = 9;  break;
            case UNSURE: dietPenalty = 2;  break;
            default:     dietPenalty = 0;  break;
        }
        int sleepPenalty = a.sleepHours < 7 ? (7 - a.sleepHours) * 4 : 0;
        int stressPenalty = a.stress * 2;
        int waterPenalty = Math.max(0, 8 - a.waterGlasses) * 2;
        int bpPenalty = a.bpSystolic >= 140 ? 8 : (a.bpSystolic >= 130 ? 4 : 0);

        int raw = 100 - dietPenalty - sleepPenalty - stressPenalty - waterPenalty - bpPenalty;
        return Math.max(28, Math.min(99, raw));
    }

    public static String badge(int score) {
        if (score >= 85) return "Excellent - keep it up";
        if (score >= 70) return "Good - keep going";
        if (score >= 55) return "Fair - one change helps";
        return "Needs attention - see a clinic";
    }

    /** Three findings, strongest first, each one restating the input that caused it. */
    public static List<Finding> findings(Assessment a) {
        List<Finding> all = new ArrayList<Finding>();

        all.add(new Finding(
                a.sleepHours < 7 ? (7 - a.sleepHours) * 4 : 0,
                "Sleep is short at " + a.sleepHours + " hours",
                a.sleepHours < 7
                        ? "Sleeping under 7 hours adds about " + ((7 - a.sleepHours) * 4)
                          + " points. A fixed wind-down time is the easiest change."
                        : "Seven hours or more is protecting the score."));

        all.add(new Finding(
                a.stress * 2,
                "Stress sits at " + a.stress + " of 10",
                a.stress >= 6
                        ? "Three short breathing breaks are easier to keep than one long session."
                        : "Stress is not raising the score much this week."));

        all.add(new Finding(
                Math.max(0, 8 - a.waterGlasses) * 2,
                "Water is " + a.waterGlasses + " glasses",
                a.waterGlasses < 8
                        ? "Two more glasses a day would remove about "
                          + (Math.max(0, 8 - a.waterGlasses) * 2) + " points."
                        : "Hydration is already on target."));

        all.add(new Finding(
                a.diet == Assessment.Diet.FRIED ? 11 : (a.diet == Assessment.Diet.SKIP ? 9 : 0),
                "Food pattern: " + a.diet.label,
                a.diet == Assessment.Diet.FRIED
                        ? "Fried or packaged food was most of the day. One swap is enough to start."
                        : "The pattern you reported is not the main driver this week."));

        all.add(new Finding(
                a.bpSystolic >= 140 ? 8 : (a.bpSystolic >= 130 ? 4 : 0),
                "Blood pressure " + a.bpSystolic + "/" + a.bpDiastolic,
                a.bpSystolic >= 130
                        ? "Above the ideal range. Recheck in two weeks at the same time of day."
                        : "Within the normal range."));

        Collections.sort(all, new Comparator<Finding>() {
            public int compare(Finding x, Finding y) {
                return Integer.compare(y.weight, x.weight);
            }
        });

        return all.subList(0, Math.min(3, all.size()));
    }
}
