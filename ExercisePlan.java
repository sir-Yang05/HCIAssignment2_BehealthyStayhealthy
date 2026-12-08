/**
 * FR15: a weekly movement plan that changes with what actually happened last week,
 * rather than a fixed table. Intensity is only raised after adherence is proven.
 */
public class ExercisePlan {

    public static class Plan {
        public final int sessionsPerWeek;
        public final int minutesPerSession;
        public final String change;
        public final String reason;

        Plan(int sessions, int minutes, String change, String reason) {
            this.sessionsPerWeek = sessions;
            this.minutesPerSession = minutes;
            this.change = change;
            this.reason = reason;
        }

        public int weeklyMinutes() {
            return sessionsPerWeek * minutesPerSession;
        }
    }

    public static Plan weekly(int completedOf7, int bpSystolic, boolean painReported) {
        int minutes = 10;
        String change = "held at last week's level";

        if (completedOf7 >= 5) {
            minutes += 2;
            change = "+2 minutes, same pace";
        }
        if (bpSystolic >= 140) {
            minutes = 10;
            change = "held at 10 minutes - blood pressure is high";
        }
        if (painReported) {
            minutes = 8;
            change = "reduced to 8 minutes - pain reported";
        }

        String reason = completedOf7 + " of 7 sessions completed, blood pressure "
                + bpSystolic + ", pain " + (painReported ? "reported" : "not reported") + ".";
        return new Plan(3, minutes, change, reason);
    }
}
