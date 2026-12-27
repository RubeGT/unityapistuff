export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.status(200).json({
    photonRealtimeId: process.env.PHOTON_REALTIME_ID || "1b3f511f-6f3e-4547-af88-38b94f9f7f99",
    photonVoiceId: process.env.PHOTON_VOICE_ID || "c37d04e1-c366-4ff4-aa79-69c49f7a2f30",
    playFabTitleId: process.env.PLAYFAB_TITLE_ID || "128EDB"
  });
}