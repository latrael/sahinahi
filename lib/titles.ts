export type Language =
  | "Hindi"
  | "Tamil"
  | "Telugu"
  | "Malayalam"
  | "Kannada"
  | "Bengali"
  | "Marathi";

export const LANGUAGES: Language[] = [
  "Hindi",
  "Tamil",
  "Telugu",
  "Malayalam",
  "Kannada",
  "Bengali",
  "Marathi",
];

export type Kind = "Film" | "Series";

export type CriticReview = {
  sahi: boolean;
  critic: string;
  text: string;
};

export type Title = {
  slug: string;
  name: string;
  kind: Kind;
  language: Language;
  released: string; // ISO date (series: premiere)
  genres: string[];
  director: string;
  cast: string[];
  synopsis: string;
  poster: string;
  platform?: string;
  seasons?: number;
  buzz: number; // editorial weight used for trending
  critics: CriticReview[];
};

const CRITICS = [
  "Meera Raghavan",
  "Arjun Talwar",
  "Shalini Kurup",
  "Vikram Joshi",
  "Nandini Bose",
  "Rohan D'Souza",
  "Kavya Hegde",
  "Imran Qureshi",
  "Pooja Deshmukh",
  "Siddharth Rao",
  "Ananya Sen",
  "Karthik Subramanian",
];

// Each line: "+3 text" (Sahi) or "-3 text" (Nahi), number = critic index.
function reviews(block: string): CriticReview[] {
  return block
    .trim()
    .split("\n")
    .map((line) => {
      const m = line.trim().match(/^([+-])(\d+)\s+(.*)$/);
      if (!m) throw new Error(`Bad review line: ${line}`);
      return { sahi: m[1] === "+", critic: CRITICS[Number(m[2])], text: m[3] };
    });
}

export const TITLES: Title[] = [
  {
    slug: "12th-fail",
    name: "12th Fail",
    kind: "Film",
    language: "Hindi",
    released: "2023-10-27",
    genres: ["Drama", "Biography"],
    director: "Vidhu Vinod Chopra",
    cast: ["Vikrant Massey", "Medha Shankr", "Anant Joshi", "Anshumaan Pushkar", "Priyanshu Chatterjee"],
    synopsis:
      "Manoj Kumar Sharma fails his board exams in a Chambal village where cheating is the norm. He refuses to cheat again, and sets out for Delhi to crack the civil services exam with nothing but stubbornness.",
    poster: "/posters/12th-fail.jpeg",
    buzz: 5,
    critics: reviews(`
+0 Vikrant Massey disappears into Manoj. You feel every exam hall, every rejection.
+1 Vidhu Vinod Chopra makes a film about failing that never once feels defeated.
+2 Earnest without being preachy, and the Delhi coaching-lane detail is spot on.
+3 The love story could have been filler. Here it is the spine.
+4 I watched a theatre full of strangers clap for a mock interview. That says it.
+5 Simple storytelling, done with real conviction.
+6 Medha Shankr brings a warmth that keeps the struggle from turning grim.
+7 A little long, but it earns the tears honestly.
+8 The rare inspirational drama that respects how hard the climb actually is.
+9 Anshumaan Pushkar and Anant Joshi make the friendships feel lived in.
+11 Restrained where it matters. Not a single hero shot wasted.
`),
  },
  {
    slug: "laapataa-ladies",
    name: "Laapataa Ladies",
    kind: "Film",
    language: "Hindi",
    released: "2024-03-01",
    genres: ["Comedy", "Drama"],
    director: "Kiran Rao",
    cast: ["Nitanshi Goel", "Pratibha Ranta", "Sparsh Shrivastava", "Chhaya Kadam", "Ravi Kishan"],
    synopsis:
      "Two newly married brides, both hidden under identical veils, get swapped on a crowded train in 2001. One husband goes looking for his wife, while the women each find out what they can do on their own.",
    poster: "/posters/laapataa-ladies.jpg",
    buzz: 5,
    critics: reviews(`
+0 Kiran Rao turns a bride mix-up into a gentle, sharp look at who gets to choose.
+1 Ravi Kishan's paan-chewing cop is the comic performance of the year.
+2 Pratibha Ranta plays Jaya with a quiet steel you don't see coming.
+3 Funny, kind, and smarter about patriarchy than films twice as loud.
+4 Nitanshi Goel's Phool is pure heart. The railway station scenes are a delight.
+5 Small film, big ideas, zero lecturing.
-6 Charming, though the neat ending ties things up a bit too easily.
+7 A village comedy that trusts its audience. Rare and welcome.
+8 Chhaya Kadam steals every scene at the tea stall.
+9 The writing is so clean you barely notice how much it is saying.
+10 Warm as a winter afternoon and just as easy to love.
`),
  },
  {
    slug: "jawan",
    name: "Jawan",
    kind: "Film",
    language: "Hindi",
    released: "2023-09-07",
    genres: ["Action", "Thriller"],
    director: "Atlee",
    cast: ["Shah Rukh Khan", "Nayanthara", "Vijay Sethupathi", "Priyamani", "Sanya Malhotra"],
    synopsis:
      "A jailer leads a team of women on a string of audacious heists aimed at a corrupt system, putting him on a collision course with an arms dealer and a past he barely remembers.",
    poster: "/posters/jawan.jpg",
    buzz: 4,
    critics: reviews(`
+0 Shah Rukh Khan in full mass mode, having the time of his life.
+1 Atlee packs in swagger, social messaging and set pieces, and most of it lands.
-2 Loud and overstuffed. The message gets buried under the background score.
+3 Vijay Sethupathi makes a wonderfully slimy villain.
+4 A crowd-pleaser built with real craft in the action blocks.
-5 Borrowed beats from older Atlee films, and it shows.
+6 Nayanthara holds her own in a film built around a superstar.
+7 The metro hijack opening alone is worth the ticket.
-8 Too long, and the flashback drags the second half down.
+9 Pure popcorn with a conscience. Hard not to enjoy.
`),
  },
  {
    slug: "stree-2",
    name: "Stree 2",
    kind: "Film",
    language: "Hindi",
    released: "2024-08-15",
    genres: ["Horror", "Comedy"],
    director: "Amar Kaushik",
    cast: ["Shraddha Kapoor", "Rajkummar Rao", "Pankaj Tripathi", "Abhishek Banerjee", "Aparshakti Khurana"],
    synopsis:
      "Chanderi has made peace with Stree, until a headless terror called Sarkata starts abducting the town's women. Vicky and his friends have to team up with an old enemy to stop him.",
    poster: "/posters/stree-2.jpg",
    buzz: 5,
    critics: reviews(`
+0 The Chanderi gang is back and the jokes land even harder.
+1 Rajkummar Rao's timing is a masterclass in deadpan.
+2 Funnier than it is scary, and that's the right call.
-3 Leans on cameos and universe-building in the last act.
+4 Pankaj Tripathi gets the best lines and knows it.
+5 Sarkata is a genuinely creepy villain design.
+6 Shraddha Kapoor gets more to do, and the mystery is fun.
-7 The middle stretch repeats gags from the first film.
+8 A sequel that understands why people loved the original.
+9 Packed theatres, nonstop laughs. Comedy horror done right.
`),
  },
  {
    slug: "animal",
    name: "Animal",
    kind: "Film",
    language: "Hindi",
    released: "2023-12-01",
    genres: ["Action", "Crime", "Drama"],
    director: "Sandeep Reddy Vanga",
    cast: ["Ranbir Kapoor", "Anil Kapoor", "Bobby Deol", "Rashmika Mandanna", "Tripti Dimri"],
    synopsis:
      "Ranvijay has spent his life chasing the approval of his distant, powerful father. When someone tries to kill him, the son's devotion turns into a campaign of revenge with no limits.",
    poster: "/posters/animal.jpg",
    buzz: 4,
    critics: reviews(`
-0 Ranbir Kapoor is ferocious, but the film around him is ugly and exhausting.
-1 Three and a half hours of violence that confuses brutality with depth.
+2 Technically stunning. The corridor fight is staggering filmmaking.
-3 Its view of women is hard to sit through.
-4 Bobby Deol is electric for twenty minutes, then the film forgets him.
+5 Divisive, but never boring. Vanga knows exactly what he is making.
-6 The father-son story gets lost in the excess.
-7 A powerful lead performance trapped in a bloated, regressive film.
-8 Style everywhere, judgment nowhere.
+9 Anil Kapoor and Ranbir make the core relationship land.
`),
  },
  {
    slug: "adipurush",
    name: "Adipurush",
    kind: "Film",
    language: "Hindi",
    released: "2023-06-16",
    genres: ["Mythology", "Action"],
    director: "Om Raut",
    cast: ["Prabhas", "Saif Ali Khan", "Kriti Sanon", "Sunny Singh", "Devdatta Nage"],
    synopsis:
      "A retelling of the Ramayana. Raghava, exiled to the forest with Janaki and his brother, raises an army to rescue her after she is abducted by Lankesh.",
    poster: "/posters/adipurush.jpeg",
    buzz: 2,
    critics: reviews(`
-0 The VFX look unfinished, and the dialogue undercuts every grand moment.
-1 An epic told without feeling. The Ramayana deserved better.
-2 Lankesh looks like a video game boss, and not in a good way.
-3 Prabhas seems lost in front of the green screen.
-4 Long, dim and strangely lifeless for a story this big.
+5 A few battle images land, and the music has its moments.
-6 The writing veers between stilted and cringe.
-7 Big budget, small imagination.
-8 Hard to recommend even to the most forgiving fan.
`),
  },
  {
    slug: "chhaava",
    name: "Chhaava",
    kind: "Film",
    language: "Hindi",
    released: "2025-02-14",
    genres: ["Historical", "Action"],
    director: "Laxman Utekar",
    cast: ["Vicky Kaushal", "Akshaye Khanna", "Rashmika Mandanna", "Ashutosh Rana", "Divya Dutta"],
    synopsis:
      "After Shivaji's death, his son Sambhaji takes the throne and wages war against the Mughal emperor Aurangzeb, who is determined to crush the Maratha empire.",
    poster: "/posters/chhaava.jpg",
    buzz: 7,
    critics: reviews(`
+0 Vicky Kaushal gives Sambhaji Maharaj fire and grief in equal measure.
+1 Akshaye Khanna's Aurangzeb is chilling in his stillness.
-2 The battle scenes blur together after a point.
+3 The final act hits hard and stays with you.
-4 Heavy on rage, light on history and character.
+5 A.R. Rahman's score lifts the big moments.
-6 Rashmika Mandanna is underused and miscast.
+7 Built for the big screen, and it delivers on scale.
-8 Loud where it should be moving.
+9 Kaushal carries it. You can't look away from him.
`),
  },
  {
    slug: "saiyaara",
    name: "Saiyaara",
    kind: "Film",
    language: "Hindi",
    released: "2025-07-18",
    genres: ["Romance", "Drama"],
    director: "Mohit Suri",
    cast: ["Ahaan Panday", "Aneet Padda"],
    synopsis:
      "Krish is a hot-headed musician on the edge of a breakthrough. Vaani is a shy lyricist who writes in her diary. Their partnership becomes a love story that is tested when her memory starts to slip away.",
    poster: "/posters/saiyaara.jpg",
    buzz: 8,
    critics: reviews(`
+0 Ahaan Panday and Aneet Padda make a striking debut pair.
+1 Mohit Suri goes all in on old-school heartbreak, and it works.
-2 The illness angle is handled with more melodrama than care.
+3 The songs are everywhere for a reason.
+4 Aneet Padda is the real find. So much happens in her silences.
-5 Familiar to the point of deja vu.
+6 A love story that isn't afraid to be sincere.
-7 Pretty to look at, thin underneath.
+8 Young audiences have found their weepie, and it's earned.
`),
  },
  {
    slug: "rrr",
    name: "RRR",
    kind: "Film",
    language: "Telugu",
    released: "2022-03-25",
    genres: ["Action", "Historical", "Drama"],
    director: "S. S. Rajamouli",
    cast: ["N. T. Rama Rao Jr.", "Ram Charan", "Ajay Devgn", "Alia Bhatt", "Olivia Morris"],
    synopsis:
      "In 1920s colonial India, a tribal guardian sets out to rescue a girl taken by the British, and becomes close friends with a police officer who has his own secret mission.",
    poster: "/posters/rrr.jpg",
    buzz: 5,
    critics: reviews(`
+0 Rajamouli at his most unhinged and most joyful. Cinema as spectacle.
+1 NTR Jr. and Ram Charan have chemistry that powers three hours.
+2 The interval sequence with the animals is pure audacity.
+3 'Naatu Naatu' is the best five minutes in a theatre this decade.
+4 Not history, but myth-making of the highest order.
+5 Every set piece tops the last one.
-6 The British villains are cartoons, and the politics are blunt.
+7 Bromance, rebellion and fire. I grinned the whole way through.
+8 Ram Charan's introduction alone could be its own film.
+9 Maximalist filmmaking that never loses track of its heroes.
+10 Overwhelming in the best way.
+11 Proof that big Indian cinema can play to the whole world.
`),
  },
  {
    slug: "kalki-2898-ad",
    name: "Kalki 2898 AD",
    kind: "Film",
    language: "Telugu",
    released: "2024-06-27",
    genres: ["Sci-Fi", "Action", "Mythology"],
    director: "Nag Ashwin",
    cast: ["Prabhas", "Amitabh Bachchan", "Kamal Haasan", "Deepika Padukone", "Disha Patani"],
    synopsis:
      "In a ruined future Kashi, a bounty hunter chases a pregnant woman whose child is prophesied to end a tyrant's rule. Her only protector is an immortal warrior from the age of the Mahabharata.",
    poster: "/posters/kalki-2898-ad.jpg",
    buzz: 4,
    critics: reviews(`
+0 The world-building is unlike anything Indian sci-fi has tried.
+1 Amitabh Bachchan as Ashwatthama is towering.
-2 The first hour is a slog of exposition.
+3 The Mahabharata framing pays off beautifully in the climax.
+4 Kamal Haasan barely appears, but you remember every second.
-5 Prabhas's comic turn feels out of place.
+6 Design, sound, scale. It looks like the future.
+7 The last forty minutes are spectacular.
-8 Ambitious, uneven and very long.
+9 A bold bet that mostly pays off.
`),
  },
  {
    slug: "pushpa-2",
    name: "Pushpa 2: The Rule",
    kind: "Film",
    language: "Telugu",
    released: "2024-12-05",
    genres: ["Action", "Crime"],
    director: "Sukumar",
    cast: ["Allu Arjun", "Rashmika Mandanna", "Fahadh Faasil", "Jagapathi Babu", "Rao Ramesh"],
    synopsis:
      "Pushpa Raj now runs a red sandalwood smuggling empire that reaches across borders. A humiliated police officer is out to bring him down, and Pushpa doesn't bend for anyone.",
    poster: "/posters/pushpa-2.jpg",
    buzz: 6,
    critics: reviews(`
+0 Allu Arjun is all swagger, and the jatara sequence is jaw-dropping.
+1 Mass cinema with total confidence.
-2 Three hours twenty minutes, and you feel all of them.
+3 Fahadh Faasil's Shekhawat makes every face-off crackle.
-4 Thin story stretched across endless hero moments.
+5 Built for whistles, and it gets them.
-6 The women are mostly props.
+7 Sukumar stages action like few others.
-8 Bigger than the first, not better.
+9 Fans will be thrilled. It knows its audience.
`),
  },
  {
    slug: "jailer",
    name: "Jailer",
    kind: "Film",
    language: "Tamil",
    released: "2023-08-10",
    genres: ["Action", "Comedy"],
    director: "Nelson Dilipkumar",
    cast: ["Rajinikanth", "Ramya Krishnan", "Vinayakan", "Tamannaah Bhatia", "Yogi Babu"],
    synopsis:
      "Muthuvel Pandian is a retired jailer living a quiet life with his family. When his police officer son goes after an idol-smuggling gang, he shows how dangerous he used to be.",
    poster: "/posters/jailer.jpg",
    buzz: 3,
    critics: reviews(`
+0 Rajinikanth playing his age, and it makes him cooler than ever.
+1 Nelson's dark humour and Anirudh's score are a lethal combo.
+2 Vinayakan's Varman is a terrific, unhinged villain.
-3 The second half wanders off into a heist that goes nowhere.
+4 Those cameo entries got the loudest cheers I've heard in years.
+5 Stylish, funny and quietly menacing.
-6 Violence for its own sake in places.
+7 'Hukum' is stuck in my head for good.
-8 Fun, but the plot barely holds together.
+9 A superstar vehicle with real wit.
`),
  },
  {
    slug: "maharaja",
    name: "Maharaja",
    kind: "Film",
    language: "Tamil",
    released: "2024-06-14",
    genres: ["Thriller", "Drama"],
    director: "Nithilan Saminathan",
    cast: ["Vijay Sethupathi", "Anurag Kashyap", "Mamta Mohandas", "Natty Subramaniam", "Abhirami"],
    synopsis:
      "A soft-spoken barber walks into a police station to report that his dustbin, Lakshmi, has been stolen. The officers laugh, until they see how far he will go to get it back.",
    poster: "/posters/maharaja.jpg",
    buzz: 4,
    critics: reviews(`
+0 A barber, a missing dustbin, and the most satisfying twist of the year.
+1 Vijay Sethupathi's 50th film is one of his best.
+2 Nithilan Saminathan's non-linear edit is a puzzle that clicks perfectly.
+3 Anurag Kashyap is unexpectedly great as Selvam.
+4 Dark, disturbing and gripping from start to finish.
-5 Clever structure, but the violence is hard to watch.
+6 Every seemingly random detail matters. Watch closely.
+7 A thriller that hits like a gut punch.
+8 Restrained performances, ruthless writing.
+9 The final reveal recontextualises everything. Brilliant.
+11 The best Tamil thriller in a long time.
`),
  },
  {
    slug: "coolie",
    name: "Coolie",
    kind: "Film",
    language: "Tamil",
    released: "2025-08-14",
    genres: ["Action", "Thriller"],
    director: "Lokesh Kanagaraj",
    cast: ["Rajinikanth", "Nagarjuna", "Soubin Shahir", "Upendra", "Shruti Haasan"],
    synopsis:
      "Deva, a former coolie, looks into the sudden death of an old friend and finds a smuggling racket run out of a port by the ruthless Simon.",
    poster: "/posters/coolie.jpg",
    buzz: 7,
    critics: reviews(`
+0 Rajinikanth's screen presence is still unmatched.
-1 Lokesh's sharpest instincts get lost in a messy plot.
-2 A crowded cast with too little to do.
+3 Nagarjuna as a villain is a treat.
-4 Long, loud and surprisingly flat.
-5 The twists are visible from a mile off.
+6 Soubin Shahir is the surprise standout.
-7 Style without the usual Lokesh bite.
-8 The port setting promises more than the story delivers.
+9 Fans get their moments. Everyone else may check their watch.
`),
  },
  {
    slug: "manjummel-boys",
    name: "Manjummel Boys",
    kind: "Film",
    language: "Malayalam",
    released: "2024-02-22",
    genres: ["Thriller", "Drama", "Survival"],
    director: "Chidambaram",
    cast: ["Soubin Shahir", "Sreenath Bhasi", "Balu Varghese", "Ganapathi S. Poduval", "Khalid Rahman"],
    synopsis:
      "A group of friends from Kochi take a trip to Kodaikanal. When one of them falls into the depths of the Guna Caves, the rest refuse to leave without him. Based on a true story.",
    poster: "/posters/manjummel-boys.jpg",
    buzz: 4,
    critics: reviews(`
+0 A survival thriller that is really about friendship. I held my breath.
+1 The Guna Caves sequences are terrifyingly real.
+2 Chidambaram builds tension with almost no tricks.
+3 Soubin Shahir anchors a perfect ensemble.
+4 The ending had a packed hall on its feet.
+5 Based on a true story, and it never cheapens it.
+6 Sushin Shyam's score and the 'Kanmani Anbodu' callback are goosebumps.
+7 Every friend group will see themselves in this gang.
+8 Malayalam cinema doing what it does best: real people, real stakes.
+9 Tight, terrifying, tender.
+10 The sound design in the cave is extraordinary.
`),
  },
  {
    slug: "premalu",
    name: "Premalu",
    kind: "Film",
    language: "Malayalam",
    released: "2024-02-09",
    genres: ["Romance", "Comedy"],
    director: "Girish A. D.",
    cast: ["Naslen", "Mamitha Baiju", "Sangeeth Prathap", "Akhila Bhargavan", "Shyam Mohan"],
    synopsis:
      "Fresh out of college with no plan, Sachin follows his friend to Hyderabad and falls hard for Reenu, a confident software engineer who is definitely out of his league.",
    poster: "/posters/premalu.jpg",
    buzz: 3,
    critics: reviews(`
+0 The most fun I've had at a romcom in years.
+1 Naslen is a natural comic lead.
+2 Mamitha Baiju makes Reenu much more than a love interest.
+3 Sangeeth Prathap's Amal Davis is a scene stealer.
+4 Hyderabad has never looked this charming on screen.
-5 Breezy, but predictable once you know the formula.
+6 Girish A.D. writes young people like he actually listens to them.
+7 Laugh-out-loud funny and light on its feet.
+8 Pure joy. Bring friends.
+9 Feels effortless, which means it wasn't.
`),
  },
  {
    slug: "lokah-chapter-1",
    name: "Lokah Chapter 1: Chandra",
    kind: "Film",
    language: "Malayalam",
    released: "2025-08-28",
    genres: ["Fantasy", "Action"],
    director: "Dominic Arun",
    cast: ["Kalyani Priyadarshan", "Naslen", "Sandy", "Chandu Salim Kumar", "Arun Kurian"],
    synopsis:
      "A mysterious young woman moves into a Bengaluru apartment. Her curious neighbour soon learns she is tied to an old Kerala legend, and that someone powerful is hunting her.",
    poster: "/posters/lokah-chapter-1.jpg",
    buzz: 9,
    critics: reviews(`
+0 Kalyani Priyadarshan owns the screen as Chandra.
+1 Malayalam cinema builds a superhero world with folklore at its heart.
-2 The world-building outpaces the story.
+3 Naslen's comic energy is a perfect counterweight.
+4 The action is inventive and grounded.
+5 Moody, stylish and genuinely different.
-6 The villain is underwritten.
+7 Jakes Bejoy's score sets the mood beautifully.
+8 A confident start to a universe I want more of.
+9 Proof that scale doesn't need a giant budget.
`),
  },
  {
    slug: "kantara",
    name: "Kantara",
    kind: "Film",
    language: "Kannada",
    released: "2022-09-30",
    genres: ["Action", "Thriller", "Drama"],
    director: "Rishab Shetty",
    cast: ["Rishab Shetty", "Sapthami Gowda", "Kishore", "Achyuth Kumar"],
    synopsis:
      "In a coastal Karnataka village, a hot-headed buffalo racer clashes with a forest officer over land. An old pact between a king and the local deity is coming due.",
    poster: "/posters/kantara.jpeg",
    buzz: 4,
    critics: reviews(`
+0 The final twenty minutes are among the most electrifying in Indian cinema.
+1 Rishab Shetty writes, directs and gives a possessed performance.
+2 Folklore, land and faith woven into a gripping village drama.
+3 The Bhoota Kola sequences are breathtaking.
-4 The middle meanders, and the romance feels tacked on.
+5 Ajaneesh Loknath's score is pure fire.
+6 Rooted, raw and deeply specific to its place.
+7 Kishore is excellent as the forest officer.
+8 I left the theatre shaken.
+9 A local story that found a national audience on merit.
`),
  },
  {
    slug: "kgf-chapter-2",
    name: "K.G.F: Chapter 2",
    kind: "Film",
    language: "Kannada",
    released: "2022-04-14",
    genres: ["Action", "Crime"],
    director: "Prashanth Neel",
    cast: ["Yash", "Sanjay Dutt", "Raveena Tandon", "Srinidhi Shetty", "Prakash Raj"],
    synopsis:
      "Rocky now rules the Kolar Gold Fields. Holding on to the throne means fighting off the brutal warlord Adheera, rival gangsters and eventually the government itself.",
    poster: "/posters/kgf-chapter-2.jpg",
    buzz: 3,
    critics: reviews(`
+0 Yash's Rocky is bigger, bolder and even more mythic.
-1 Endless slow motion and a migraine-level edit.
+2 Sanjay Dutt's Adheera is a fearsome presence.
+3 Prashanth Neel's world is grim and grand in equal measure.
-4 Style first, story a distant second.
+5 Raveena Tandon is a sharp addition as the prime minister.
-6 The hero worship gets wearying.
+7 Mass cinema built on pure attitude.
-8 Too loud to feel anything.
+9 Fans got exactly what they came for.
`),
  },
  {
    slug: "sairat",
    name: "Sairat",
    kind: "Film",
    language: "Marathi",
    released: "2016-04-29",
    genres: ["Romance", "Drama"],
    director: "Nagraj Manjule",
    cast: ["Rinku Rajguru", "Akash Thosar", "Tanaji Galgunde", "Arbaz Shaikh"],
    synopsis:
      "Parshya, a fisherman's son, falls for Archie, the fearless daughter of a powerful upper-caste politician. Their love is bright and reckless, and the village won't forgive it.",
    poster: "/posters/sairat.jpg",
    buzz: 2,
    critics: reviews(`
+0 Nagraj Manjule's love story ends in a way you will never forget.
+1 Rinku Rajguru is astonishing in her debut.
+2 The first half is joyous. The second half is devastating.
+3 Ajay-Atul's songs are the soul of the film.
+4 An honest look at caste wrapped in a crowd-pleasing romance.
+5 Akash Thosar and Rinku Rajguru feel completely real.
+6 It changed what Marathi cinema could do at the box office.
+7 That silence at the end. I still think about it.
+8 Bold, beautiful and brave.
+9 Essential Indian cinema.
`),
  },
  {
    slug: "baipan-bhari-deva",
    name: "Baipan Bhari Deva",
    kind: "Film",
    language: "Marathi",
    released: "2023-06-30",
    genres: ["Comedy", "Drama", "Family"],
    director: "Kedar Shinde",
    cast: ["Rohini Hattangadi", "Vandana Gupte", "Sukanya Kulkarni", "Shilpa Navalkar", "Deepa Parab", "Suchitra Bandekar"],
    synopsis:
      "Six sisters who haven't spoken in years reunite to enter a mangalagaur competition, and have to work through old resentments before they can dance together.",
    poster: "/posters/baipan-bhari-deva.jpg",
    buzz: 2,
    critics: reviews(`
+0 Six sisters, one competition, and a lot of laughter and tears.
+1 Rohini Hattangadi leads a lovely ensemble of veterans.
-2 Sentimental in places, and the plot is very familiar.
+3 A celebration of women over fifty that never patronises them.
+4 Sukanya Kulkarni and Vandana Gupte are wonderful.
+5 The mangalagaur sequences are pure fun.
+6 Families walked out smiling. I did too.
-7 Feels more like a TV special than a film.
+8 Warm and honest about how sisters drift apart.
`),
  },
  {
    slug: "aparajito",
    name: "Aparajito",
    kind: "Film",
    language: "Bengali",
    released: "2022-05-13",
    genres: ["Biography", "Drama"],
    director: "Anik Dutta",
    cast: ["Jeetu Kamal", "Sayani Ghosh"],
    synopsis:
      "A young commercial artist in 1950s Calcutta decides to make his first film, an adaptation of a village novel, with no money, no stars and no experience. A tribute to the making of Pather Panchali.",
    poster: "/posters/aparajito.jpeg",
    buzz: 1,
    critics: reviews(`
+0 Anik Dutta's love letter to Satyajit Ray is shot in gorgeous black and white.
+1 Jeetu Kamal's transformation is uncanny.
+2 A film about the making of Pather Panchali that captures the struggle.
-3 Reverent to a fault. It rarely surprises.
+4 Every frame is composed with care.
+5 Cinephiles will be moved.
+6 Sayani Ghosh is quietly superb.
+7 A tribute that earns its place.
+8 Bengali cinema celebrating its greatest master in style.
`),
  },
  {
    slug: "scam-1992",
    name: "Scam 1992: The Harshad Mehta Story",
    kind: "Series",
    language: "Hindi",
    released: "2020-10-09",
    genres: ["Drama", "Biography", "Crime"],
    director: "Hansal Mehta",
    cast: ["Pratik Gandhi", "Shreya Dhanwanthary", "Hemant Kher", "Satish Kaushik", "Sharib Hashmi"],
    synopsis:
      "A stockbroker from a Gujarati chawl rises to become the Big Bull of Dalal Street, until a journalist starts asking where all the money is coming from.",
    poster: "/posters/scam-1992.png",
    platform: "SonyLIV",
    seasons: 1,
    buzz: 3,
    critics: reviews(`
+0 Pratik Gandhi's Harshad Mehta is a career-defining performance.
+1 Hansal Mehta makes stock market jargon thrilling.
+2 The theme music alone is iconic.
+3 Ten episodes that never lose momentum.
+4 Shreya Dhanwanthary's Sucheta Dalal is the moral compass.
+5 The best Indian web series, full stop.
+6 Writing this sharp is rare in any medium.
+7 Rise-and-fall drama at its finest.
+8 Satish Kaushik's Manu Mundra is unforgettable.
+9 Binge-worthy and smart.
`),
  },
  {
    slug: "heeramandi",
    name: "Heeramandi: The Diamond Bazaar",
    kind: "Series",
    language: "Hindi",
    released: "2024-05-01",
    genres: ["Historical", "Drama"],
    director: "Sanjay Leela Bhansali",
    cast: ["Manisha Koirala", "Sonakshi Sinha", "Aditi Rao Hydari", "Richa Chadha", "Sanjeeda Sheikh", "Sharmin Segal"],
    synopsis:
      "In 1940s Lahore, the courtesans of Heeramandi fight over power and inheritance while the independence movement reaches their doorstep.",
    poster: "/posters/heeramandi.jpg",
    platform: "Netflix",
    seasons: 1,
    buzz: 3,
    critics: reviews(`
+0 Bhansali's sets and costumes are breathtaking.
-1 Gorgeous to look at, but emotionally hollow.
+2 Manisha Koirala is commanding as Mallikajaan.
-3 Eight hours that feel twice that.
-4 The performances are uneven.
-5 The freedom struggle track feels bolted on.
+6 Some episodes soar on sheer grandeur.
-7 Style overwhelms the story.
-8 Sharmin Segal can't carry her arc.
+9 A visual feast, even when the writing falters.
`),
  },
  {
    slug: "kota-factory",
    name: "Kota Factory",
    kind: "Series",
    language: "Hindi",
    released: "2019-04-16",
    genres: ["Drama", "Comedy"],
    director: "Raghav Subbu",
    cast: ["Mayur More", "Jitendra Kumar", "Ranjan Raj", "Alam Khan", "Ahsaas Channa", "Revathi Pillai"],
    synopsis:
      "Sixteen-year-old Vaibhav moves to Kota, India's coaching capital, to prepare for the IIT entrance exam. He finds friends, pressure and a teacher everyone calls Jeetu Bhaiya.",
    poster: "/posters/kota-factory.jpg",
    platform: "Netflix",
    seasons: 3,
    buzz: 3,
    critics: reviews(`
+0 Jitendra Kumar's Jeetu Bhaiya is the teacher every student wishes they had.
+1 Black and white suits the pressure-cooker world of Kota.
+2 Honest about the toll of coaching culture.
+3 Mayur More is excellent as Vaibhav.
-4 Season three loses some of the original's bite.
+5 Funny, sad and very real.
+6 The friendships carry the show.
+7 Every engineering aspirant's story in one place.
-8 Repetitive in places.
+9 TVF at its most heartfelt.
`),
  },
  {
    slug: "paatal-lok",
    name: "Paatal Lok",
    kind: "Series",
    language: "Hindi",
    released: "2020-05-15",
    genres: ["Crime", "Thriller"],
    director: "Avinash Arun, Prosit Roy",
    cast: ["Jaideep Ahlawat", "Ishwak Singh", "Gul Panag", "Neeraj Kabi", "Abhishek Banerjee"],
    synopsis:
      "A washed-up Delhi cop gets a high-profile case: four suspects arrested for plotting to kill a famous journalist. The deeper he digs, the darker the world he finds.",
    poster: "/posters/paatal-lok.jpg",
    platform: "Prime Video",
    seasons: 2,
    buzz: 3,
    critics: reviews(`
+0 Jaideep Ahlawat's Hathi Ram is one of the great Indian TV characters.
+1 A dark, layered look at power, caste and media.
+2 The writing is tight and fearless.
+3 Abhishek Banerjee's Hathoda Tyagi is terrifying.
+4 Every episode peels back another layer.
-5 Bleak to the point of being hard to watch.
+6 The second season moves to the Northeast and doesn't lose a step.
+7 Indian streaming at its peak.
+8 Gripping and smart.
+9 Ahlawat's quiet anger is the heart of it.
`),
  },
];

export const GENRES = Array.from(new Set(TITLES.flatMap((t) => t.genres))).sort();

export function getTitle(slug: string) {
  return TITLES.find((t) => t.slug === slug);
}

export function year(t: Title) {
  return t.released.slice(0, 4);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
