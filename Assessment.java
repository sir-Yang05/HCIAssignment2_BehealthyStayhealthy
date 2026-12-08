import java.util.LinkedHashSet;
import java.util.Set;

/**
 * The answers collected by the 12-item health check.
 * Field names and values mirror the instrument used in the HTML prototype.
 */
public class Assessment {

    public enum Diet {
        BALANCED("Balanced"),
        CARB("Mostly rice or noodles"),
        FRIED("Mostly fried or packaged"),
        SKIP("Skipped meals"),
        UNSURE("Not sure");

        public final String label;

        Diet(String label) {
            this.label = label;
        }
    }

    public Diet diet = Diet.BALANCED;
    public int waterGlasses = 5;
    public int stress = 6;          // 0..10
    public int sleepHours = 6;
    public int bpSystolic = 128;
    public int bpDiastolic = 82;
    public double weightKg = 64.0;

    /** chest, breath, faint, cough, tired */
    public final Set<String> symptoms = new LinkedHashSet<String>();

    /** FR06: three answers stop the scoring and route to emergency care. */
    public boolean hasRedFlag() {
        return symptoms.contains("chest")
                || symptoms.contains("breath")
                || symptoms.contains("faint");
    }

    public String symptomList() {
        return symptoms.isEmpty() ? "none" : String.join(", ", symptoms);
    }
}
