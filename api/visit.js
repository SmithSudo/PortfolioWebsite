import { neon } from '@neondatabase/serverless';

function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return null;
    }
  }
  return typeof body === 'object' && !Array.isArray(body) ? body : {};
}

function getHeader(headers, name) {
  const value = headers?.[name];
  if (Array.isArray(value)) return value[0] || null;
  return typeof value === 'string' && value.length > 0 ? value : null;
}

function safeDecode(value) {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseCoord(value) {
  if (value == null) return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return res.status(500).json({ error: 'DATABASE_URL is not configured' });
  }

  const body = parseBody(req.body);
  if (body === null) {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  const sessionId =
    typeof body.sessionId === 'string' && body.sessionId.trim().length > 0
      ? body.sessionId.trim().slice(0, 128)
      : null;
  const pagePath =
    typeof body.pagePath === 'string' && body.pagePath.length > 0
      ? body.pagePath.slice(0, 512)
      : '/';
  const deviceInfo =
    body.deviceInfo && typeof body.deviceInfo === 'object' && !Array.isArray(body.deviceInfo)
      ? body.deviceInfo
      : {};

  const forwardedFor = getHeader(req.headers, 'x-forwarded-for');
  const ipAddress = forwardedFor ? forwardedFor.split(',')[0].trim() || null : null;
  const country = getHeader(req.headers, 'x-vercel-ip-country');
  const region = safeDecode(getHeader(req.headers, 'x-vercel-ip-country-region'));
  const city = safeDecode(getHeader(req.headers, 'x-vercel-ip-city'));
  const latitude = parseCoord(getHeader(req.headers, 'x-vercel-ip-latitude'));
  const longitude = parseCoord(getHeader(req.headers, 'x-vercel-ip-longitude'));
  const userAgent = getHeader(req.headers, 'user-agent');

  try {
    const sql = neon(databaseUrl);
    const rows = await sql`
      INSERT INTO device_logs (
        session_id,
        ip_address,
        country,
        region,
        city,
        latitude,
        longitude,
        page_path,
        user_agent,
        device_info
      )
      VALUES (
        ${sessionId},
        ${ipAddress},
        ${country},
        ${region},
        ${city},
        ${latitude},
        ${longitude},
        ${pagePath},
        ${userAgent},
        ${JSON.stringify(deviceInfo)}::jsonb
      )
      RETURNING id
    `;

    return res.status(200).json({ logId: rows[0]?.id ?? null });
  } catch (err) {
    console.error('Error recording visit:', err);
    return res.status(500).json({ error: 'Failed to record visit' });
  }
}
