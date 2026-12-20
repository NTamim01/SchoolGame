import { ukStarters } from "./british";
import { more } from "./practice";
import { localLessons } from "./bangladesh";
const globalLessons = `You have 6 shells and find 7 more. How many now?|13|Add the two groups.|6 + 7 = 13.
A baker cuts 3 loaves into 8 slices each. Six slices are sold. How many remain?|18|Multiply first, then subtract.|3 × 8 − 6 = 18.
A taxi charges 50 plus 12 per kilometre. The fare is 146. How many kilometres did you travel?|8|Remove the fixed charge first.|(146 − 50) ÷ 12 = 8.
A 5 m ladder reaches a window 4 m above level ground. How far in metres is the foot from the wall?|3|The ladder is the hypotenuse.|The horizontal distance is √(25 − 16) = 3.
Which object will a magnet attract?|Iron nail;Wooden spoon;Glass bead|Look for iron.|Iron is magnetic.
Which change is reversible by cooling?|Melting ice;Burning paper;Cooking an egg|Which substance is still water?|Water can freeze into ice again.
A cyclist travels 150 metres in 30 seconds. What is the average speed in m/s?|5|Divide distance by time.|150 ÷ 30 = 5 m/s.
A 2 kg cart accelerates at 3 m/s². Find the net force in newtons.|6|Use F = ma.|2 × 3 = 6 N.
One cat, two ___.|cats|Add a letter to make the plural.|Regular plural nouns often end in s.
Yesterday we ___ a kite. Use the past tense of fly.|flew|Fly has an irregular past tense.|Fly becomes flew in the simple past.
The library closes at six. Sam arrived at ten past six. Why could he not borrow a book?|He arrived too late.;He forgot his ticket.;It was morning.|Compare the two times.|Ten past six is ten minutes after closing.
Complete the conditional. If I had known, I ___ called you.|would have|Use would followed by the auxiliary for a perfect tense.|Would have called describes an unreal past result.
কোনটি ফুলের নাম?|গোলাপ;নদী;মাছ|বাগানে ফোটে।|গোলাপ একটি ফুল।
আলোর বিপরীত শব্দ লিখো।|অন্ধকার|আলো না থাকলে কী হয়?|আলো ও অন্ধকার বিপরীতার্থক শব্দ।
“নীল আকাশ” কথাটিতে বিশেষণ কোনটি?|নীল|কোন শব্দটি রং বোঝায়?|নীল আকাশের বৈশিষ্ট্য প্রকাশ করে।
“আকাশকুসুম” বাগধারার অর্থ কী?|অবাস্তব কল্পনা;আকাশের মেঘ;বাগানের ফুল|আকাশে ফুল ফোটা কি সম্ভব?|আকাশকুসুম অসম্ভব বা অবাস্তব কল্পনাকে বোঝায়।
Which object can show what your town looked like long ago?|An old photograph;A weather forecast;A blank notebook|Look for a record of the past.|A dated picture can preserve the town’s appearance.
A museum displays a coin dated 1890. Which century is it from? Write the number.|19|The first century covers years 1 to 100.|1801 through 1900 form the 19th century.
Which is a primary source for a voyage?|The captain’s diary;A modern textbook;A later fictional film|Look for a firsthand record.|A participant wrote the diary during the voyage.
Two witnesses disagree about an event. What should a historian do?|Compare independent evidence;Believe the longer account;Ignore both accounts|Consider bias and corroboration.|Independent sources can help test competing claims.
Which place contains salt water?|Ocean;Rain barrel;Freshwater lake|Think of sea water.|Oceans contain dissolved salts.
You face north and turn right. Which direction are you facing?|East;West;South|Imagine a compass with north at the top.|East lies to the right of north.
What latitude in degrees marks the equator?|0|Latitude is measured from the equator.|The equator is the zero reference for latitude.
On a 1 to 50000 map, a trail measures 6 cm. How many kilometres long is it?|3|100000 cm make one kilometre.|6 × 50000 cm = 300000 cm = 3 km.
A robot moves two squares right then one left. How many squares right of the start is it?|1|The last move undoes one step.|2 − 1 = 1.
A loop draws 3 stars each time. How many stars after 4 loops?|12|Count four groups of three.|3 × 4 = 12.
A program prints PASS if score >= 50. What does it print for 50?|PASS;FAIL;Nothing|The comparison includes equality.|50 is equal to the threshold.
What does Python print for len(set([2, 2, 5, 8, 5]))?|3|A set stores distinct values.|Only 2, 5 and 8 remain.
Which animal helps pollinate flowers?|Bee;Shark;Whale|It visits flowers for nectar.|Bees carry pollen between flowers.
Which school lunch habit reduces packaging waste?|Reuse a lunchbox;Use a new bag daily;Buy extra wrappers|Think about what you throw away.|Reusing a container avoids disposable packaging.
Of 80 seedlings, 60 survive. What percentage survived?|75|Divide survivors by the starting total.|60 ÷ 80 × 100 = 75%.
A habitat holds 120 deer. There are 18 births, 9 deaths and 4 deer leave. How many remain?|125|Count arrivals positively and departures negatively.|120 + 18 − 9 − 4 = 125.
Which object gives Earth daylight?|Sun;Moon;Mars|It is our nearest star.|The Sun produces its own light.
Why can we see the Moon at night?|It reflects sunlight;It burns coal;It is a star|The Moon does not make its own visible light.|Sunlight reflects off its surface.
Which planet lies between Earth and Jupiter?|Mars;Venus;Saturn|It is called the red planet.|Mars is the fourth planet from the Sun.
Light travels about 300000 km each second. How many seconds does it take to cross 1500000 km?|5|Time equals distance divided by speed.|1500000 ÷ 300000 = 5 seconds.
You have 9 coins and spend 4. How many are left?|5|Take away the amount spent.|9 − 4 = 5.
A pack of 6 pens costs 48 coins. What is the cost per pen?|8|Split the price equally.|48 ÷ 6 = 8.
You save 20% of 350 each month. How much do you save monthly?|70|20 percent is one fifth.|350 ÷ 5 = 70.
An account starts with 1000 and earns 10% compound interest each year. Find the balance after two years.|1210|The second year earns interest on the first year’s balance.|1000 × 1.1 × 1.1 = 1210.`;
const original = [globalLessons, localLessons, more]
  .join("\n")
  .split("\n")
  .map((line, id) => {
    const [title, values, hint, explanation] = line.split("|");
    const [solution, ...rest] = values.split(";");
    const kind = rest.length
      ? "choice"
      : /^\d+$/.test(solution)
        ? "number"
        : "text";
    return {
      id,
      title,
      kind,
      items: rest.length ? [solution, ...rest] : [],
      solution,
      hint,
      explanation,
    };
  });
export const missions = [...original, ...ukStarters];
