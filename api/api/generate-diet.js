export default async function handler(req, res) {
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

  const userData = req.body;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-5.4",
      input: [
        {
          role: "system",
          content: "Jesteś dietetykiem aplikacji Greenbasket. Tworzysz dietę po polsku."
        },
        {
          role: "user",
          content: JSON.stringify(userData)
        }
      ]
    })
  });

  const data = await response.json();

  res.status(200).json(data);
}
