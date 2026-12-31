# Sur la même longueur d’onde / In Tune

Open `index.html` on one shared screen for 2–12 people. Use arrows and Enter,
touch, or a mouse. Select a seat to give it an optional name. Each player
gives one clue per pass around the table, with 1–3 passes per game.

Everyone except the clue giver looks away. The clue giver reveals a secret
integer from 0 to 100, hides it, then gives a spoken example that belongs at
that position between the two labels. The group moves the slider and reveals
the answer. The current target is removed from the display during guessing.

Everyone shares the score. An exact guess earns 5 points. Absolute errors of
1–5, 6–10, 11–15 and 16–20 earn 4, 3, 2 and 1 point respectively.
Larger errors earn 0. The final screen lists every guess.

Each row in `scales.js` contains the French left and right labels followed by
their English translations. Settings, seat names and used scales are stored
locally in the browser. No server, dependencies or build step are needed.
