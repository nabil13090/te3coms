import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const MAX_FILES = 6
const MAX_SIZE = 8 * 1024 * 1024

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
}

export async function POST(req: Request) {
  try {
    const fd = await req.formData()

    // Anti-spam : champ caché rempli = robot
    if (String(fd.get('website') || '')) return NextResponse.json({ ok: true })

    const get = (k: string) => String(fd.get(k) || '').trim().slice(0, 5000)
    const data = {
      firstName: get('firstName'),
      lastName: get('lastName'),
      phone: get('phone'),
      email: get('email'),
      projectType: get('projectType'),
      requestType: get('requestType') === 'renseignement' ? 'Renseignement' : 'Demande de devis',
      message: get('message'),
    }

    if (!data.firstName || !data.message || !data.phone) {
      return NextResponse.json({ ok: false, error: 'Champs obligatoires manquants.' }, { status: 400 })
    }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return NextResponse.json({ ok: false, error: 'Adresse email invalide.' }, { status: 400 })
    }

    const attachments = []
    for (const f of fd.getAll('photos').slice(0, MAX_FILES)) {
      if (f instanceof File && f.type.startsWith('image/') && f.size <= MAX_SIZE) {
        attachments.push({ filename: f.name, content: Buffer.from(await f.arrayBuffer()), contentType: f.type })
      }
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env
    if (!SMTP_USER || !SMTP_PASS) {
      console.error('[contact] SMTP_USER / SMTP_PASS manquants')
      return NextResponse.json({ ok: false, error: 'Service email non configuré.' }, { status: 500 })
    }

    const port = Number(SMTP_PORT || 465)
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST || 'smtp.hostinger.com',
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    const name = `${data.firstName} ${data.lastName}`.trim()
    const rows: [string, string][] = [
      ['Type', data.requestType],
      ['Nom', name],
      ['Téléphone', data.phone],
      ['Email', data.email || '—'],
      ['Projet', data.projectType || '—'],
    ]

    await transporter.sendMail({
      from: `"Site TE3COMS" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: data.email ? `"${name}" <${data.email}>` : undefined,
      subject: `[te3coms.fr] ${data.requestType} — ${name}${data.projectType ? ` (${data.projectType})` : ''}`,
      text:
        rows.map(([k, v]) => `${k} : ${v}`).join('\n') +
        `\n\nMessage :\n${data.message}\n\nPhotos jointes : ${attachments.length}`,
      html: `
        <h2 style="font-family:sans-serif">${esc(data.requestType)} depuis te3coms.fr</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
          ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#777">${k}</td><td><b>${esc(v)}</b></td></tr>`).join('')}
        </table>
        <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #ccc;padding-left:12px">${esc(data.message)}</p>
        <p style="font-family:sans-serif;font-size:12px;color:#777">Photos jointes : ${attachments.length}</p>`,
      attachments,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] erreur envoi', err)
    return NextResponse.json({ ok: false, error: "L'envoi a échoué. Réessayez ou contactez-nous sur WhatsApp." }, { status: 500 })
  }
}
