import { getMoonImageURLs, HOUR_MS } from "../../moon.js";

export const config = { path: "/moon.jpg" };

const HEMISPHERES = ["northern", "southern"];

function textResponse(status, message) {
  return new Response(message, {
    status,
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}

// Frames are rounded to the nearest hour, so the image changes at hh:30 UTC.
function secondsUntilNextFrame(date) {
  const msIntoFrame = (date.getTime() - HOUR_MS / 2) % HOUR_MS;
  return Math.max(1, Math.ceil((HOUR_MS - msIntoFrame) / 1000));
}

export default async function (req) {
  const url = new URL(req.url);

  // Optional ?date= (ISO format). Defaults to now.
  const dateParam = url.searchParams.get("date");
  const date = dateParam ? new Date(dateParam) : new Date();
  if (isNaN(date.getTime())) {
    return textResponse(400, "Invalid date parameter. Use ISO format.");
  }

  // Optional ?hemisphere=northern|southern. Defaults to northern.
  const hemisphere = url.searchParams.get("hemisphere") ?? "northern";
  if (!HEMISPHERES.includes(hemisphere)) {
    return textResponse(400, "Invalid hemisphere parameter. Use northern or southern.");
  }

  let moonUrls;
  try {
    moonUrls = getMoonImageURLs(date, hemisphere === "southern");
  } catch (error) {
    if (error instanceof RangeError) return textResponse(404, error.message);
    throw error;
  }

  try {
    // Fetch the JPG image from NASA. Use http: svs.gsfc.nasa.gov serves an
    // incomplete TLS chain (no intermediate cert), which Node's fetch rejects.
    const response = await fetch(moonUrls.jpg.replace(/^https:/, "http:"));

    if (!response.ok) {
      throw new Error(`NASA responded ${response.status}`);
    }

    // A specific date always maps to the same frame; "now" changes hourly.
    const cacheControl = dateParam
      ? "public, max-age=31536000, immutable"
      : `public, max-age=${secondsUntilNextFrame(date)}`;

    return new Response(response.body, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": cacheControl,
        "Access-Control-Allow-Origin": "*",
        "X-Moon-Date": date.toISOString(),
      },
    });
  } catch (error) {
    console.error("Error fetching moon image:", error);
    return textResponse(502, `Failed to fetch moon image: ${error.message}`);
  }
}
