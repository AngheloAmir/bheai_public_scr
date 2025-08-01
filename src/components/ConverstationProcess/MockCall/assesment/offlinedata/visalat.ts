import { ASSESMENTDATA, addPeriodAfterTwoWords, randomize, selectRandomElements } from "./functions";

export function createVisalatQuestion() :ASSESMENTDATA {
    const AssestmentData :ASSESMENTDATA = {
        question           :[],
        suggestion         :[],
        isRepeat           :[],
        isHideQuestion     :[],
        isHideSuggestion   :[],
        isAutoSpeak        :[],
    }

    AssestmentData.question.        push("Part One: Read the Sentence. Say anything when you are ready");
    AssestmentData.suggestion.      push("Say anything when you are ready");
    AssestmentData.isRepeat.        push(false);
    AssestmentData.isHideQuestion.  push(false);
    AssestmentData.isHideSuggestion.push(false);
    AssestmentData.isAutoSpeak.     push(true);

    //###################################################################################################################
    //ADD Question for Visalat Part A. Reading
    let question = selectRandomElements(ReadingMatrix, 5);
    for(let i = 0; i < question.length; i++) {
        AssestmentData.question.  push(question[i]);
        AssestmentData.suggestion.push(`Read the question ${i+1} of 5`);
        AssestmentData.isRepeat.        push(false);
        AssestmentData.isHideQuestion.  push(false);
        AssestmentData.isHideSuggestion.push(false);
        AssestmentData.isAutoSpeak.     push(true);
    }

    AssestmentData.question.        push("Part Two: Repeat what you heard. Say anything when you are ready");
    AssestmentData.suggestion.      push("Say anything when you are ready");
    AssestmentData.isRepeat.        push(false);
    AssestmentData.isHideQuestion.  push(false);
    AssestmentData.isHideSuggestion.push(false);
    AssestmentData.isAutoSpeak.     push(true);

    //###################################################################################################################
    //Question for Visalat Part B. Repeat After Me
    question = selectRandomElements(SentenceToRepeat, 5);
    for(let i = 0; i < question.length; i++) {
        AssestmentData.question.  push( question[i] );
        AssestmentData.suggestion.push(`Repeat the sentence ${i+1} of 5`);
        AssestmentData.isRepeat.        push(true);
        AssestmentData.isHideQuestion.  push(true);
        AssestmentData.isHideSuggestion.push(false);
        AssestmentData.isAutoSpeak.     push(true);
    }

    AssestmentData.question.        push("Part Three: Rearrange the sentence. Say anything when you are ready");
    AssestmentData.suggestion.      push("Say anything when you are ready");
    AssestmentData.isRepeat.        push(false);
    AssestmentData.isHideQuestion.  push(false);
    AssestmentData.isHideSuggestion.push(false);
    AssestmentData.isAutoSpeak.     push(true);

    //###################################################################################################################
    //Question for Visalat Part C. Sentence Rumble
    question = selectRandomElements(SentenceToRumble, 5);
    for(let i = 0; i < question.length; i++) {
        const withPeriod  = addPeriodAfterTwoWords( question[i] );
        const jumbled     = randomize( withPeriod );
        AssestmentData.question.  push( jumbled );
        AssestmentData.suggestion.push(`Rearrange the sentence ${i+1} of 5`);
        AssestmentData.isRepeat.        push(true);
        AssestmentData.isHideQuestion.  push(true);
        AssestmentData.isHideSuggestion.push(false);
        AssestmentData.isAutoSpeak.     push(true);
    }

    //###################################################################################################################
    //Question for Visalat Part D. Story Retelling
    AssestmentData.question.        push("Part Four: Retell the story. Say anything when you are ready");
    AssestmentData.suggestion.      push("Say anything when you are ready");
    AssestmentData.isRepeat.        push(false);
    AssestmentData.isHideQuestion.  push(false);
    AssestmentData.isHideSuggestion.push(false);
    AssestmentData.isAutoSpeak.     push(true);

    question = selectRandomElements(RandomStory, 5);
    AssestmentData.question.        push(question[0]);
    AssestmentData.suggestion.      push("Retell the story");
    AssestmentData.isRepeat.        push(false);
    AssestmentData.isHideQuestion.  push(true);
    AssestmentData.isHideSuggestion.push(false);
    AssestmentData.isAutoSpeak.     push(true);

    return AssestmentData;
}

//###################################################################################################################
//###################################################################################################################
const ReadingMatrix = [
    "Would you like to join me for dinner tonight?",
    "The weather forecast predicts sunshine and clouds.",
    "I need to clean the house before guests arrive.",
    "Lets go for a walk in the park this afternoon.",
    "She always takes the bus to work in the mornings.",
    "My favorite color is blue, what's yours?",
    "He enjoys reading books in his free time.",
    "Its important to eat healthy and exercise regularly.",
    "We should plant flowers in the garden next weekend.",
    "Do you want to watch a movie together on Friday?",
    "I have a meeting at 9 o'clock tomorrow morning.",
    "The cat likes to sleep on the windowsill in the sun.",
    "She usually walks her dog in the park after work.",
    "He often listens to music while cooking dinner.",
    "The kids play games together in the backyard.",
    "We should organize a barbecue for the weekend.",
    "My phone battery is almost dead, I need to charge it.",
    "The traffic is always busy during rush hour.",
    "I enjoy taking long walks in nature.",
    "The book I'm reading is very interesting.",
    "Her favorite hobby is painting landscapes.",
    "I need to buy groceries for the week ahead.",
    "He takes the train to work every day.",
    "The bakery down the street sells delicious pastries.",
    "Lets go for a bike ride in the countryside.",
    "She wants to learn how to play the guitar.",
    "We should plan a beach trip for the summer.",
    "I am thinking of redecorating my living room.",
    "They like to go hiking in the mountains on weekends.",
    "He often visits his grandparents on Sundays.",
    "She enjoys watching movies with her friends.",
    "I have a dentist appointment next Monday.",
    "The restaurant downtown serves amazing food.",
    "We need to fix the leaky faucet in the bathroom.",
    "The school bus arrives at 7 every morning.",
    "She likes to read a book before going to bed.",
    "He wants to buy a new car this year.",
    "I am going to visit my family over the holidays.",
    "The museum exhibits paintings by famous artists.",
    "Lets go for a swim at the pool later.",
    "She learning how to speak Spanish.",
    "We should have a picnic in the park next weekend.",
    "I am going to start a new exercise routine.",
    "The coffee shop downtown makes great lattes.",
    "He enjoys going for runs in the morning.",
    "She wants to plant a vegetable garden in the backyard.",
    "We need to clean out the garage and organize it.",
    "I like to watch the sunset from my balcony.",
    "He's planning to take a trip to Europe next summer."
];

//const sentences = []. fill this array with a sentence that is commonly used in  a conversation.
//do not use contraction, make it 4 to 6 words.
const SentenceToRepeat = [
    "What time is the meeting?",
    "Where did you go yesterday?",
    "Why are you late again?",
    "Can you help me, please?",
    "Have you seen my keys?",
    "Do you want some coffee?",
    "Are you feeling better now?",
    "Where are we meeting tonight?",
    "What's your favorite movie genre?",
    "How was your weekend getaway?",
    "Did you finish the report yet?",
    "What are you doing this weekend?",
    "Would you like something to eat?",
    "Where did you learn to cook?",
    "Why did you change your hair?",
    "Can I borrow your umbrella?",
    "Have you read this book before?",
    "Do you have plans for tonight?",
    "Are you going on vacation soon?",
    "Where did you grow up?",
    "What's your favorite food?",
    "How was your day at work?",
    "Did you hear about the new job?",
    "Can I ask you a question?",
    "Have you met my friend Sarah?",
    "Do you need a ride home?",
    "Are you busy this weekend?",
    "Where did you get that shirt?",
    "What time does the movie start?",
    "Why are you looking so tired?",
    "Can I have a piece of cake?",
    "Have you ever been to Europe?",
    "Do you like to go hiking?",
    "Are you going to the party later?",
    "What's your favorite season?",
    "How do you like your coffee?",
    "Did you see the news yesterday?",
    "Can you pass me the salt, please?",
    "Have you been to this restaurant before?",
    "Do you want to go for a walk?",
    "Are you feeling nervous about the exam?",
    "What's your opinion on this matter?",
    "How long have you lived here?",
    "Did you watch the game last night?",
    "Can I have a moment of your time?",
    "Have you ever tried sushi?",
    "Do you have any siblings?",
    "Are you coming to the party?",
];

//prompt:
//const sentences = []. fill this javascript array with a random sentence that is commonly used words. 
//Do not make it like a sentence in a conversation. Do not make it poetic. do not use contraction, make it 6 words
const SentenceToRumble = [
    "The sun rises in the east",
    "Birds sing songs in the morning",
    "Cars drive slowly in rush hour",
    "The sky turns orange at sunset",
    "Children play games in the park",
    "Books line shelves in the library",
    "Coffee brews fresh in the morning",
    "Phones ring loudly in busy offices",
    "Rain falls softly on the ground",
    "The clock ticks steadily on walls",
    "Horses gallop swiftly across the field",
    "The river flows calmly under bridges",
    "Trees sway gently in the breeze",
    "Lunch breaks last thirty minutes exactly",
    "The oven bakes cookies golden brown",
    "Students study hard for their exams",
    "Snowflakes fall softly on rooftops overnight",
    "The train chugs steadily along tracks",
    "The dog barks loudly at strangers",
    "The fire crackles warmly in fireplace",
    "The moon shines brightly in darkness",
    "The cat sleeps peacefully on rug",
    "The computer hums quietly in corner",
    "The baby cries loudly for attention",
    "The birds chirp happily in trees",
    "The flowers bloom brightly in garden",
    "The fish swim gracefully in pond",
    "The wind blows softly through trees",
    "The door creaks loudly when opened",
];

const RandomStory = [
    "A group of old friends goes to a cabin for a weekend. Strange things happen, and they find out the cabin has a dark past. They must uncover its secrets to survive the weekend.",
    "A young woman gets a mysterious bookstore from her late uncle. While she organizes the shop, she finds a hidden section with magical books that bring stories to life. She must protect the bookstore from people who want to misuse its power.",
    "A struggling artist finds an ancient paintbrush that makes his drawings come to life. While his new creations bring him fame, they also attract danger from people who want the brush for themselves. He must decide whether to keep the brush or destroy it to keep the world safe.",
    "In a future where life is hard, a group of rebels finds a hidden archive of lost knowledge. As they work to restore the information, they must avoid the harsh government that wants to keep them quiet.",
    "A detective gets a mysterious package with clues to an old case. As he follows the clues, he uncovers a big conspiracy that goes to the highest levels of power.",
    "A young boy finds a hidden portal in his backyard that leads to a magical world. He must explore this new place and find a way back home before it's too late.",
    "An astronaut on a solo mission finds an alien object that changes how he sees reality. He must face his own sanity while trying to understand what the object is.",
    "A chef finds an ancient cookbook with magical recipes. As she tries the dishes, she realizes that each meal can change lives.",
    "A retired superhero is called back into action when a new villain threatens the city. He must face his past and train a new group of heroes to deal with the coming danger.",
    "A young woman discovers an old diary in her attic that reveals her family's hidden history. As she learns the truth, she finds out her ancestors were part of a centuries-old mystery.",
    "In a small town, strange things happen that make people think they are being watched. A group of friends decides to investigate and finds a hidden society living among them.",
    "A musician finds a mysterious vinyl record that plays songs from the future. As he becomes famous, he must deal with the consequences of knowing what will happen next.",
    "A group of strangers is invited to a fancy mansion for a weekend retreat. As the host reveals dark secrets, they realize they are part of a dangerous game of survival.",
    "In a world where dreams can be shared, a dream architect creates exciting experiences for clients. But when a dream goes wrong, she must navigate the blurry lines between reality and imagination.",
    "A young girl becomes friends with a dragon in her backyard. Together, they go on a quest to save their town from an ancient curse that could destroy everything they love.",
    "A historian finds a hidden map that leads to a lost civilization. As she goes on her journey, she must face ancient guardians who want to protect their secrets.",
    "A hacker finds a government conspiracy while looking into a cybercrime. As she digs deeper, she becomes a target and must use her skills to reveal the truth.",
    "A retired spy is pulled back into the world of spying when a former colleague goes missing. He must navigate a web of lies to uncover the truth about the disappearance.",
    "A young inventor creates a device that lets people talk to animals. As she learns their secrets, she realizes that the animal kingdom holds the key to saving the environment.",
    "In a world after a disaster, a scavenger finds a hidden bunker filled with old technology. He must decide whether to share this knowledge or keep it for himself.",
    "A scientist invents a machine that can read people's memories. When the machine is stolen, she teams up with a detective to find it. They uncover a conspiracy that wants to use the machine for bad purposes.",
    "Two rival chefs must work together when their restaurant owners decide to merge their businesses. As they clash over recipes and cooking styles, they start to realize they have more in common than they thought. Together, they create a menu that impresses the critics and saves their careers.",
    "A firefighter and a paramedic are thrown together during a series of mysterious emergencies in the city. As they work to save lives, they uncover clues pointing to a dangerous plot. Together, they must stop the disaster before it's too late.",
    "A single mom moves to a small town and finds out her new house is haunted by a friendly ghost. The ghost helps her find a hidden family treasure that could change her and her son's lives forever. Along the way, she finds love with the town's charming historian.",
    "A down-on-his-luck private detective gets hired to find a missing heiress. The case takes him through a web of lies and danger. As he gets closer to the truth, he realizes the girl is closer than he thinks, and she holds the key to solving an old mystery.",
    "A tech-savvy teenager hacks into a government database and finds evidence of a big cover-up. With his friends' help, he goes on the run to reveal the truth. They must stay ahead of the agents trying to silence them.",
    "A baker in a small coastal town finds an old recipe book with magical properties. As she bakes, she realizes the recipes can make people's wishes come true. She must decide how to use the book's power while keeping it secret from those who would misuse it.",
    "An architect wins a big project to design a futuristic city. As he works on the plans, he starts getting messages from his future self, warning him of dangers to come. He must use these hints to ensure the city's success and avoid disaster.",
    "A washed-up rock star gets a second chance when a young music producer finds his old demo tapes. As they work together to revive his career, they face challenges from the past and present. Their collaboration leads to a surprising comeback and a hit album.",
    "A librarian finds an ancient map hidden in an old book and goes on an adventure to find a long-lost treasure. Along the way, she teams up with a rogue archaeologist. Together, they navigate dangerous terrain and avoid rival treasure hunters.",
    "A quirky inventor creates a robot to help with chores. When the robot develops its own personality, it starts to change the lives of everyone in the inventor's apartment building. They must learn to live with their new robotic friend while keeping it a secret from the world.",
    "A former soldier with PTSD finds comfort in training a service dog. Together, they uncover a plot to harm the community. With the dog's help, he finds the strength to protect his town and heal his own wounds.",
];

//Old version with harder words
// const RandomStory = [
//     "A group of old friends reunites for a weekend getaway in a remote cabin. Strange things start happening, and they realize the cabin has a dark history. They must uncover its secrets to survive the weekend.",
//     "A young woman inherits a mysterious bookstore from her late uncle. As she organizes the shop, she discovers a hidden section filled with magical books that bring stories to life. She must protect the bookstore from those who want to exploit its power.",
//     "A struggling artist finds an ancient paintbrush that brings his drawings to life. While his new creations bring him fame, they also attract danger from those who want the brush for themselves. He must decide whether to keep the brush or destroy it to protect the world.",
//     "In a dystopian future, a group of rebels discovers a hidden archive of lost knowledge. As they work to restore the information, they must evade the oppressive regime that seeks to keep them silent.",
//     "A detective receives a mysterious package containing clues to a long-forgotten case. As he follows the trail, he uncovers a conspiracy that reaches into the highest levels of power.",
//     "A young boy discovers a hidden portal in his backyard that leads to a fantastical world. He must navigate this new realm and find a way back home before it's too late.",
//     "An astronaut on a solo mission encounters an alien artifact that alters his perception of reality. He must confront his own sanity while trying to understand the artifact's purpose.",
//     "A chef discovers an ancient cookbook that contains recipes with magical properties. As she experiments with the dishes, she realizes that each meal has the power to change lives.",
//     "A retired superhero is drawn back into action when a new villain threatens the city. He must confront his past and train a new generation of heroes to face the impending danger.",
//     "A young woman finds an old diary in her attic that reveals her family's hidden history. As she uncovers the truth, she realizes her ancestors were involved in a centuries-old mystery.",
//     "In a small town, a series of strange occurrences leads the residents to believe they are being watched. A group of friends decides to investigate and discovers a hidden society living among them.",
//     "A musician finds a mysterious vinyl record that plays songs from the future. As he gains fame, he must grapple with the consequences of knowing what lies ahead.",
//     "A group of strangers is invited to a lavish mansion for a weekend retreat. As the host reveals dark secrets, they realize they are part of a twisted game of survival.",
//     "In a world where dreams can be shared, a dream architect creates immersive experiences for clients. But when a dream goes wrong, she must navigate the blurred lines between reality and imagination.",
//     "A young girl befriends a dragon in her backyard. Together, they embark on a quest to save their town from an ancient curse that threatens to destroy everything they love.",
//     "A historian discovers a hidden map that leads to a lost civilization. As she embarks on her journey, she must face ancient guardians determined to protect their secrets.",
//     "A hacker stumbles upon a government conspiracy while investigating a cybercrime. As she digs deeper, she becomes a target and must use her skills to expose the truth.",
//     "A retired spy is pulled back into the world of espionage when a former colleague goes missing. He must navigate a web of deception to uncover the truth behind the disappearance.",
//     "A young inventor creates a device that allows people to communicate with animals. As she learns their secrets, she realizes that the animal kingdom holds the key to saving the environment.",
//     "In a post-apocalyptic world, a scavenger discovers a hidden bunker filled with technology from the past. He must decide whether to share this knowledge or keep it for himself.",
//     "A scientist invents a machine that can read people's memories. When the device is stolen, she teams up with a detective to track it down. They uncover a conspiracy that threatens to use the machine for sinister purposes.",
//     "Two rival chefs must work together when their restaurant owners decide to merge their businesses. As they clash over recipes and cooking styles, they start to realize they have more in common than they thought. Together, they create a menu that wows the critics and saves their careers.",
//     "A firefighter and a paramedic are thrown together during a series of mysterious citywide emergencies. As they work to save lives, they uncover clues pointing to a dangerous plot. Together, they must stop the disaster before it's too late.",
//     "A single mom moves to a small town and discovers her new house is haunted by a friendly ghost. The ghost helps her uncover a hidden family treasure that could change her and her son's lives forever. Along the way, she finds love with the town's charming historian.",
//     "A down-on-his-luck private detective gets hired to find a missing heiress. The case takes him through a web of lies, deceit, and danger. As he gets closer to the truth, he realizes the girl is closer than he thinks, and she holds the key to solving a decades-old mystery.",
//     "A tech-savvy teenager hacks into a government database and finds evidence of a massive cover-up. With the help of his friends, he goes on the run to expose the truth. They must stay one step ahead of the agents trying to silence them.",
//     "A baker in a small coastal town discovers an old recipe book with magical properties. As she bakes, she realizes the recipes can bring people's wishes to life. She must decide how to use the book's power while keeping it a secret from those who would misuse it.",
//     "An architect wins a prestigious project to design a futuristic city. As he works on the plans, he starts receiving messages from his future self, warning him of impending dangers. He must use these cryptic hints to ensure the city's success and prevent a disaster.",
//     "A washed-up rock star gets a second chance when a young music producer discovers his old demo tapes. As they work together to revive his career, they face challenges from the past and present. Their collaboration leads to an unexpected comeback and a hit album.",
//     "A librarian finds an ancient map hidden in an old book and sets out on an adventure to find a long-lost treasure. Along the way, she teams up with a rogue archaeologist. Together, they navigate treacherous terrain and evade rival treasure hunters.",
//     "A quirky inventor creates a robot designed to help with household chores. When the robot develops a personality of its own, it begins to change the lives of everyone in the inventor's apartment building. They must learn to live with their new robotic friend while keeping it a secret from the world.",
//     "A former soldier suffering from PTSD finds solace in training a service dog. Together, they uncover a plot to harm the community. With the dog's help, he finds the strength to protect his town and heal his own wounds.",
// ]
