// Global variables
let currentCharacter = null;
let currentLocation = null;
let conversationHistory = [];
import { marked } from 'marked';

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const mainScreen = document.getElementById('main-screen');
const dateScreen = document.getElementById('date-screen');
const characterSelection = document.getElementById('character-selection');
const characterImage = document.getElementById('character-image');
const characterName = document.getElementById('character-name');
const locationImage = document.getElementById('location-image');
const locationName = document.getElementById('location-name');
const dialogueText = document.getElementById('dialogue-text');
const dialogueOptions = document.getElementById('dialogue-options');
const locationOptions = document.getElementById('location-options');
const locationButtons = document.getElementById('location-buttons');
const changeLocationBtn = document.getElementById('change-location');
const endDateBtn = document.getElementById('end-date');
const backToDialogueBtn = document.getElementById('back-to-dialogue');

// Initialize the app
async function initApp() {
    try {
        // Preload character images
        await Promise.all(characters.map(async (character) => {
            character.image = await generateImage(character.imagePrompt, character.seed);
        }));
        
        // Preload location images
        await Promise.all(locations.map(async (location) => {
            location.image = await generateImage(location.imagePrompt, location.seed);
        }));
        
        // Display character selection
        displayCharacterSelection();
        
        // Hide loading screen
        loadingScreen.classList.add('hidden');
        mainScreen.classList.remove('hidden');
    } catch (error) {
        console.error('Error initializing app:', error);
        dialogueText.textContent = "There was an error loading the game. Please refresh the page.";
    }
}

// Generate an image using the AI image generation
async function generateImage(prompt, seed = Math.floor(Math.random() * 10000)) {
    try {
        const result = await websim.imageGen({
            prompt: prompt,
            seed: seed
        });
        return result.url;
    } catch (error) {
        console.error('Error generating image:', error);
        // Return a placeholder image URL
        return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="%23f0f0f0"/><text x="50%" y="50%" font-family="Arial" font-size="14" text-anchor="middle" fill="%23999">Image unavailable</text></svg>';
    }
}

// Display the character selection screen
function displayCharacterSelection() {
    characterSelection.innerHTML = '';
    
    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <div class="character-info">
                <h3>${character.name}</h3>
                <p>${character.bio}</p>
            </div>
        `;
        
        card.addEventListener('click', () => selectCharacter(character));
        characterSelection.appendChild(card);
    });
}

// Handle character selection
function selectCharacter(character) {
    currentCharacter = character;
    
    // Select a default location (cafe)
    currentLocation = locations.find(loc => loc.id === 'cafe');
    
    // Start the date
    startDate();
}

// Start the date with the selected character and location
async function startDate() {
    // Update UI
    mainScreen.classList.add('hidden');
    dateScreen.classList.remove('hidden');
    
    // Set character and location images
    characterImage.src = currentCharacter.image;
    locationImage.src = currentLocation.image;
    
    // Set names
    characterName.textContent = currentCharacter.name;
    locationName.textContent = currentLocation.name;
    
    // Reset conversation history for this interaction
    conversationHistory = [];
    
    // Generate initial greeting based on memories
    const greeting = currentCharacter.baseGreeting(currentCharacter.memories);
    await updateDialogue(greeting);
    
    // Generate first conversation options
    await generateDialogueOptions();
    
    // Set up location selection
    populateLocationOptions();
    
    // Set up event listeners
    changeLocationBtn.addEventListener('click', toggleLocationSelection);
    backToDialogueBtn.addEventListener('click', toggleLocationSelection);
    endDateBtn.addEventListener('click', endDate);
}

// Update the dialogue text
async function updateDialogue(text) {
    // Use marked to parse any markdown in the text
    dialogueText.innerHTML = marked.parse(text);
    
    // Add to conversation history
    conversationHistory.push({
        role: "assistant",
        content: text
    });
}

// Generate dialogue options using the LLM
async function generateDialogueOptions() {
    dialogueOptions.innerHTML = '';
    
    try {
        // Create a context for the LLM based on the character and previous conversation
        const context = {
            characterName: currentCharacter.name,
            characterPersonality: currentCharacter.personalityTraits.join(', '),
            dialogueStyle: currentCharacter.dialogueStyle,
            interests: currentCharacter.interests.join(', '),
            currentLocation: currentLocation.name,
            locationAmbience: currentLocation.ambience,
            locationActivities: currentLocation.activities.join(', '),
            relationshipLevel: currentCharacter.relationshipLevel,
            memories: JSON.stringify(currentCharacter.memories)
        };
        
        const prompt = `
You are helping generate dialogue options for a dating simulator game.
Based on the current context and conversation history, generate 3-4 dialogue options that the player could say to ${context.characterName}.

Character details:
- Name: ${context.characterName}
- Personality: ${context.characterPersonality}
- Dialogue style: ${context.dialogueStyle}
- Interests: ${context.interests}
- Current relationship level: ${context.relationshipLevel} (0-10 scale)

Current location: ${context.currentLocation}
- Ambience: ${context.locationAmbience}
- Possible activities: ${context.locationActivities}

Character's memories and past interactions: ${context.memories}

The options should:
1. Feel natural in the current conversation
2. Include a mix of questions, comments, and topic changes
3. Reflect the current location and potential activities there
4. Vary in tone from casual to flirty depending on relationship level
5. Reference previous conversations if they exist

Respond ONLY with JSON in this exact format with no other text:
[
  {"text": "First dialogue option text"},
  {"text": "Second dialogue option text"},
  {"text": "Third dialogue option text"},
  {"text": "Fourth dialogue option text (optional)"}
]
`;

        // Get dialogue options from the LLM
        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: prompt
                },
                ...conversationHistory
            ],
            json: true
        });
        
        const options = JSON.parse(completion.content);
        
        // Create buttons for each option
        options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'dialogue-option';
            button.textContent = option.text;
            
            button.addEventListener('click', () => handleDialogueSelection(option.text));
            
            dialogueOptions.appendChild(button);
        });
    } catch (error) {
        console.error('Error generating dialogue options:', error);
        // Fallback options if LLM fails
        const fallbackOptions = [
            "Tell me more about yourself.",
            "Do you come here often?",
            "What do you think about this place?",
            "I'm enjoying our time together."
        ];
        
        fallbackOptions.forEach(option => {
            const button = document.createElement('button');
            button.className = 'dialogue-option';
            button.textContent = option;
            
            button.addEventListener('click', () => handleDialogueSelection(option));
            
            dialogueOptions.appendChild(button);
        });
    }
}

// Handle when the user selects a dialogue option
async function handleDialogueSelection(selectedText) {
    // Add user's selection to conversation history
    conversationHistory.push({
        role: "user",
        content: selectedText
    });
    
    // Generate character's response
    await generateCharacterResponse(selectedText);
    
    // Update dialogue options
    await generateDialogueOptions();
}

// Generate the character's response using the LLM
async function generateCharacterResponse(userText) {
    try {
        // Create a context for the character's response
        const context = {
            characterName: currentCharacter.name,
            characterPersonality: currentCharacter.personalityTraits.join(', '),
            dialogueStyle: currentCharacter.dialogueStyle,
            interests: currentCharacter.interests.join(', '),
            currentLocation: currentLocation.name,
            locationResponse: currentCharacter.locationResponses[currentLocation.id] || "",
            relationshipLevel: currentCharacter.relationshipLevel,
            memories: JSON.stringify(currentCharacter.memories)
        };
        
        const systemPrompt = `
You are ${context.characterName} in a dating simulator. Respond to the user's message as this character would.

Character details:
- Personality: ${context.characterPersonality}
- Dialogue style: ${context.dialogueStyle}
- Interests: ${context.interests}
- Current relationship level: ${context.relationshipLevel} (0-10 scale)

Current location: ${context.currentLocation}
Typical response to this location: "${context.locationResponse}"

Character's memories and past interactions: ${context.memories}

Guidelines:
1. Stay in character at all times
2. Keep responses conversational and relatively brief (1-3 sentences)
3. Show interest in the user but remain true to your personality
4. Occasionally reference the current location or activities possible there
5. If appropriate, reference previous conversations from memories
6. If the user says something particularly meaningful, form a new memory about it

Respond as ${context.characterName} would, with your unique personality and speech patterns.
`;

        // Get character response from the LLM
        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                ...conversationHistory
            ]
        });
        
        const response = completion.content;
        
        // Check if we should form a new memory
        if (conversationHistory.length > 3) {
            await formNewMemory(userText, response);
        }
        
        // Update the relationship level based on the interaction
        updateRelationshipLevel(userText, response);
        
        // Update the dialogue with the character's response
        await updateDialogue(response);
    } catch (error) {
        console.error('Error generating character response:', error);
        // Fallback response
        const fallbackResponse = `${currentCharacter.name}: I'm sorry, I got distracted for a moment. What were you saying?`;
        await updateDialogue(fallbackResponse);
    }
}

// Form a new memory about the conversation if appropriate
async function formNewMemory(userText, characterResponse) {
    try {
        const memoryPrompt = `
Based on this exchange in a dating simulator:

User: "${userText}"
${currentCharacter.name}: "${characterResponse}"

Determine if this exchange contains something worth remembering for future conversations.
If yes, create a short memory about it. If no, return an empty string.

A good memory is about:
- Personal details the user shared
- Preferences or opinions they expressed
- Meaningful interactions or emotions
- Promises or future plans mentioned

Respond with ONLY a JSON object in this format with no other text:
{"memory": "brief description of what to remember" }

If nothing worth remembering, use:
{"memory": "" }
`;

        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: memoryPrompt
                }
            ],
            json: true
        });
        
        const result = JSON.parse(completion.content);
        
        if (result.memory && result.memory.trim() !== '') {
            // Add this as a new memory
            const memoryKey = `memory_${Object.keys(currentCharacter.memories).length + 1}`;
            currentCharacter.memories[memoryKey] = {
                text: result.memory,
                location: currentLocation.name,
                date: new Date().toISOString()
            };
            console.log(`New memory formed: ${result.memory}`);
        }
    } catch (error) {
        console.error('Error forming memory:', error);
    }
}

// Update the relationship level based on the interaction
function updateRelationshipLevel(userText, characterResponse) {
    // Very simple algorithm - could be more sophisticated
    const keywords = {
        positive: ['like', 'enjoy', 'happy', 'fun', 'great', 'wonderful', 'beautiful', 'interesting', 'smart'],
        negative: ['boring', 'tired', 'dislike', 'hate', 'annoying', 'bad', 'sorry', 'wrong']
    };
    
    let change = 0;
    
    // Check user text for keywords
    const userTextLower = userText.toLowerCase();
    keywords.positive.forEach(word => {
        if (userTextLower.includes(word)) change += 0.1;
    });
    
    keywords.negative.forEach(word => {
        if (userTextLower.includes(word)) change -= 0.1;
    });
    
    // Add a small increase just for continuing the conversation
    change += 0.05;
    
    // Update relationship level, keeping it between 0-10
    currentCharacter.relationshipLevel = Math.max(0, Math.min(10, currentCharacter.relationshipLevel + change));
    console.log(`Relationship level with ${currentCharacter.name}: ${currentCharacter.relationshipLevel.toFixed(2)}`);
}

// Populate the location options
function populateLocationOptions() {
    locationButtons.innerHTML = '';
    
    locations.forEach(location => {
        if (location.id !== currentLocation.id) {
            const button = document.createElement('button');
            button.className = 'location-button';
            button.textContent = location.name;
            
            button.addEventListener('click', () => changeLocation(location));
            
            locationButtons.appendChild(button);
        }
    });
}

// Toggle between dialogue and location selection
function toggleLocationSelection() {
    const dialogueOptionsContainer = document.getElementById('dialogue-options');
    
    if (locationOptions.classList.contains('hidden')) {
        dialogueOptionsContainer.classList.add('hidden');
        locationOptions.classList.remove('hidden');
    } else {
        dialogueOptionsContainer.classList.remove('hidden');
        locationOptions.classList.add('hidden');
    }
}

// Change to a new location
async function changeLocation(newLocation) {
    currentLocation = newLocation;
    
    // Update location image and name
    locationImage.src = currentLocation.image;
    locationName.textContent = currentLocation.name;
    
    // Hide location selection
    toggleLocationSelection();
    
    // Get character's reaction to the new location
    const locationReaction = currentCharacter.locationResponses[currentLocation.id] || 
        `This is a nice change of scenery. What do you think of ${currentLocation.name}?`;
    
    // Update dialogue with location reaction
    await updateDialogue(locationReaction);
    
    // Generate new dialogue options
    await generateDialogueOptions();
}

// End the current date and return to character selection
function endDate() {
    // Save any memories formed during this date
    
    // Return to main screen
    dateScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');
    
    // Reset conversation history
    conversationHistory = [];
}

// Handle image loading errors by generating a new image
function handleImageError(image, promptSource, seedSource) {
    image.onerror = async function() {
        const prompt = typeof promptSource === 'function' ? promptSource() : promptSource;
        const seed = typeof seedSource === 'function' ? seedSource() : seedSource;
        
        try {
            const newImageUrl = await generateImage(prompt, seed);
            image.src = newImageUrl;
        } catch (error) {
            console.error('Error regenerating image:', error);
            // Set to SVG fallback
            image.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="%23f0f0f0"/><text x="50%" y="50%" font-family="Arial" font-size="14" text-anchor="middle" fill="%23999">Image unavailable</text></svg>';
        }
    };
}

// Set up error handlers for images
characterImage.onerror = () => handleImageError(
    characterImage, 
    () => currentCharacter.imagePrompt, 
    () => currentCharacter.seed
);

locationImage.onerror = () => handleImageError(
    locationImage, 
    () => currentLocation.imagePrompt, 
    () => currentLocation.seed
);

// Initialize the app when the page loads
window.addEventListener('DOMContentLoaded', initApp);

