import { neon } from '@neondatabase/serverless';

const MIN_CONTENT_LENGTH = 2;
const MAX_CONTENT_LENGTH = 2000;
const MAX_AUTHOR_LENGTH = 60;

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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = parseBody(req.body);
  if (body === null) {
    return res.status(400).json({ error: 'Invalid JSON body' });
  }

  const { type, authorName, content, deviceLogId, website } = body;

  // Honeypot check: silently succeed without inserting when filled.
  if (typeof website === 'string' ? website.trim().length > 0 : Boolean(website)) {
    return res.status(200).json({ ok: true });
  }

  if (typeof content !== 'string') {
    return res.status(400).json({
      error: `Content must be a string between ${MIN_CONTENT_LENGTH} and ${MAX_CONTENT_LENGTH} characters`,
    });
  }

  const trimmedContent = content.trim();
  if (trimmedContent.length < MIN_CONTENT_LENGTH || trimmedContent.length > MAX_CONTENT_LENGTH) {
    return res.status(400).json({
      error: `Content must be between ${MIN_CONTENT_LENGTH} and ${MAX_CONTENT_LENGTH} characters`,
    });
  }

  const trimmedAuthor = typeof authorName === 'string' ? authorName.trim() : '';
  const normalizedAuthor = trimmedAuthor.length > 0 ? trimmedAuthor.slice(0, MAX_AUTHOR_LENGTH) : 'Anonymous';

  const normalizedType =
    typeof type === 'string' && type.trim().toLowerCase() === 'suggestion'
      ? 'suggestion'
      : 'comment';

  const normalizedDeviceLogId =
    typeof deviceLogId === 'number' && Number.isFinite(deviceLogId)
      ? deviceLogId
      : typeof deviceLogId === 'string' && deviceLogId.trim().length > 0
        ? deviceLogId.trim().slice(0, 128)
        : null;

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return res.status(500).json({ error: 'DATABASE_URL is not configured' });
  }

  try {
    const sql = neon(databaseUrl);
    const rows = await sql`
      INSERT INTO feedback (
        post_slug,
        type,
        author_name,
        content,
        device_log_id
      )
      VALUES (
        NULL,
        ${normalizedType},
        ${normalizedAuthor},
        ${trimmedContent},
        ${normalizedDeviceLogId}
      )
      RETURNING id
    `;

    return res.status(201).json({ ok: true, id: rows[0]?.id ?? null });
  } catch (err) {
    console.error('Error submitting feedback:', err);
    return res.status(500).json({ error: 'Failed to submit feedback' });
  }
}
