export const getMovieFromMood = async (mood) => {

  try {

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer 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"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `Suggest ONE movie title for this mood: ${mood}. Only return the movie name.`
          }
        ]
      })
    });

    const data = await response.json();

    if (!data.choices || data.choices.length === 0) {
      throw new Error("AI did not return a movie");
    }

    return data.choices[0].message.content.trim();

  } catch (error) {

    console.error("AI error:", error);

    return "Inception"; // fallback movie

  }

};


