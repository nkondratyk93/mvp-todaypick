export type Category = 'Outdoor' | 'Creative' | 'Social' | 'Chill' | 'Food' | 'Learn';
export type TimeEstimate = 'Quick' | 'Medium' | 'Long';

export interface Activity {
  id: number;
  name: string;
  description: string;
  category: Category;
  timeEstimate: TimeEstimate;
  emoji: string;
}

export const activities: Activity[] = [
  // === CHILL (18) ===
  { id: 1, name: "Cloud Watching Championship", description: "Find a grassy spot, lie down, and compete with yourself to find the most creative cloud shapes in 15 minutes", category: "Chill", timeEstimate: "Quick", emoji: "☁️" },
  { id: 3, name: "Build a Blanket Fort", description: "Raid every pillow and blanket in the house and construct the ultimate cozy fortress with fairy lights", category: "Chill", timeEstimate: "Medium", emoji: "🏰" },
  { id: 4, name: "Curate a Mood Playlist", description: "Pick an emotion or vibe and build a 20-song playlist that tells a story from start to finish", category: "Chill", timeEstimate: "Medium", emoji: "🎵" },
  { id: 5, name: "Hammock Reading Hour", description: "Set up a hammock (or cozy chair), grab a book you've been putting off, and read for a solid hour uninterrupted", category: "Chill", timeEstimate: "Medium", emoji: "📖" },
  { id: 6, name: "Rainy Day Window Sitting", description: "Make a hot drink, sit by the biggest window you have, and just watch the world go by for 20 minutes", category: "Chill", timeEstimate: "Quick", emoji: "🌧️" },
  { id: 7, name: "Ambient Sound Design", description: "Layer nature sounds, lo-fi beats, and ambient noise to create your perfect focus or relaxation soundscape", category: "Chill", timeEstimate: "Quick", emoji: "🔊" },
  { id: 8, name: "Long Bath Ritual", description: "Draw a bath with salts or bubbles, light candles, put on a podcast, and soak for at least 45 minutes", category: "Chill", timeEstimate: "Medium", emoji: "🛁" },
  { id: 9, name: "Sunset Countdown", description: "Check the exact sunset time, get to a good vantage point 15 minutes early, and watch the full show", category: "Chill", timeEstimate: "Quick", emoji: "🌅" },
  { id: 10, name: "Analog Afternoon", description: "Turn off all screens for 3 hours and only do things that don't require electricity", category: "Chill", timeEstimate: "Long", emoji: "📴" },
  { id: 11, name: "People Watching at a Cafe", description: "Get a window seat at a busy cafe and invent elaborate backstories for everyone who walks past", category: "Chill", timeEstimate: "Medium", emoji: "☕" },
  { id: 12, name: "Stargazing Session", description: "Find the darkest spot near you, bring a blanket, and try to identify at least 5 constellations", category: "Chill", timeEstimate: "Medium", emoji: "🌟" },
  { id: 13, name: "Nap Like a Pro", description: "Set a 26-minute timer (the NASA-approved nap length), get cozy, and power nap like an astronaut", category: "Chill", timeEstimate: "Quick", emoji: "😴" },
  { id: 14, name: "Journal Stream of Consciousness", description: "Set a 10-minute timer and write without stopping — no editing, no thinking, just let it flow", category: "Chill", timeEstimate: "Quick", emoji: "📝" },
  { id: 15, name: "Tea Tasting Flight", description: "Brew 4-5 different teas and taste them side by side, noting the differences in flavor and aroma", category: "Chill", timeEstimate: "Medium", emoji: "🍵" },
  { id: 16, name: "Guided Meditation Deep Dive", description: "Find a 30-minute guided meditation on a topic you've never tried — body scan, loving-kindness, or visualization", category: "Chill", timeEstimate: "Medium", emoji: "🧘" },
  { id: 17, name: "Vinyl Record Listening Party", description: "Put on a full album — no skipping — and just listen to it from start to finish while doing nothing else", category: "Chill", timeEstimate: "Medium", emoji: "🎶" },
  { id: 18, name: "Candle Making from Scraps", description: "Melt down old candle stubs, add essential oils, and pour them into a new container for a custom candle", category: "Chill", timeEstimate: "Medium", emoji: "🕯️" },
  { id: 19, name: "Coloring Book for Adults", description: "Print or buy a detailed coloring page and fill it in with colored pencils while listening to a podcast", category: "Chill", timeEstimate: "Medium", emoji: "🖍️" },

  // === FOOD (18) ===
  { id: 2, name: "Cook a Cuisine You've Never Tried", description: "Pick a random country, find a traditional recipe, and cook it from scratch", category: "Food", timeEstimate: "Long", emoji: "🍳" },
  { id: 20, name: "Homemade Pasta from Scratch", description: "Make pasta dough with just flour and eggs, roll it out by hand, and pair it with a simple sauce", category: "Food", timeEstimate: "Long", emoji: "🍝" },
  { id: 21, name: "Blind Taste Test Challenge", description: "Blindfold yourself and taste 5 similar items (chips, chocolates, sodas) and rank them without seeing the brands", category: "Food", timeEstimate: "Quick", emoji: "🤤" },
  { id: 22, name: "Farmers Market Freestyle", description: "Go to a farmers market, buy 5 ingredients you wouldn't normally pick, and improvise a meal from them", category: "Food", timeEstimate: "Long", emoji: "🥕" },
  { id: 23, name: "Master One Cocktail", description: "Pick a classic cocktail you love, research the perfect recipe, and make it three times until you nail it", category: "Food", timeEstimate: "Medium", emoji: "🍸" },
  { id: 24, name: "Bake Bread Without a Recipe", description: "Using just flour, water, yeast, and salt, try to bake a decent loaf using only your instincts", category: "Food", timeEstimate: "Long", emoji: "🍞" },
  { id: 25, name: "Sushi Rolling Party", description: "Get sushi rice, nori, and your favorite fillings, then learn to roll maki at home", category: "Food", timeEstimate: "Long", emoji: "🍣" },
  { id: 26, name: "5-Ingredient Challenge", description: "Open the fridge, pick exactly 5 ingredients, and create the best dish you can with only those", category: "Food", timeEstimate: "Medium", emoji: "🧑‍🍳" },
  { id: 27, name: "Fermentation Experiment", description: "Start a simple ferment — kimchi, sauerkraut, or pickles — and check on it daily for a week", category: "Food", timeEstimate: "Long", emoji: "🥒" },
  { id: 28, name: "Food Truck Crawl", description: "Find 3 food trucks in your area and get one small item from each for a DIY tasting tour", category: "Food", timeEstimate: "Medium", emoji: "🚚" },
  { id: 29, name: "Recreate a Restaurant Dish", description: "Think of your favorite restaurant meal and attempt to reverse-engineer it at home", category: "Food", timeEstimate: "Long", emoji: "🍽️" },
  { id: 30, name: "Smoothie Bowl Art", description: "Blend a thick smoothie base and decorate the top with sliced fruit, granola, and seeds to make it Instagram-worthy", category: "Food", timeEstimate: "Quick", emoji: "🥣" },
  { id: 31, name: "Spice Blending Workshop", description: "Combine spices from your pantry to create a custom curry powder, taco seasoning, or BBQ rub", category: "Food", timeEstimate: "Quick", emoji: "🌶️" },
  { id: 32, name: "Chocolate Truffle Making", description: "Melt dark chocolate, mix with cream, roll into balls, and coat them in cocoa, nuts, or sprinkles", category: "Food", timeEstimate: "Medium", emoji: "🍫" },
  { id: 33, name: "Breakfast for Dinner Feast", description: "Go all out — pancakes, eggs, bacon, hashbrowns, fresh juice — the works, but serve it at 7pm", category: "Food", timeEstimate: "Medium", emoji: "🥞" },
  { id: 34, name: "Ice Cream Flavor Invention", description: "Make a no-churn ice cream base and fold in the wildest mix-ins you can think of", category: "Food", timeEstimate: "Long", emoji: "🍦" },
  { id: 35, name: "Dumpling Folding Marathon", description: "Make a big batch of dumpling filling, practice different fold techniques, and freeze extras for later", category: "Food", timeEstimate: "Long", emoji: "🥟" },
  { id: 36, name: "Coffee Cupping Session", description: "Brew the same coffee 3 different ways (pour-over, French press, cold brew) and compare the taste profiles", category: "Food", timeEstimate: "Medium", emoji: "☕" },
  { id: 37, name: "Picnic Prep and Pack", description: "Make sandwiches, snacks, and lemonade from scratch, pack it all up, and eat outdoors somewhere scenic", category: "Food", timeEstimate: "Long", emoji: "🧺" },

  // === OUTDOOR (18) ===
  { id: 38, name: "Neighborhood Photo Safari", description: "Walk your neighborhood with a camera and try to capture 20 interesting things you've never noticed before", category: "Outdoor", timeEstimate: "Medium", emoji: "📸" },
  { id: 39, name: "Geocaching Adventure", description: "Download a geocaching app and find at least 3 hidden caches within a few miles of your location", category: "Outdoor", timeEstimate: "Long", emoji: "🗺️" },
  { id: 40, name: "Park Bench Sketching", description: "Bring a sketchpad to a park and draw whatever catches your eye — trees, dogs, people, buildings", category: "Outdoor", timeEstimate: "Medium", emoji: "✏️" },
  { id: 41, name: "Sunrise Hike", description: "Wake up before dawn, drive to a nearby trail, and hike to a viewpoint in time for sunrise", category: "Outdoor", timeEstimate: "Long", emoji: "🌄" },
  { id: 42, name: "Barefoot Grounding Walk", description: "Find a safe grassy area and walk barefoot for 20 minutes, paying attention to every sensation", category: "Outdoor", timeEstimate: "Quick", emoji: "🦶" },
  { id: 43, name: "Urban Foraging Walk", description: "Learn to identify 3 edible plants in your area (dandelions, clover, etc.) and go find them on a walk", category: "Outdoor", timeEstimate: "Medium", emoji: "🌿" },
  { id: 44, name: "Fly a Kite", description: "Buy or make a simple kite and spend an afternoon getting it airborne at a windy open field", category: "Outdoor", timeEstimate: "Medium", emoji: "🪁" },
  { id: 45, name: "Bike to Somewhere New", description: "Pick a destination you've never biked to before, plan a route, and pedal there", category: "Outdoor", timeEstimate: "Long", emoji: "🚲" },
  { id: 46, name: "Rock Skipping Tournament", description: "Find a calm body of water and flat stones, then practice until you can skip one at least 5 times", category: "Outdoor", timeEstimate: "Quick", emoji: "🪨" },
  { id: 47, name: "Tree Identification Walk", description: "Download a plant ID app and identify every tree species you encounter on a 30-minute walk", category: "Outdoor", timeEstimate: "Medium", emoji: "🌳" },
  { id: 48, name: "Outdoor Yoga Session", description: "Find a quiet spot in a park, pull up a yoga video on your phone, and do a full session in nature", category: "Outdoor", timeEstimate: "Medium", emoji: "🧘‍♀️" },
  { id: 49, name: "Night Walk with No Destination", description: "After dark, put in headphones, pick a direction, and walk for 30 minutes with no plan", category: "Outdoor", timeEstimate: "Medium", emoji: "🌙" },
  { id: 50, name: "Build a Dam in a Creek", description: "Find a shallow stream and engineer a small dam out of rocks, sticks, and mud like you did as a kid", category: "Outdoor", timeEstimate: "Medium", emoji: "🏗️" },
  { id: 51, name: "Frisbee Golf at the Park", description: "Pick 9 targets (trees, benches, trash cans) and play a round of improvised disc golf", category: "Outdoor", timeEstimate: "Medium", emoji: "🥏" },
  { id: 52, name: "Rainstorm Puddle Jumping", description: "Next time it rains, put on boots and intentionally jump in every puddle you can find", category: "Outdoor", timeEstimate: "Quick", emoji: "💧" },
  { id: 53, name: "Outdoor Hammock Setup", description: "Find two perfect trees, hang a hammock, and spend an afternoon swaying in the breeze", category: "Outdoor", timeEstimate: "Long", emoji: "🏕️" },
  { id: 54, name: "Bird Watching Bingo", description: "Make a bingo card of common local birds and check them off as you spot them on a walk", category: "Outdoor", timeEstimate: "Medium", emoji: "🐦" },
  { id: 55, name: "Sprint Intervals at the Track", description: "Go to a local track and do 8 rounds of sprint-the-straightaway, walk-the-curve", category: "Outdoor", timeEstimate: "Quick", emoji: "🏃" },

  // === CREATIVE (18) ===
  { id: 56, name: "One-Take Music Video", description: "Pick a song, choreograph a silly one-take video in your house, and film it in a single continuous shot", category: "Creative", timeEstimate: "Medium", emoji: "🎬" },
  { id: 57, name: "Write a Six-Word Memoir", description: "Distill your life (or today) into exactly six words, then try to write 10 different versions", category: "Creative", timeEstimate: "Quick", emoji: "✍️" },
  { id: 58, name: "Collage from Old Magazines", description: "Cut out images and words from old magazines and arrange them into an abstract collage on poster board", category: "Creative", timeEstimate: "Medium", emoji: "🎨" },
  { id: 59, name: "Learn a Card Trick", description: "Find a tutorial for one impressive card trick and practice it until you can fool someone", category: "Creative", timeEstimate: "Medium", emoji: "🃏" },
  { id: 60, name: "Write a Short Short Story", description: "Set a timer for 45 minutes and write a complete story with a beginning, middle, and end — max 500 words", category: "Creative", timeEstimate: "Medium", emoji: "📚" },
  { id: 61, name: "Redesign Your Phone Home Screen", description: "Find custom icons, wallpapers, and widgets to make your phone look completely different", category: "Creative", timeEstimate: "Medium", emoji: "📱" },
  { id: 62, name: "Origami Challenge", description: "Look up an intermediate origami design (crane, lily, dragon) and fold it from a single sheet of paper", category: "Creative", timeEstimate: "Quick", emoji: "🦢" },
  { id: 63, name: "Paint with Unusual Tools", description: "Grab sponges, forks, cotton balls, or credit cards and make a painting without using a single brush", category: "Creative", timeEstimate: "Medium", emoji: "🖌️" },
  { id: 64, name: "Write a Song Parody", description: "Take a well-known song and rewrite the lyrics to be about your daily life or a funny topic", category: "Creative", timeEstimate: "Medium", emoji: "🎤" },
  { id: 65, name: "Build Something with Cardboard", description: "Collect cardboard boxes and build something ridiculous — a helmet, a castle, a spaceship cockpit", category: "Creative", timeEstimate: "Long", emoji: "📦" },
  { id: 66, name: "Sketch Your Hand 10 Times", description: "Draw your non-dominant hand in 10 different poses — it's harder and more interesting than you think", category: "Creative", timeEstimate: "Medium", emoji: "🤚" },
  { id: 67, name: "Stop-Motion Mini Film", description: "Use action figures, clay, or household items to create a 15-second stop-motion animation", category: "Creative", timeEstimate: "Long", emoji: "🎥" },
  { id: 68, name: "Design a Fake Album Cover", description: "Pick a random phrase as a band name, take or find a photo, and design a complete album cover", category: "Creative", timeEstimate: "Medium", emoji: "💿" },
  { id: 69, name: "Blackout Poetry", description: "Take a newspaper page or old book page and black out words with a marker to reveal a hidden poem", category: "Creative", timeEstimate: "Quick", emoji: "🖊️" },
  { id: 70, name: "Rearrange a Room", description: "Completely rearrange the furniture in one room to see if a new layout feels better", category: "Creative", timeEstimate: "Long", emoji: "🛋️" },
  { id: 71, name: "Tie-Dye an Old T-Shirt", description: "Grab a plain white or faded tee, rubber bands, and dye to create a unique wearable art piece", category: "Creative", timeEstimate: "Long", emoji: "👕" },
  { id: 72, name: "Haiku a Day", description: "Write one haiku about each hour of your day for the next 5 hours — capture tiny moments in 5-7-5", category: "Creative", timeEstimate: "Long", emoji: "🌸" },
  { id: 73, name: "Doodle Map of Your Neighborhood", description: "Draw a hand-illustrated map of your block from memory, adding landmarks, favorite spots, and little icons", category: "Creative", timeEstimate: "Medium", emoji: "🗺️" },

  // === SOCIAL (18) ===
  { id: 74, name: "Host a Bad Movie Night", description: "Pick a famously terrible movie, invite friends, and provide scorecards for acting, plot holes, and effects", category: "Social", timeEstimate: "Long", emoji: "🎬" },
  { id: 75, name: "Two Truths and a Lie Tournament", description: "Gather friends and play multiple rounds — keep score and crown the best liar", category: "Social", timeEstimate: "Quick", emoji: "🤥" },
  { id: 76, name: "Compliment Bombing", description: "Send genuine, specific compliments to 10 different people in your contacts — text, DM, or voice note", category: "Social", timeEstimate: "Quick", emoji: "💌" },
  { id: 77, name: "Phone-Free Dinner Party", description: "Invite friends over, stack all phones in a pile, and the first person to check theirs does the dishes", category: "Social", timeEstimate: "Long", emoji: "📵" },
  { id: 78, name: "Teach Someone Your Skill", description: "Think of something you're good at and spend 30 minutes teaching it to a friend or family member", category: "Social", timeEstimate: "Medium", emoji: "🎓" },
  { id: 79, name: "Speed Friending Session", description: "Organize a mini speed-dating style hangout but for making new friends — 5 minutes per person, rotate", category: "Social", timeEstimate: "Long", emoji: "🤝" },
  { id: 80, name: "Collaborative Playlist Battle", description: "Start a shared playlist with friends where everyone adds 3 songs, then vote on the best additions", category: "Social", timeEstimate: "Quick", emoji: "🎧" },
  { id: 81, name: "Handwritten Letter to an Old Friend", description: "Write and mail an actual paper letter to someone you haven't spoken to in over a year", category: "Social", timeEstimate: "Medium", emoji: "✉️" },
  { id: 82, name: "Board Game Cafe Visit", description: "Find a local board game cafe, pick a game none of you have played, and figure it out together", category: "Social", timeEstimate: "Long", emoji: "🎲" },
  { id: 83, name: "Potluck Roulette", description: "Each person randomly draws a course (appetizer, main, dessert, drink) and has to bring something homemade", category: "Social", timeEstimate: "Long", emoji: "🍲" },
  { id: 84, name: "Photo Walk with a Friend", description: "Take a walk with a friend where you both photograph the same things, then compare your different perspectives", category: "Social", timeEstimate: "Medium", emoji: "📷" },
  { id: 85, name: "Karaoke Night at Home", description: "Pull up a karaoke app or YouTube lyrics, pick a setlist, and take turns performing in the living room", category: "Social", timeEstimate: "Long", emoji: "🎤" },
  { id: 86, name: "Question Card Game", description: "Print deep conversation-starter questions, shuffle them, and take turns answering honestly with friends", category: "Social", timeEstimate: "Medium", emoji: "❓" },
  { id: 87, name: "Volunteer for 2 Hours", description: "Find a local food bank, animal shelter, or community garden and volunteer together with a friend", category: "Social", timeEstimate: "Long", emoji: "🤲" },
  { id: 88, name: "Start a Book Club of Two", description: "Pick a short book with one friend, set a deadline to finish it, and meet at a cafe to discuss", category: "Social", timeEstimate: "Long", emoji: "📕" },
  { id: 89, name: "Random Act of Kindness Chain", description: "Do 5 small kind things for strangers today — hold doors, pay for coffee, leave kind notes", category: "Social", timeEstimate: "Medium", emoji: "💛" },
  { id: 90, name: "Voice Note Story Chain", description: "Start a collaborative story via voice notes with friends — each person adds 60 seconds to the plot", category: "Social", timeEstimate: "Quick", emoji: "🎙️" },
  { id: 91, name: "Trivia Night Prep and Host", description: "Write 30 trivia questions across 5 categories and host a game night for your friend group", category: "Social", timeEstimate: "Long", emoji: "🧠" },

  // === LEARN (18) ===
  { id: 92, name: "Learn 10 Phrases in a New Language", description: "Pick a language you don't speak, learn 10 useful phrases, and practice saying them out loud", category: "Learn", timeEstimate: "Quick", emoji: "🗣️" },
  { id: 93, name: "Wikipedia Deep Dive Rabbit Hole", description: "Start on a random Wikipedia article and follow links for 45 minutes — see where knowledge takes you", category: "Learn", timeEstimate: "Medium", emoji: "🕳️" },
  { id: 94, name: "Learn to Solve a Rubik's Cube", description: "Follow a beginner tutorial and learn the basic method to solve a Rubik's cube from any scramble", category: "Learn", timeEstimate: "Long", emoji: "🟥" },
  { id: 95, name: "Watch a Documentary and Take Notes", description: "Pick a documentary on a topic you know nothing about, watch it, and write a one-page summary", category: "Learn", timeEstimate: "Long", emoji: "🎞️" },
  { id: 96, name: "Learn 5 Knots", description: "Look up 5 useful knots (bowline, clove hitch, etc.) and practice tying each one 10 times", category: "Learn", timeEstimate: "Medium", emoji: "🪢" },
  { id: 97, name: "Mental Math Speed Drills", description: "Do 50 mental math problems as fast as you can — multiplication, percentages, tip calculations", category: "Learn", timeEstimate: "Quick", emoji: "🔢" },
  { id: 98, name: "Code Your First Program", description: "Follow a beginner tutorial and write a simple program that does something fun — a quiz, a calculator, or a game", category: "Learn", timeEstimate: "Long", emoji: "💻" },
  { id: 99, name: "Memorize a Poem", description: "Pick a short poem (under 20 lines) and memorize it well enough to recite from memory", category: "Learn", timeEstimate: "Medium", emoji: "📜" },
  { id: 100, name: "Learn to Juggle", description: "Start with 2 balls, then work up to 3 — most people can get a basic pattern in under an hour", category: "Learn", timeEstimate: "Medium", emoji: "🤹" },
  { id: 101, name: "Map the Night Sky", description: "Download a star map app, go outside, and learn to identify 10 stars, planets, or constellations", category: "Learn", timeEstimate: "Medium", emoji: "🔭" },
  { id: 102, name: "Speed Reading Practice", description: "Find a speed reading technique online and practice it on 3 articles, tracking your words-per-minute improvement", category: "Learn", timeEstimate: "Medium", emoji: "⚡" },
  { id: 103, name: "Learn to Pick a Lock", description: "Buy a practice lock pick set and learn the basics of pin tumbler locks — it's legal and fascinating", category: "Learn", timeEstimate: "Long", emoji: "🔐" },
  { id: 104, name: "Morse Code Basics", description: "Learn to tap out your name and SOS in Morse code — practice until you can do it from memory", category: "Learn", timeEstimate: "Quick", emoji: "📡" },
  { id: 105, name: "Draw a Map from Memory", description: "Try to draw a world map from memory, then compare it to a real one and see what you got wrong", category: "Learn", timeEstimate: "Quick", emoji: "🌍" },
  { id: 106, name: "Learn Basic Sign Language", description: "Learn the ASL alphabet and 20 common signs — greetings, thank you, please, colors, and numbers", category: "Learn", timeEstimate: "Medium", emoji: "🤟" },
  { id: 107, name: "Disassemble and Reassemble Something", description: "Take apart a broken appliance, old remote, or mechanical device and try to understand how it works", category: "Learn", timeEstimate: "Long", emoji: "🔧" },
  { id: 108, name: "Learn a Chess Opening", description: "Study one chess opening (the Italian Game, Sicilian Defense) and play 5 games using only that opening", category: "Learn", timeEstimate: "Long", emoji: "♟️" },
  { id: 109, name: "History of Your Street", description: "Research the history of the street you live on — who lived there, what it used to be, how it got its name", category: "Learn", timeEstimate: "Medium", emoji: "🏘️" },
];

export function getFilteredActivities(categories: Category[], timeEstimates: TimeEstimate[]): Activity[] {
  return activities.filter(a => {
    const categoryMatch = categories.length === 0 || categories.includes(a.category);
    const timeMatch = timeEstimates.length === 0 || timeEstimates.includes(a.timeEstimate);
    return categoryMatch && timeMatch;
  });
}

export function getRandomActivity(filtered: Activity[], excludeId?: number): Activity | null {
  const available = excludeId ? filtered.filter(a => a.id !== excludeId) : filtered;
  if (available.length === 0) return null;
  return available[Math.floor(Math.random() * available.length)];
}
