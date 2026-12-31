import type { DatabaseSync } from 'node:sqlite';
import postgres from 'postgres';
let pool: ReturnType<typeof postgres> | undefined;
import { mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { plans, services, durations } from '@/content/services';
import { email } from '@/content/site';

export const runtime = 'nodejs';
const field = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .regex(/^[^\x00-\x1f\x7f]+$/);
const schema = z
  .object({
    service: field(1, 60),
    plan: field(1, 15),
    duration: field(1, 12),
    name: field(2, 100),
    email: z.email().max(254).toLowerCase(),
    phone: field(7, 24)
      .regex(/^\+?[\d ()-]+$/)
      .refine((v) => /^\d{7,15}$/.test(v.replace(/\D/g, ''))),
    company: z.union([field(1, 140), z.literal('')]).optional(),
    location: z.enum(['Remote', 'Event location']),
    venue: field(2, 300).optional(),
    custom: z.literal('yes').optional(),
    brief: z.string().trim().min(10).max(4000),
    website: z.literal('').optional(),
  })
  .strict();
function error(message: string, status = 400) {
  return Response.json({ message }, { status });
}
async function notify(subject: string, text: string, replyTo: string) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_PORT = '465' } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !SMTP_FROM) return 'disabled';
  const { default: nodemailer } = await import('nodemailer');
  const sender = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === '465',
    requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 10000,
  });
  const delivery = await sender.sendMail({
    from: SMTP_FROM,
    to: email,
    replyTo,
    subject,
    text,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  return delivery.accepted.length ? 'accepted' : 'failed';
}
export async function POST(request: Request) {
  const origin = request.headers.get('origin'),
    host = request.headers.get('host');
  if (
    !origin ||
    !host ||
    !['https://' + host, 'http://' + host].includes(origin) ||
    request.headers.get('sec-fetch-site') === 'cross-site'
  )
    return error('Please send the enquiry from this website.', 403);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json')
    return error('Invalid content type.', 415);
  const limit = 24576;
  if (+(request.headers.get('content-length') || 0) > limit)
    return error('Please shorten your brief.', 413);
  const reader = request.body?.getReader();
  if (!reader) return error('Missing enquiry.');
  let body = '';
  try {
    const decoder = new TextDecoder();
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        return error('Please shorten your brief.', 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return error('We could not read this enquiry.');
  }
  const parsed = schema.safeParse(
    (() => {
      try {
        return JSON.parse(body);
      } catch {
        return null;
      }
    })(),
  );
  if (!parsed.success)
    return error(
      'Check your ' +
        (parsed.error.issues[0]?.path[0]?.toString() || 'details') +
        ' and try again.',
    );
  const data = parsed.data;
  delete data.website;
  const s = services.find((item) => item.slug === data.service),
    i = plans.indexOf(data.plan);
  if (!s || i < 0 || data.duration !== durations[i])
    return error('Please select a published plan and duration.');
  if (data.location === 'Event location' && !data.venue)
    return error('Add a venue, city or address.');
  const ref = randomUUID().replaceAll('-', ''),
    now = Date.now();
  const payload = JSON.stringify({ ...data, packagePriceINR: s.fees[i], reference: ref }, null, 2);
  if (process.env.VERCEL_ENV === 'preview') {
    return Response.json({ reference: 'TEST' + ref.slice(0, 8), preview: true }, { status: 200 });
  }
  if (process.env.DATABASE_URL) {
    try {
      const sql = (pool ??= postgres(process.env.DATABASE_URL, {
        max: 2,
        ssl: { rejectUnauthorized: true },
        prepare: false,
        idle_timeout: 15,
        connect_timeout: 6,
      }));
      const saved = await sql.begin(async (tx) => {
        await tx`SELECT pg_advisory_xact_lock(43112901)`;
        const rows = await tx`INSERT INTO btb_enquiries (id,created,email,payload,notification)
          SELECT ${ref},now(),${data.email},${payload}::jsonb,'pending'
          WHERE (SELECT count(*) FROM btb_enquiries WHERE created>now()-interval '15 minutes' AND email=${data.email}) < 4
          AND (SELECT count(*) FROM btb_enquiries WHERE created>now()-interval '1 minute') < 60 RETURNING id`;
        return rows.length;
      });
      if (!saved)
        return error('Too many requests. Please try again later or email the studio.', 429);
      const state = await notify(
        'Project enquiry | ' + s.name + ' | ' + ref,
        payload,
        data.email,
      ).catch(() => 'failed');
      try {
        await sql`UPDATE btb_enquiries SET notification=${state} WHERE id=${ref}`;
      } catch {
        console.error('Check notification status for enquiry', ref);
      }
      return Response.json({ reference: ref }, { status: 201 });
    } catch {
      return error('We could not save this enquiry. Please email the studio.', 503);
    }
  }
  if (process.env.VERCEL || process.env.VERCEL_ENV)
    return error('Online booking is not configured. Please email the studio.', 503);
  let db: DatabaseSync | undefined;
  try {
    const dir = resolve(/*turbopackIgnore: true*/ process.env.BTB_DATA_DIR || 'data');
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const { DatabaseSync } = await import('node:sqlite');
    db = new DatabaseSync(join(dir, 'enquiries.sqlite'));
    db.exec(
      'PRAGMA busy_timeout=3000; CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY,created INTEGER,email TEXT,payload TEXT,notification TEXT); CREATE INDEX IF NOT EXISTS recent ON enquiries(created);',
    );
    const inserted = db
      .prepare(
        "INSERT INTO enquiries SELECT ?,?,?,?,'pending' WHERE (SELECT count(*) FROM enquiries WHERE created>? AND email=?)<4 AND (SELECT count(*) FROM enquiries WHERE created>?)<60",
      )
      .run(ref, now, data.email, payload, now - 900000, data.email, now - 60000);
    if (!inserted.changes) {
      db.close();
      return error('Too many requests. Please try again later or email the studio.', 429);
    }
  } catch {
    db?.close();
    return error('We could not save this enquiry. Please email the studio.', 503);
  }
  try {
    const state = await notify(
      'Project enquiry | ' + s.name + ' | ' + ref,
      payload,
      data.email,
    ).catch(() => 'failed');
    db.prepare('UPDATE enquiries SET notification=? WHERE id=?').run(state, ref);
  } catch {
    console.error('Check notification status for enquiry', ref);
  } finally {
    db.close();
  }
  return Response.json({ reference: ref }, { status: 201 });
}
