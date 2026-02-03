export async function handler(event) {
  const url = event.queryStringParameters.url;

  if (!url) {
    return {
      statusCode: 400,
      body: "Missing stream url"
    };
  }

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });

    return {
      statusCode: 200,
      headers: {
        "Content-Type": res.headers.get("content-type"),
        "Access-Control-Allow-Origin": "*"
      },
      body: await res.text()
    };

  } catch (e) {
    return { statusCode: 500, body: "Stream error" };
  }
}
