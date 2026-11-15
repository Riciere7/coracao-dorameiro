import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, pin-signature",
};

serve(async (req) => {
  // CORS Preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const payload = await req.json();
    console.log("[PinPay Webhook Payload Received]:", JSON.stringify(payload));

    const email = payload.email || 
                  payload.customer?.email || 
                  payload.data?.email || 
                  payload.data?.customer?.email || 
                  payload.payer_email;

    const status = (payload.status || payload.event || payload.data?.status || "paid").toLowerCase();

    // Check payment status
    if (email && (status.includes("paid") || status.includes("approved") || status.includes("success") || status.includes("charge.created"))) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "https://rbpfwgplrzfugdfzoqqe.supabase.co";
      const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "sb_publishable_dhPmGcI9Jxz21Kix7RHFvQ_YxFhAAZo";
      const supabase = createClient(supabaseUrl, supabaseKey);

      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

      const { error } = await supabase
        .from("profiles")
        .update({
          is_vip: true,
          vip_expires_at: expiresAt,
          payment_method: "pinpay",
          updated_at: new Date().toISOString(),
        })
        .eq("email", email);

      if (error) {
        console.error("Erro ao atualizar profile no Supabase:", error);
      } else {
        console.log(`VIP ativado com sucesso para o usuário ${email}`);
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        received: true, 
        status: 200, 
        message: "PinPay Webhook processado com sucesso pelo Coração Dorameiro" 
      }),
      { 
        headers: { ...corsHeaders, "Content-Type": "application/json" }, 
        status: 200 
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { 
        headers: { ...corsHeaders, "Content-Type": "application/json" }, 
        status: 200 // Retorna 200 para evitar que o gateway fique re-tentando em caso de payload vazio de teste
      }
    );
  }
});
