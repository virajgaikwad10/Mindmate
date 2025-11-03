// script.js

// A list of motivational quotes
const quotes = [
  "You are stronger than you think 💪",
  "Every day is a fresh start 🌅",
  "Don’t give up — your future self will thank you 💫",
  "You’re doing better than you believe 🌻",
  "Keep going, the best is yet to come 🚀",
  "Your mind is your greatest power 🧠",
  "Progress, not perfection 🌈"
];
// Function to show response based on mood
function showMoodResponse(mood) {
  const moodMessages = {
    happy: "That's awesome! Keep spreading your good vibes 😄",
    sad: "It’s okay to feel sad sometimes 💙. Try journaling or listening to calming music.",
    stressed: "Take a deep breath 🌿. You’re doing your best, and that’s enough.",
    angry: "Pause. Breathe. Maybe a short walk can help clear your mind ☁️",
    tired: "Rest is productive too 😴. Take a break — you deserve it."
  };

  document.getElementById("moodResponse").innerText = moodMessages[mood];
}
// Function to suggest music based on mood
function playMoodMusic(mood) {
  const moodLinks = {
    happy: "https://www.youtube.com/watch?v=pRpeEdMmmQ0", 
    sad: "https://www.youtube.com/watch?v=RB-RcX5DS5A", // Fix You - Coldplay
    stressed: "https://www.youtube.com/watch?v=8of5w7RgcTc&list=RD8of5w7RgcTc&start_radio=1", // Relaxing Lo-Fi
    angry: "https://www.youtube.com/watch?v=gCYcHz2k5x0&list=RDgCYcHz2k5x0&start_radio=1", // Bring Me To Life
    tired: "https://www.youtube.com/watch?v=Fpn1imb9qZg&list=RDFpn1imb9qZg&start_radio=1" // Calm Piano
  };

  // Open YouTube playlist or song in a new tab
  window.open(moodLinks[mood], "_blank");
}


// Function to show a random quote
function showMotivation() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  alert(quotes[randomIndex]);
}
// Function to save today's mood in localStorage
function saveMood(mood) {
  const today = new Date().toLocaleDateString();
  const moodHistory = JSON.parse(localStorage.getItem("moodHistory")) || [];

  // Check if mood already saved for today
  const existing = moodHistory.find((entry) => entry.date === today);
  if (existing) {
    existing.mood = mood;
  } else {
    moodHistory.push({ date: today, mood });
  }

  localStorage.setItem("moodHistory", JSON.stringify(moodHistory));
  console.log("Mood saved:", moodHistory);
}

