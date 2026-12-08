import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Comparator;
import java.util.List;

/**
 * FR14: turns a photographed (or typed) ingredient list into three recipes that fit a
 * budget, a low-sodium constraint and what is already in the kitchen.
 */
public class RecipeEngine {

    public static class Recipe {
        public final String name;
        public final int kcal;
        public final double cost;
        public final int minutes;
        public final List<String> needs;
        public final String why;
        public final boolean lowSodium;

        Recipe(String name, int kcal, double cost, int minutes,
               List<String> needs, String why, boolean lowSodium) {
            this.name = name;
            this.kcal = kcal;
            this.cost = cost;
            this.minutes = minutes;
            this.needs = needs;
            this.why = why;
            this.lowSodium = lowSodium;
        }

        public boolean canCook(Collection<String> pantry) {
            return pantry.containsAll(needs);
        }
    }

    private static final List<Recipe> ALL = Arrays.asList(
            new Recipe("Egg and spinach rice bowl", 410, 3.10, 12,
                    Arrays.asList("eggs", "spinach", "rice"),
                    "No added salt, and the spinach adds potassium.", true),
            new Recipe("Sardine tomato stew", 380, 4.20, 15,
                    Arrays.asList("sardines", "tomatoes"),
                    "Sardines are the cheapest protein in the list.", false),
            new Recipe("Tomato egg drop soup", 240, 2.40, 8,
                    Arrays.asList("tomatoes", "eggs"),
                    "The shortest one, for a late shift.", true),
            new Recipe("Spinach omelette", 290, 1.90, 7,
                    Arrays.asList("eggs", "spinach"),
                    "Two ingredients you already have.", true)
    );

    public static List<Recipe> generate(Collection<String> pantry, double budget,
                                        boolean lowSodium, int limit) {
        List<Recipe> pool = new ArrayList<Recipe>(ALL);
        pool.sort(new Comparator<Recipe>() {
            public int compare(Recipe x, Recipe y) {
                return Double.compare(x.cost, y.cost);
            }
        });

        List<Recipe> out = new ArrayList<Recipe>();
        double left = budget;
        for (Recipe r : pool) {
            if (out.size() >= limit) break;
            if (!r.canCook(pantry)) continue;
            if (lowSodium && !r.lowSodium) continue;
            if (r.cost > left) continue;
            out.add(r);
            left -= r.cost;
        }
        return out;
    }

    public static double total(List<Recipe> recipes) {
        double sum = 0;
        for (Recipe r : recipes) sum += r.cost;
        return sum;
    }
}
