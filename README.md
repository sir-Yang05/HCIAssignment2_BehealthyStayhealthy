STAY-HEALTHY — JAVA CORE LOGIC (VS CODE)
=======================================

WHAT THIS IS
------------
The rule layer of the Stay-Healthy prototype, written in plain Java with no
dependencies. It is the same logic the HTML prototype runs in JavaScript:

  Assessment.java    the 12-item answers (diet, water, stress, sleep, BP, symptoms)
  ScoreEngine.java   deterministic score, badge and the three findings        FR04
  RecipeEngine.java  three recipes from a pantry list, budget and constraints FR14
  ExercisePlan.java  weekly plan that adapts to adherence and blood pressure  FR15
  CalmSession.java   4-2-6 breathing rhythm, console version                  FR16
  Main.java          demo mode + interactive menu                             FR06

The user interface is NOT here. The interface is the HTML prototype
(../prototype/StayHealthy_Alpha_Prototype.html). This folder exists so the rules
can be read, run and unit-tested in VS Code, and so the report's claim that the
score is deterministic can be demonstrated.

OPEN IT IN VS CODE
------------------
1. Install the extension "Extension Pack for Java" (Microsoft).
2. File > Open Folder... and choose this folder:  Assignment 2\java
3. VS Code reads .vscode/settings.json, so src/ is the source root and out/ the
   output folder.
4. Run > Run Without Debugging (Ctrl+F5) and pick one of the two configurations,
   or press F5 on a breakpoint in Main.java.

RUN FROM A TERMINAL
-------------------
  run.bat            scripted walkthrough
  run.bat demo       same thing
  run.bat            with no argument launches the interactive menu

Or by hand:

  javac -encoding UTF-8 -d out src\*.java
  java -cp out Main demo

WHAT THE DEMO PRINTS
--------------------
A score of 78/100 for the reference answers (balanced diet, 5 glasses of water,
stress 6/10, 6 hours of sleep, BP 128/82), three findings, three recipes within
RM 10, a 3 x 12 minute plan, one minute of the breathing session, and the
red-flag branch that skips scoring and says to call 999.

NOTE ON FINDING ORDER
---------------------
The three findings are ranked by how many points each one contributes, so water
can appear where the HTML report shows a curated three (sleep, stress, BP). The
score itself uses every factor; only the display order differs.

REQUIREMENTS
------------
JDK 11 or newer. Tested with JDK 21 (javac 21.0.9) on Windows.
