export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    message: "Learna-Pal API is running on Vercel",
    path: req.url,
  });
}
