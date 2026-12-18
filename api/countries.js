export default async function handler(req, res) {
  const apiKey = process.env.RESTCOUNTRIES_API_KEY;
  const query = req.query.q ? `?q=${encodeURIComponent(req.query.q)}` : '';

  try {
    const response = await fetch(
      `https://api.restcountries.com/countries/v5${query}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Error al consultar REST Countries API.' });
  }
}
