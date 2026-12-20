import { british, extended } from "./british";
import { starter } from "./translations";
import { shuffle } from "../game-engine/score";
const lists = [
  "",
  "Root~Water absorption~শিকড়~পানি শোষণ|Leaf~Photosynthesis~পাতা~সালোকসংশ্লেষণ|Thermometer~Temperature measurement~থার্মোমিটার~তাপমাত্রা মাপা|Lungs~Gas exchange in humans~ফুসফুস~মানুষের গ্যাস বিনিময়|Heart~Pumping blood~হৃৎপিণ্ড~রক্ত পাম্প করা|Lens~Focusing light~লেন্স~আলো কেন্দ্রীভূত করা|Battery~Storing chemical energy~ব্যাটারি~রাসায়নিক শক্তি সঞ্চয়|Magnet~Attracting iron~চুম্বক~লোহা আকর্ষণ",
  "bird~birds~fly~flew|child~children~play~played|girl~girls~read~read|boy~boys~swim~swam|teacher~teachers~teach~taught|dog~dogs~run~ran|singer~singers~sing~sang|student~students~write~wrote|cat~cats~sleep~slept|farmer~farmers~work~worked|mouse~mice~eat~ate|man~men~walk~walked",
  "দিন~রাত|বড়~ছোট|সুখ~দুঃখ|আলো~অন্ধকার|সত্য~মিথ্যা|আয়~ব্যয়|জয়~পরাজয়|শুরু~শেষ|আশা~নিরাশা|উপকার~অপকার|স্বাধীন~পরাধীন|স্থায়ী~অস্থায়ী|প্রকাশ~গোপন|উন্নতি~অবনতি|প্রাচীন~আধুনিক|উদার~সংকীর্ণ",
  "Language Movement martyrs~1952~ভাষাশহীদদের আত্মত্যাগ|Six Point Programme~1966~ছয় দফা কর্মসূচি|Mass uprising of the sixties~1969~ষাটের দশকের গণঅভ্যুত্থান|Liberation War~1971~মুক্তিযুদ্ধ|Adoption of Bangladesh’s Constitution~1972~বাংলাদেশের সংবিধান গৃহীত|Bangladesh joins the UN~1974~জাতিসংঘে বাংলাদেশের যোগদান|UNESCO declares International Mother Language Day~1999~ইউনেসকোর আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা|Opening of Padma Bridge~2022~পদ্মা সেতু উদ্বোধন",
  "Bangladesh~Dhaka~বাংলাদেশ~ঢাকা|Nepal~Kathmandu~নেপাল~কাঠমান্ডু|Bhutan~Thimphu~ভুটান~থিম্পু|India~New Delhi~ভারত~নয়াদিল্লি|Japan~Tokyo~জাপান~টোকিও|Thailand~Bangkok~থাইল্যান্ড~ব্যাংকক|Maldives~Malé~মালদ্বীপ~মালে|Pakistan~Islamabad~পাকিস্তান~ইসলামাবাদ|France~Paris~ফ্রান্স~প্যারিস|Egypt~Cairo~মিশর~কায়রো|Australia~Canberra~অস্ট্রেলিয়া~ক্যানবেরা|China~Beijing~চীন~বেইজিং",
  "Keyboard~Type letters~কিবোর্ড~অক্ষর লেখা|Mouse~Move the pointer~মাউস~পয়েন্টার সরানো|Monitor~Display a picture~মনিটর~ছবি দেখানো|Printer~Print on paper~প্রিন্টার~কাগজে ছাপা|Microphone~Record your voice~মাইক্রোফোন~কণ্ঠস্বর ধারণ করা|Scanner~Digitise a paper page~স্ক্যানার~কাগজের পাতা ডিজিটাল করা|Speaker~Play sound~স্পিকার~শব্দ শোনানো|Webcam~Capture live video~ওয়েবক্যাম~সরাসরি ভিডিও ধারণ",
  "Bee~Pollination~মৌমাছি~পরাগায়ন|Earthworm~Loosening soil~কেঁচো~মাটি ঝুরঝুরে করা|Mangroves~Protecting coastlines~ম্যানগ্রোভ~উপকূল রক্ষা|Composting~Turning kitchen scraps into fertiliser~কম্পোস্ট তৈরি~রান্নাঘরের বর্জ্য থেকে সার তৈরি|Solar panel~Making electricity from sunlight~সৌর প্যানেল~সূর্যালোক থেকে বিদ্যুৎ তৈরি|Drip irrigation~Delivering water directly near roots~ড্রিপ সেচ~শিকড়ের কাছে সরাসরি পানি দেওয়া|Crop rotation~Alternating crops on a field~শস্য পর্যায়~এক জমিতে পালা করে বিভিন্ন ফসল চাষ|Mulching~Covering soil to retain moisture~মালচিং~আর্দ্রতা ধরে রাখতে মাটি ঢেকে রাখা",
  "Mercury~Closest planet to the Sun~বুধ~সূর্যের নিকটতম গ্রহ|Venus~Hottest planet~শুক্র~উষ্ণতম গ্রহ|Earth~Our home planet~পৃথিবী~আমাদের বাসভূমি|Mars~Red planet~মঙ্গল~লাল গ্রহ|Jupiter~Largest planet~বৃহস্পতি~বৃহত্তম গ্রহ|Saturn~Planet with the most prominent rings~শনি~সবচেয়ে স্পষ্ট বলয়যুক্ত গ্রহ|Uranus~Planet rotating almost on its side~ইউরেনাস~প্রায় কাত হয়ে ঘূর্ণায়মান গ্রহ|Neptune~Farthest planet from the Sun~নেপচুন~সূর্য থেকে দূরতম গ্রহ",
].map((s) => s.split("|").map((row) => row.split("~")));
export function question(
  id: number,
  step: number,
  bn: boolean,
): ReturnType<typeof british> {
  if (id >= 120) {
    if (step === 0) return british(id, bn);
    const subject = (id - 120) % 5,
      grade = Math.floor((id - 120) / 5) + 1;
    const level = grade <= 2 ? 0 : grade <= 5 ? 1 : grade <= 8 ? 2 : 3;
    if (subject === 0 || step % 2 === 1)
      return extended(id, step, grade, subject, bn);
    const base = [0, 1, 2, 6, 5][subject] * 4 + level;
    return { ...question(base, 1 + Math.floor(step / 2) + grade * 3, bn), id };
  }
  const topic = Math.floor((id % 40) / 4),
    level = id % 4;
  if (!step) return starter(id, bn);
  if (id >= 40 && step === 1) return starter(id >= 80 ? id - 40 : id + 40, bn);
  const n = step - (id >= 40 ? 2 : 1) + (id >= 80 ? 5 : 0);
  const t = (a: string, b: string) => (bn ? b : a);
  const a = 2 + ((n * 7 + level) % 9),
    b = 1 + ((n * 5 + level) % 8),
    c = 12 + ((n * 17 + level) % 65);
  function make(
    title: string,
    key: string | number,
    hint: string,
    options: string[] = [],
    explain = "",
  ) {
    const solution = String(key);
    return {
      id,
      title,
      solution,
      items: options,
      kind: options.length
        ? "choice"
        : typeof key === "number"
          ? "number"
          : "text",
      hint,
      explanation: explain || t("Answer ", "উত্তর ") + solution + ". " + hint,
    };
  }
  if (topic === 0) {
    if (level === 0)
      return n % 2
        ? make(
            t(
              "You have " +
                (a + b) +
                " marbles and give away " +
                b +
                ". How many remain?",
              a + b + "টি মার্বেল থেকে " + b + "টি দিলে বাকি কত?",
            ),
            a,
            t("Subtract.", "বিয়োগ করো।"),
            [],
            a + b + " − " + b + " = " + a,
          )
        : make(
            a + " + " + b + " = ?",
            a + b,
            t("Count both groups.", "দুই দল একসঙ্গে গুনো।"),
          );
    if (level === 1)
      return n % 2
        ? make(
            t(
              "Share " +
                a * b +
                " oranges among " +
                a +
                " friends. How many each?",
              a * b + "টি কমলা " + a + " জনে সমান ভাগ করলে একজন কতটি পাবে?",
            ),
            b,
            t("Divide equally.", "সমান ভাগ করো।"),
            [],
            a * b + " ÷ " + a + " = " + b,
          )
        : make(
            t(
              a + " boxes hold " + c + " pens each. How many pens?",
              a + "টি বাক্সে " + c + "টি করে কলম। মোট কয়টি?",
            ),
            a * c,
            t("Multiply.", "গুণ করো।"),
            [],
            a + " × " + c + " = " + a * c,
          );
    if (level === 2)
      return n % 2
        ? make(
            t(
              "Find " + a * 5 + "% of " + c * 20 + ".",
              c * 20 + " এর " + a * 5 + "% কত?",
            ),
            a * c,
            t("Divide the product by 100.", "গুণফলকে ১০০ দিয়ে ভাগ করো।"),
          )
        : make(
            a + "x + " + b + " = " + (a * c + b) + ". x = ?",
            c,
            t("Subtract first, then divide.", "আগে বিয়োগ করে পরে ভাগ করো।"),
          );
    return n % 2
      ? make(
          "x² − " +
            (a + b) +
            "x + " +
            a * b +
            " = 0. " +
            t(
              "Find the larger root (or the repeated root).",
              "বড় মূলটি লেখো। সমান হলে সেই মূল লেখো।",
            ),
          Math.max(a, b),
          t("Factor the quadratic.", "উৎপাদকে বিশ্লেষণ করো।"),
          [],
          "(x − " + a + ")(x − " + b + ") = 0",
        )
      : make(
          t(
            "A triangle has base " +
              2 * a +
              " cm and height " +
              c +
              " cm. Area in cm²?",
            "ত্রিভুজের ভূমি " +
              2 * a +
              " সেমি, উচ্চতা " +
              c +
              " সেমি। ক্ষেত্রফল কত বর্গসেমি?",
          ),
          a * c,
          t("Half the base times the height.", "ভূমি ও উচ্চতার গুণফলের অর্ধেক।"),
        );
  }
  if (topic === 9) {
    const price = level === 0 ? a : c,
      qty = level === 0 ? 2 : a,
      total = price * qty;
    if (level > 1 && n % 2)
      return make(
        t(
          "A " + c * 100 + " taka phone has " + a + "% off. Final price?",
          c * 100 + " টাকার ফোনে " + a + "% ছাড়। কত টাকা দিতে হবে?",
        ),
        c * (100 - a),
        t("Subtract the discount.", "ছাড়ের টাকা বিয়োগ করো।"),
      );
    return n % 2
      ? make(
          t(
            "You spend " +
              price +
              " of " +
              (price + b) +
              " taka. What remains?",
            price + b + " টাকা থেকে " + price + " টাকা খরচ করলে বাকি কত?",
          ),
          b,
          t("Subtract the cost.", "খরচ বাদ দাও।"),
        )
      : make(
          t(
            qty + " pencils at " + price + " taka each. Total?",
            qty + "টি পেনসিলের প্রতিটির দাম " + price + " টাকা। মোট কত টাকা?",
          ),
          total,
          t("Price × quantity.", "দাম × সংখ্যা।"),
        );
  }
  const rows = lists[topic],
    len = rows.length,
    i = (n + level * 2 + (topic === 2 ? Math.floor(n / len) : 0)) % len,
    row = rows[i];
  if (topic === 2) {
    const [noun, plural, verb, past] = row;
    if (level === 0 || n % 3 === 0)
      return make(
        t("Write the plural.", "বহুবচন লেখো।") + " One " + noun + ", two ___.",
        plural,
        t("Think of more than one.", "একের বেশি বোঝাও।"),
      );
    if (n % 3 === 1)
      return make(
        t("Use the simple past.", "সাধারণ অতীত কাল ব্যবহার করো।") +
          " Yesterday the " +
          plural +
          " ___ (" +
          verb +
          ").",
        past,
        t("Look at yesterday.", "Yesterday শব্দটি লক্ষ করো।"),
      );
    return make(
      t("Choose the verb.", "ক্রিয়া বেছে নাও।") +
        " The " +
        plural +
        " ___ here every day.",
      verb,
      t(
        "Use the present form with a plural subject.",
        "বহুবচন কর্তার সঙ্গে বর্তমান কাল ব্যবহার করো।",
      ),
      [verb, "is " + verb, "to " + verb],
    );
  }
  if (topic === 3) {
    const col = Math.floor(n / len) % 2;
    return make(
      t("Find the opposite of ", "বিপরীত শব্দ খুঁজে বের করো। ") + row[col],
      row[1 - col],
      t("Look for the reverse meaning.", "উল্টো অর্থটি ভাবো।"),
      [0, 1, 3].map((k) => rows[(i + k) % len][1 - col]),
    );
  }
  if (level >= 2 && n % 2 === 1) {
    if (topic === 1)
      return make(
        t(
          "A " + a + " kg object accelerates at " + b + " m/s². Force in N?",
          a + " কেজি বস্তুর ত্বরণ " + b + " মিটার/সেকেন্ড²। বল কত নিউটন?",
        ),
        a * b,
        "F = ma",
      );
    if (topic === 5)
      return make(
        t(
          "1 cm represents " +
            a +
            " km. How many km does " +
            b +
            " cm represent?",
          "১ সেমি মানে " + a + " কিমি। " + b + " সেমি মানে কত কিমি?",
        ),
        a * b,
        t("Multiply by the scale.", "স্কেলের মান দিয়ে গুণ করো।"),
      );
    if (topic === 6)
      return make(
        "x = " +
          a +
          "; " +
          t("repeat ", "পুনরাবৃত্তি ") +
          b +
          " × { x = x + " +
          c +
          " }. x = ?",
        a + b * c,
        t("Add the increment once per loop.", "প্রতি ধাপে একই সংখ্যা যোগ হয়।"),
      );
    if (topic === 7)
      return make(
        t(
          "Of " +
            a * 100 +
            " seeds, " +
            a * c +
            " sprout. Germination percentage?",
          a * 100 +
            "টি বীজের " +
            a * c +
            "টি অঙ্কুরিত হলো। অঙ্কুরোদগমের হার কত শতাংশ?",
        ),
        c,
        t("Sprouted ÷ total × 100.", "অঙ্কুরিত বীজ ÷ মোট বীজ × ১০০।"),
      );
    if (topic === 8)
      return make(
        t(
          "A telescope starts at " +
            a +
            ":00 and stops at " +
            (a + b) +
            ":00. How many minutes?",
          a +
            "টা থেকে " +
            (a + b) +
            "টা পর্যন্ত মোট কত মিনিট দূরবীক্ষণ যন্ত্র ব্যবহার হলো?",
        ),
        b * 60,
        t("Each hour has 60 minutes.", "প্রতি ঘণ্টায় ৬০ মিনিট।"),
      );
  }
  const reverse = Math.floor(n / len) % 2 === 1,
    base = bn ? 2 : 0;
  const field = (r: string[], offset: number) => r[base + offset] ?? r[offset];
  const q = reverse ? 1 : 0,
    k = 1 - q;
  const labels: Record<number, string[]> = {
    4: [
      t("In which year?", "কোন সালে?"),
      t("Which event occurred that year?", "সেই বছরে কোন ঘটনা ঘটেছিল?"),
    ],
    5: [t("Which capital?", "রাজধানী কোনটি?"), t("Which country?", "কোন দেশ?")],
    8: [
      t("Which description fits?", "কোন বর্ণনাটি মেলে?"),
      t("Which planet?", "কোন গ্রহ?"),
    ],
  };
  const prompt = (labels[topic] ?? [
    t("Which function fits?", "কোন কাজটি মেলে?"),
    t("Which is the match?", "কোনটি মেলে?"),
  ])[q];
  const key = field(row, k);
  return make(
    prompt + "  " + field(row, q),
    key,
    t(
      "Match the clue to one of the options.",
      "সূত্রটির সঙ্গে সঠিক উত্তরটি মেলাও।",
    ),
    [0, 1, 3].map((x) => field(rows[(i + x) % len], k)),
    field(row, 0) + " — " + field(row, 1),
  );
}
export function publicQuestion(id: number, step: number, bn: boolean) {
  const { title, kind, hint, items } = question(id, step, bn);
  return { id, title, kind, hint, items: shuffle(items) };
}
