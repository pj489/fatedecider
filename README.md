# Story Decider
first or second javascript

-Based on two sliders, calculates/rolls whether a custom (user-input) action was a success or failure. 

-Generates a varying string for this action in a box similar to a console. 

-Includes critical chances that are independent of slider values.

-The strings are made with predefined arrays that have adjectives and nouns in them. They are randomized based on the results. The strings aren't saved.

-With the files, this can run offline.



# Math -



Successes/Failures -


Likeliness - x/5

Randomness - x/5


Each point on the slider is multiplied by 5. This results in each attribute getting a score out of 25.

Likeliness - x/25

Randomness - x/25

They're both combined to be one chance.

Likeliness/Randomness - x+x/50

They're both multiplied by 2 to make a score out of 100. If they add up to 100, they're changed to 95 to sustain a chance for failure in extreme cases.

Likeliness/Randomness - x+x/100

A random number out of 100 is rolled. If this rolled number is greater than the chance score, it's counted as a failure. If the chance score is greater, it's counted as a success.

Criticals -

A random float number is rolled. If the number is under 0.05 or over 0.95, it is a critical. Otherwise, it is a normal. This is not impacted by the sliders.


# Tech Stack

Code - HTML, CSS, Javascript

Hosting - Cloudflare Workers

No user data, authentication, etc.



# Instructions

By link-

If it is still running, the project is hosted at 
https://storydecider.luck-roller.workers.dev/


Locally -

Have the files by downloading them or something else.

Run index.HTML in a browser while having the other files(script.js, style.css, textFunctions.js) in the same folder as index.HTML.


# Project Structure

-StoryDecider-

---README.md

---index.html

---script.js

---style.css

---textFunctions.js




# Troubleshooting information -


Seems to work on mobile

Probably not required -


Native browser - Firefox 162.0

Native OS - Linux 7.3.8-1-cachyos KDE 6.8.4




