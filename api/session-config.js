export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.status(200).json({
    photonRealtimeId: process.env.PHOTON_REALTIME_ID || "",
    photonVoiceId: process.env.PHOTON_VOICE_ID || "",
    playFabTitleId: process.env.PLAYFAB_TITLE_ID || ""
  });
}