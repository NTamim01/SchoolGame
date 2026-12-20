import { localLessons } from "./bangladesh"; // Objective | solution sequence | reasoning
export const missions =
  `Build the tower from smallest to largest|2,5,9|Compare how many blocks each number represents.
Cross the bridge in increasing order|1/4,1/2,3/4,1|Think in quarters. One half is two quarters.
Sort from lowest to highest temperature|−12,−4,0,6|Further left on the number line means colder.
Sort slopes from least to greatest|y = −2x,y = 3,y = x + 4,y = 5x|The coefficient of x is the slope. A constant has slope zero.
Grow a bean|Seed,Root emerges,Shoot emerges,First leaves|The root anchors the seedling before leaves unfold.
Heat ice until it boils|Ice,Melting,Liquid water,Boiling|Melting changes solid water into liquid.
Follow sound into the ear|Ear canal,Eardrum,Middle ear bones,Cochlea|Vibrations pass through the drum and bones to the inner ear.
Trace oxygenated blood from the lungs|Pulmonary veins,Left atrium,Left ventricle,Aorta|Veins return blood to the heart. The ventricle pumps it out.
Spell the animal that purrs|C,A,T|Sound out cat.
Build a sentence starting with Birds|Birds,fly,over,the river.|Place the action after the subject.
Arrange the dictionary shelf|care,career,careful,carry|Compare the first differing letter after car.
Report a past wish starting with I|I,wish,I had,studied,earlier.|Use past perfect for regret about the past.
স্বরবর্ণ সাজাও|অ,আ,ই,ঈ|অ দিয়ে শুরু করো।
বাক্য গড়ো আমি দিয়ে শুরু করে|আমি,ভাত,খাই।|ক্রিয়া শেষে বসে।
সময়ের ক্রমে সাজাও|খেয়েছিলাম,খাচ্ছি,খাব|অতীত থেকে বর্তমান হয়ে ভবিষ্যৎ।
অভিধানের ক্রমে সাজাও|কলম,খাতা,গোলাপ,চাঁদ|প্রথম ব্যঞ্জনবর্ণের ক্রম দেখো।
Put a family album in time order|Baby,Child,Adult|Start with the youngest age.
Rebuild the museum timeline|Stone tools,Bronze tools,Iron tools|Stone tools predate metalworking.
Order Bangladesh milestones|Language Movement of 1952,Six Points of 1966,Liberation War of 1971|Use the years to track events.
Restore the archive in chronological order|Battle of Plassey,Partition of Bengal in 1905,Partition of British India,Independence of Bangladesh|Plassey was in 1757. British India was partitioned in 1947.
Zoom out from your home|Room,House,Neighbourhood|Each place contains the one before.
Follow a river downstream|Source,Middle course,Mouth|Water flows from the source toward the mouth.
Travel north to south|Arctic Circle,Tropic of Cancer,Equator,Tropic of Capricorn|Cancer lies north of the equator.
Order map scales from most detail to least|1:500,1:5000,1:25000,1:100000|Smaller denominators represent less ground per centimetre.
Guide the robot through a locked gate|Pick up key,Unlock gate,Walk through|Each action needs the previous result.
Print the sum of two inputs|Read a and b,Set total = a + b,Print total|Read values before using them.
Trace x after starting at 2 then double then add 3 then square|2,4,7,49|Apply one instruction at a time.
Binary search for 13 in 1 through 15 using lower midpoint|8,12,14,13|Discard the half that cannot contain the target.
Grow a fruit tree|Seed,Sapling,Flower,Fruit|A fruit develops from a flower.
Trace energy through the meadow|Sunlight,Grass,Grasshopper,Frog|Plants capture light. Animals obtain energy by eating.
Restore a bare rock habitat|Lichens,Thin soil,Grasses,Shrubs|Pioneer species help form soil.
Follow nitrogen into plant protein|Atmospheric nitrogen,Fixation to ammonia,Nitrification to nitrate,Nitrate uptake,Protein synthesis|Bacteria transform nitrogen into forms roots can absorb.
Launch your rocket|Countdown,Liftoff,Climb|Count down before the engines lift the rocket.
Fly away from the Sun|Mercury,Venus,Earth,Mars|Earth is the third planet.
Order these lunar phases from new moon|New moon,First quarter,Full moon,Last quarter|The visible lit fraction grows then shrinks.
Trace a Sun-like star|Protostar,Main sequence,Red giant,White dwarf|After the giant stage the exposed core remains.
Pack for a rainy walk|Check weather,Put on raincoat,Step outside|Prepare before leaving home.
Buy a book at the market|Check price,Pay,Collect change|Check the cost before handing over money.
Sort costs from lowest to highest|20% of ৳100,Half of ৳60,৳50 less ৳10|Calculate each amount in taka.
Track ৳100 at 10% annual compound interest|৳100,৳110,৳121,৳133.10|Multiply the previous balance by 1.1 each year.${"\n"}${localLessons}`
    .split("\n")
    .map((line, id) => {
      const [title, items, hint] = line.split("|");
      return { id, title, items: items.split(","), hint };
    });
