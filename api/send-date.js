const RECIPIENT_EMAIL = 'ashikul005@gmail.com';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error('WEB3FORMS_ACCESS_KEY is not set');
    return res.status(500).json({ error: 'Email service not configured' });
  }

  const { dateType, foodChoice, selectedDate } = req.body || {};

  if (!dateType || !selectedDate) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const foodLine = foodChoice ? `\n🍽️ Craving: ${foodChoice}` : '';
  const submittedAt = new Date().toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  });

  const message = [
    'She said YES to a date! 💕',
    '',
    `📅 Date type: ${dateType}`,
    foodLine,
    `🗓️ When: ${selectedDate}`,
    '',
    `⏰ Submitted: ${submittedAt}`,
    '',
    'Sent from your date invitation app.',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: '💕 Date Confirmed — She Said Yes!',
        from_name: 'Date Invitation',
        email: RECIPIENT_EMAIL,
        message,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error('Web3Forms error:', data);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Send date email error:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
