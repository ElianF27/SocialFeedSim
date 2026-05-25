import "../styles/profile.css";

export default function Profile({ stats = {} }) {

    
    const animalTags = ["dog", "cat", "parrot", "rabbit", "squirrel"]; 
    const emotionTags = ["comfort", "affection", "amusement", "confidence", "tranquility"]; 

    function getTopAnimal() {
        let highest = 0;
        let favourite = "Exploring...";

        animalTags.forEach(animal => {
            // This checks if the user has interacted with animal tag yet
            const score = stats[animal] ?? 0;
            if (score > highest) {
                highest = score;
                favourite = animal;
            }
        });

        return favourite;
    }

    function getTopEmotion() {
        let highest = 0;
        let emotion = "Neutral";

        emotionTags.forEach(item => {
            // This checks if the user has interacted with emotion tag yet
            const score = stats[item] ?? 0;
            if (score > highest) {
                highest = score;
                emotion = item;
            }
        });

        return emotion;
    }

    return (
        <div className="profile-page">
            <h1>Profile Stats</h1>

            <div className="profile-card">
                <h2>Activity Summary</h2>
                <p>❤️ Likes Given: {stats.likes ?? 0}</p>
                <p>💬 Comments Posted: {stats.comments ?? 0}</p>
                <p>🔗 Shares: {stats.shares ?? 0}</p>
            </div>

            <div className="profile-card">
                <h2>Personalised Results</h2>
                <p>🐾 Favourite Animal: {getTopAnimal()}</p>
                <p>🧠 Dominant Emotion: {getTopEmotion()}</p>
            </div>
        </div>
    );
}