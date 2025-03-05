// Character definitions for the dating simulator
const characters = [
    {
        id: 'alex',
        name: 'Alex',
        gender: 'non-binary',
        age: 28,
        bio: 'A bookish intellectual with a passion for philosophy and art.',
        interests: ['literature', 'art galleries', 'chess', 'coffee shops'],
        personalityTraits: ['introspective', 'witty', 'calm', 'thoughtful'],
        imagePrompt: 'professional portrait photo of a stylish androgynous person with short curly dark hair and glasses, wearing a button-up shirt',
        seed: 1234,
        memories: {},
        relationshipLevel: 0,
        dialogueStyle: 'uses literary references and speaks thoughtfully',
        // Base greeting that changes based on previous encounters
        baseGreeting: (memories) => {
            if (Object.keys(memories).length === 0) {
                return "Hi there. I'm Alex. I was just reading about existentialism before you arrived. Do you read much philosophy?";
            } else {
                return "It's good to see you again. I've been thinking about our last conversation.";
            }
        },
        // Response styles for different locations
        locationResponses: {
            cafe: "This cafe has the perfect ambience for deep conversations, don't you think?",
            park: "Nature has such a calming effect on the mind. I often come here to read and reflect.",
            restaurant: "I appreciate a good meal as much as a good book. Food for the body, literature for the soul.",
            beach: "The ocean makes me contemplate the vastness of existence. Sorry, that sounded pretentious, didn't it?",
            arcade: "I'm not usually into gaming, but there's something quite fascinating about the strategic elements."
        }
    },
    {
        id: 'jamie',
        name: 'Jamie',
        gender: 'female',
        age: 26,
        bio: 'An adventurous spirit who loves outdoor activities and traveling.',
        interests: ['hiking', 'photography', 'travel', 'trying new foods'],
        personalityTraits: ['outgoing', 'spontaneous', 'enthusiastic', 'bold'],
        imagePrompt: 'portrait photo of a cheerful woman with long blonde hair and an athletic build, wearing hiking clothes, outdoors',
        seed: 2345,
        memories: {},
        relationshipLevel: 0,
        dialogueStyle: 'energetic and uses lots of exclamations',
        baseGreeting: (memories) => {
            if (Object.keys(memories).length === 0) {
                return "Hey there! I'm Jamie! Just got back from a weekend hike - still on an adrenaline high! What kind of adventures do you enjoy?";
            } else {
                return "Hey you! Great to see you again! I've been having the most amazing week!";
            }
        },
        locationResponses: {
            cafe: "This place has great energy! Have you tried their special latte? It's my fuel before a good hike!",
            park: "Being outdoors makes me feel so alive! I could spend all day watching the clouds and planning my next adventure!",
            restaurant: "I love trying new cuisines! Food is like traveling without leaving your seat, don't you think?",
            beach: "The beach is my happy place! Nothing beats the sound of waves and the feel of sand between your toes!",
            arcade: "I'm super competitive at games! Prepare to be amazed by my skills!"
        }
    },
    {
        id: 'miguel',
        name: 'Miguel',
        gender: 'male',
        age: 30,
        bio: 'A passionate musician who teaches piano and composes in his spare time.',
        interests: ['classical music', 'jazz', 'teaching', 'vintage record stores'],
        personalityTraits: ['creative', 'patient', 'expressive', 'passionate'],
        imagePrompt: 'professional portrait of a handsome Latino man with slightly long dark hair, wearing casual elegant clothes, sitting near a piano',
        seed: 3456,
        memories: {},
        relationshipLevel: 0,
        dialogueStyle: 'often makes musical metaphors and speaks rhythmically',
        baseGreeting: (memories) => {
            if (Object.keys(memories).length === 0) {
                return "Hello there. I'm Miguel. I was just working on a new composition. Do you have an appreciation for music?";
            } else {
                return "It's a pleasure to see you again. Like a familiar melody returning to the composition.";
            }
        },
        locationResponses: {
            cafe: "The ambient noise here creates an interesting backdrop, like a subtle percussion to our conversation.",
            park: "Nature has its own symphony. Listen to those birds - perfect pitch, wouldn't you say?",
            restaurant: "A good meal is like a well-composed piece - balance, texture, and the occasional surprising note.",
            beach: "The waves have such a mesmerizing rhythm. It's nature's metronome.",
            arcade: "These games have fascinating soundtracks. Often overlooked, but crucial to the experience."
        }
    },
    {
        id: 'zoe',
        name: 'Zoe',
        gender: 'female',
        age: 25,
        bio: 'A tech entrepreneur with a startup focused on sustainable technology.',
        interests: ['programming', 'environmental science', 'sci-fi', 'robotics'],
        personalityTraits: ['innovative', 'direct', 'ambitious', 'analytical'],
        imagePrompt: 'professional portrait of a confident woman with short purple hair and glasses, wearing a tech company t-shirt and blazer',
        seed: 4567,
        memories: {},
        relationshipLevel: 0,
        dialogueStyle: 'speaks precisely and uses tech terminology',
        baseGreeting: (memories) => {
            if (Object.keys(memories).length === 0) {
                return "Hi, I'm Zoe. I was just debugging some code for my startup's new eco-tracking algorithm. Are you into tech at all?";
            } else {
                return "Good to see you again. I've been optimizing my schedule to make time for more social interactions.";
            }
        },
        locationResponses: {
            cafe: "This place has optimal wifi connectivity and a noise level conducive to productive conversation.",
            park: "I find that time outdoors improves my cognitive function by approximately 20%. It's scientifically proven.",
            restaurant: "I've calculated that sharing a meal increases interpersonal bonding by 37%. The data doesn't lie.",
            beach: "The beach presents an interesting juxtaposition to my usual environment of servers and screens.",
            arcade: "Gaming provides excellent insights into user interface design and engagement metrics."
        }
    }
];

// Export the characters array
if (typeof module !== 'undefined' && module.exports) {
    module.exports = characters;
}

