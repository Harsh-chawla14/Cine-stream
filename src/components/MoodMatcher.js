import { useState } from "react";
import { getMovieFromMood } from "../services/aiService";

function MoodMatcher({ onMovieFound }) {

  const [mood, setMood] = useState("");

  const handleSubmit = async () => {

    const title = await getMovieFromMood(mood);

    onMovieFound(title);
  };

  return (
    <div className="mood-box">

      <input
        value={mood}
        onChange={e => setMood(e.target.value)}
        placeholder="I feel sad but want action..."
      />

      <button onClick={handleSubmit}>
        Find Movie
      </button>

    </div>
  );
}

export default MoodMatcher;

