export async function onRequest(context) {
  const { request, next } = context;

  // Intercept POST requests (Webhooks from PinPay or other gateways)
  if (request.method === 'POST') {
    let payload = {};
    try {
      payload = await request.json();
    } catch {
      try {
        const formData = await request.formData();
        payload = Object.fromEntries(formData.entries());
      } catch {
        payload = {};
      }
    }

    console.log('[Webhook PinPay Received]:', JSON.stringify(payload));

    // Extract customer email & status
    const email = payload.email || 
                  payload.customer?.email || 
                  payload.data?.email || 
                  payload.data?.customer?.email || 
                  payload.payer_email || '';

    const status = (payload.status || payload.event || payload.data?.status || 'paid').toLowerCase();

    // Check if payment was paid or approved
    if (status.includes('paid') || status.includes('approved') || status.includes('success') || status.includes('charge.created')) {
      if (email) {
        try {
          const supabaseUrl = 'https://rbpfwgplrzfugdfzoqqe.supabase.co';
          const supabaseKey = 'sb_publishable_dhPmGcI9Jxz21Kix7RHFvQ_YxFhAAZo';
          const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

          await fetch(`${supabaseUrl}/rest/v1/profiles?email=eq.${encodeURIComponent(email)}`, {
            method: 'PATCH',
            headers: {
              'apikey': supabaseKey,
              'Authorization': `Bearer ${supabaseKey}`,
              'Content-Type': 'application/json',
              'Prefer': 'return=minimal'
            },
            body: JSON.stringify({
              is_vip: true,
              vip_expires_at: expiresAt,
              payment_method: 'pinpay',
              updated_at: new Date().toISOString()
            })
          });
        } catch (err) {
          console.error('[Webhook Supabase Update Error]:', err);
        }
      }
    }

    // Always return HTTP 200 OK with JSON acknowledgment to PinPay
    return new Response(JSON.stringify({ 
      success: true, 
      received: true, 
      status: 200,
      gateway: "pinpay",
      message: "Webhook recebido e processado com sucesso pelo Coração Dorameiro" 
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Pin-Signature'
      }
    });
  }

  // Regular static website delivery (GET)
  return next();
}
