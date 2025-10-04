const API_TOKEN = "r8_QWV4dAZpY9vqUtIiJkuOGquz3srAH5Y4A1WFT";
const MODEL_VERSION_ID = "google/veo-3-fast:latest"; // Replace with actual model version ID

document.getElementById('generateBtn').addEventListener('click', async () => {
  const prompt = document.getElementById('prompt').value;
  if(!prompt) { alert('Please enter text!'); return; }

  const container = document.getElementById('videoContainer');
  container.innerHTML = "Generating video... Please wait.";

  try {
    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Authorization": `Token ${API_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        version: MODEL_VERSION_ID,
        input: { prompt }
      })
    });
    const data = await response.json();
    const videoUrl = data.output[0];
    container.innerHTML = `<video src="${videoUrl}" controls autoplay style="max-width:400px;"></video>`;
  } catch (e) {
    container.innerHTML = "Error generating video. Try again.";
    console.error(e);
  }
});