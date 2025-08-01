export interface ConvosationSampleData {
    who:  'Tom' | 'Ashley';
    text:  string;
    file: string;
}

export interface Convo {
    conversation: ConvosationSampleData[];
}

//note: in Unrealspeech the AI engine name is "Jasper" and the female is "Melody"
const Convos :Convo[] =  [
    { conversation: [
        {
            who: 'Tom',
            text: 'Hey Ashley, have you ever thought about switching back to a flip phone instead of using a smartphone all the time? I feel like life would be so much simpler without all the distractions.',
            file: '/assets/convo1/tom1.mp3'
        },
        {
            who:  'Ashley',
            text: 'A flip phone? I don’t know, that sounds kind of extreme. I mean, sure, social media and notifications can be annoying, but I rely on my phone for so many things, like maps, music, and even just looking up random stuff throughout the day.',
            file: '/assets/convo1/ashley1.mp3'
        },
        {
            who:  'Tom',
            text: 'Yeah, I get that. But think about how much time we waste just scrolling through apps without even realizing it. If we only had a basic phone, we’d probably be more present in the moment instead of always looking at a screen.',
            file: '/assets/convo1/tom2.mp3'
        },
        {
            who: 'Ashley',
            text: 'That’s true, I’ve definitely caught myself mindlessly scrolling when I could be doing something more productive. But at the same time, I like having the option to check things instantly. Plus, I’d probably get lost without GPS!',
            file: '/assets/convo1/ashley2.mp3'
        },
        {
            who: 'Tom',
            text: 'That’s a good point. I guess the real problem isn’t the phone itself but how we use it. Maybe instead of ditching smartphones completely, we just need to set better limits—like turning off notifications or setting time limits for social media.',
            file: '/assets/convo1/tom3.mp3'
        },
        {
            who: 'Ashley',
            text: 'Now that actually sounds like a good idea. I could probably use a little more self-control when it comes to my screen time. Maybe I’ll start small and just put my phone away for an hour each evening and see how it goes.',
            file: '/assets/convo1/ashley3.mp3'
        },
        {
            who: 'Tom',
            text: 'That’s a solid plan! I might try that too. Who knows? Maybe we’ll realize we don’t need to check our phones as much as we think.',
            file: '/assets/convo1/tom4.mp3'
        },
        {
            who: 'Ashley',
            text: 'Yeah, and if it works, we can challenge ourselves to go even longer without checking. But let’s be real, I’m definitely keeping my GPS.',
            file: '/assets/convo1/ashley4.mp3'
        },
        {
            who: 'Tom',
            text: 'Haha, fair enough. I don’t think I’m ready to go back to paper maps either!',
            file: '/assets/convo1/tom5.mp3'
        }
    ]},

    // { conversation: [
    //     {
    //         who: 'Ashley',
    //         text: 'Hey Tom, have you ever thought about how much time we actually spend on our phones every day? I feel like I blink, and suddenly an hour is gone just scrolling.'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Oh yeah, it happens to me all the time. I open my phone just to check one thing, and next thing I know, I’m watching random videos about cooking techniques I’ll never use.'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'Exactly! And then I tell myself I’ll stop after one more video, but that turns into ten more, and suddenly I forgot what I even picked up my phone for in the first place.'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'It’s wild how addictive it is. I’ve been thinking about setting screen time limits, but I always end up ignoring them when the notification pops up.'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'Same! I tried putting my phone on "Do Not Disturb," but then I get curious and check it anyway. Maybe we need a better strategy to actually use our time wisely.'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Yeah, like maybe setting a specific time each day where we completely put our phones away—no notifications, no checking, just doing something else.'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'That might actually work. I could use that time to read or even just go for a walk without feeling glued to a screen.'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Exactly! And if we really need to check something important, we could do it after that time is up instead of constantly picking up our phones out of habit.'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'Alright, I’m in. Let’s try it for a few days and see if it makes a difference. But if I start missing out on memes, I’m blaming you!'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Haha, deal! But who knows? Maybe we’ll be too busy actually enjoying life to even notice.'
    //     }
    // ]},

    // { conversation: [
    //     {
    //         who: 'Ashley',
    //         text: 'Hey Tom, if you could live in any time period, past or future, which one would you pick?'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Ooh, that’s a tough one. I think I’d go back to the 1980s. The music was great, no social media distractions, and arcades were everywhere.'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'That actually sounds pretty fun! I could totally see you rocking a leather jacket and blasting 80s rock on a cassette player.'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Haha, exactly! But what about you? Would you go to the past or jump into the future?'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'I think I’d go to the future, like maybe 100 years ahead, just to see how much technology has changed. Flying cars, AI robots—sounds exciting!'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'That does sound cool, but what if the future is super boring? Like, what if everything is just automated and there’s nothing left to do?'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'Hmm, good point. I wouldn’t want to end up in some weird dystopian future where everything is controlled by robots.'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Yeah, imagine asking a robot for coffee and it just tells you, "You have exceeded your daily caffeine limit." No thanks!'
    //     },
    //     {
    //         who: 'Ashley',
    //         text: 'Haha! Okay, maybe I’ll reconsider. Maybe the 90s would be nice—simpler times, great cartoons, and no internet arguments!'
    //     },
    //     {
    //         who: 'Tom',
    //         text: 'Now that’s a solid choice! Plus, you wouldn’t have to worry about robots judging your coffee habits.'
    //     }
    // ]}
]

export default function GetConvo() :ConvosationSampleData[] {
    return Convos[Math.floor(Math.random() * Convos.length)].conversation;
}
