export async function handler(event) {
  try {
    // 1. Get IP
    const ip = event.headers['x-nf-client-connection-ip'] ||
               event.headers['x-forwarded-for'] ||
               'Unknown';

    // 2. Get browser & OS
    const userAgent = event.headers['user-agent'] || 'Unknown';

    // 3. Get country & location from IP
    let country = 'Unknown';
    let location = 'Unknown';
    try {
      const ipRes = await fetch(`http://ip-api.com/json/${ip}`);
      const ipData = await ipRes.json();
      if (ipData.status === 'success') {
        country = ipData.country;
        location = `${ipData.city}, ${ipData.regionName}`;
      }
    } catch (err) {
      console.error('IP lookup failed:', err);
    }

    // 4. Send the data to Google Sheets via Apps Script webhook
    const webhookUrl = "https://script.google.com/macros/s/AKfycbxCCKSIYQv4r7JA4Xgyi_TxwUrJV1DUxxjWdh7hWV-ZQAtvFbKn__O8l-CdjQkc91JLog/exec"; // Replace with your Apps Script Web App URL
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ip,
        country,
        location,
        userAgent
      })
    });

    // 5. Redirect user to the church website
    return {
      statusCode: 302,
      headers: {
        Location: 'https://bucayaoiemelifchurch.netlify.app/'
      }
    };

  } catch (error) {
    console.error('Redirect function error:', error);
    return {
      statusCode: 500,
      body: 'Server Error'
    };
  }
}
