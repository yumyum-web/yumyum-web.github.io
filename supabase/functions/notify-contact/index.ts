const encoder = new TextEncoder();
const signingSecret = Deno.env.get('PORTFOLIO_NOTIFY_SIGNING_SECRET');
const topic = Deno.env.get('PORTFOLIO_NTFY_TOPIC');
const publishToken = Deno.env.get('PORTFOLIO_NTFY_EMAIL_TOKEN');
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

const signingKey = signingSecret
  ? crypto.subtle.importKey(
    'raw', encoder.encode(signingSecret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'],
  )
  : null;

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response(null, { status: 405 });
  if (!signingKey || !topic || !supabaseUrl || !serviceKey) {
    return new Response(null, { status: 503 });
  }

  const signature = request.headers.get('x-portfolio-signature') ?? '';
  if (!/^[0-9a-f]{64}$/.test(signature)) return new Response(null, { status: 401 });

  const payload = await request.json().catch(() => null);
  const id = payload?.id;
  const issuedAt = payload?.issued_at;
  const age = Math.floor(Date.now() / 1000) - issuedAt;
  if (
    typeof id !== 'string' ||
    !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id) ||
    !Number.isSafeInteger(issuedAt) || age < -5 || age > 90
  ) return new Response(null, { status: 401 });

  const signatureBytes = Uint8Array.from(
    signature.match(/../g)!, (byte) => Number.parseInt(byte, 16),
  );
  const verified = await crypto.subtle.verify(
    'HMAC', await signingKey, signatureBytes, encoder.encode(id + ':' + issuedAt),
  );
  if (!verified) return new Response(null, { status: 401 });

  let stage = 'claim';
  try {
    const claim = await fetch(supabaseUrl + '/rest/v1/rpc/claim_portfolio_contact_notification', {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: 'Bearer ' + serviceKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message_id: id }),
      signal: AbortSignal.timeout(5000),
    });
    if (!claim.ok) return Response.json({ stage, status: claim.status }, { status: 502 });

    const receivedAt: string | null = await claim.json();
    if (!receivedAt) return Response.json({ sent: false });

    const headers = new Headers({ 'Content-Type': 'application/json' });
    if (publishToken) headers.set('Authorization', 'Bearer ' + publishToken);
    const notification = {
      topic,
      title: 'New portfolio message',
      message: 'Received ' + new Date(receivedAt).toISOString().slice(0, 16).replace('T', ' ') +
        ' UTC. Open the Supabase inbox to read it.',
      click: 'https://supabase.com/dashboard/project/cyrdttmsnincmkiezkmf/editor',
      ...(publishToken ? { email: 'yes' } : {}),
    };
    stage = 'publish';
    const result = await fetch('https://ntfy.sh', {
      method: 'POST',
      headers,
      body: JSON.stringify(notification),
      signal: AbortSignal.timeout(5000),
    });
    if (!result.ok) {
      const body = await result.json().catch(() => null);
      const code = Number.isSafeInteger(body?.code) ? body.code : undefined;
      return Response.json({ stage, status: result.status, code }, { status: 502 });
    }
    return Response.json({ sent: true });
  } catch (error) {
    const timeout = error instanceof Error && error.name === 'TimeoutError';
    return Response.json({ stage, timeout }, { status: 502 });
  }
});
