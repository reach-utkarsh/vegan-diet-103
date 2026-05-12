require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/subscribe', async (req, res) => {
  const { email } = req.body ?? {};

  if (!email || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const { AIRTABLE_PAT, AIRTABLE_TABLE_NAME } = process.env;
  let { AIRTABLE_BASE_ID } = process.env;

  if (!AIRTABLE_PAT || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE_NAME) {
    console.error('Missing Airtable environment variables');
    return res.status(500).json({ error: 'Server configuration error.' });
  }

  // Accept full Airtable URLs pasted as the Base ID — extract just the app ID
  const urlMatch = AIRTABLE_BASE_ID.match(/\/(app[^/?#]+)/);
  if (urlMatch) AIRTABLE_BASE_ID = urlMatch[1];

  try {
    const airtableRes = await fetch(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE_NAME)}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${AIRTABLE_PAT}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fields: { Email: email } }),
      }
    );

    if (!airtableRes.ok) {
      const err = await airtableRes.json().catch(() => ({}));
      const detail = err.error?.message || err.error || JSON.stringify(err);
      throw new Error(`Airtable ${airtableRes.status}: ${detail}`);
    }

    return res.json({ success: true });
  } catch (err) {
    console.error('Airtable error:', err.message);
    return res.status(502).json({ error: 'Subscription failed. Please try again.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
