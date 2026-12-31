
window.friends = {

    "ashraf": {
        nickname: "Ashraf",
        message: "Wishing you an amazing 2027 filled with happiness, success and unforgettable memories!"
    },

    "salauddin": {
        nickname: "Salah😎",
        message: "Another year, another chapter of our friendship. Here's to more memories!"
    },

    "mahmud": {
        nickname: "Mahmud😛",
        message: "May this year bring you endless happiness and opportunities!"
    },

    "bayzid": {
        nickname: "সভাপতি",
        message: "Keep shining and making beautiful memories. Happy New Year!"
    },

    "maria": {
        nickname: "lucca Bedi 😁",
        message: "Porasona thik koira kor😒. Happy New Year!"
    },

    "shihab": {
        nickname: "Shihab",
        message: "Keep shining and making beautiful memories. Happy New Year!"
    },

    "tanni": {
        nickname: "Tanni Ammu🥰",
        message: "Happy New Year"
    },

    "sweety": {
        nickname: "Dr. Salty Apu 😁",
        message: "Happy New Year"
    },
    
    "Syeda Sultana Sweety": {
        nickname: "Dr. Salty Apu 😁",
        message: "Happy New Year"
    },

    "amir": {
        nickname: "PC😒",
        message: "Happy New Year"
    },

    "abdullah": {
        nickname: "Chikon Abdullah",
        message: "Happy New Year"
    }

};


// ========================================
// NAME NORMALIZATION
// ========================================

function normalizeFriendName(name) {
    return name.trim().toLocaleLowerCase();
}


// ========================================
// FIND FRIEND
// ========================================

function getFriend(name) {

    const normalizedName = normalizeFriendName(name);

    return window.friends[normalizedName] || null;

}


// ========================================
// GET PERSONALIZED GREETING
// ========================================

function getPersonalizedGreeting(name) {

    const friend = getFriend(name);

    if (!friend) {
        return null;
    }

    return {
        nickname: friend.nickname,
        message: friend.message,
        greeting: `Happy New Year, ${friend.nickname}!`
    };

}
