const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Método no permitido. Usa POST." }, 405);
  }

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    console.error("GEMINI_API_KEY no está configurada");
    return jsonResponse({ error: "Servicio de chat no configurado." }, 500);
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "El cuerpo debe ser JSON válido." }, 400);
  }

  if (
    typeof payload !== "object" || payload === null ||
    !Array.isArray((payload as { messages?: unknown }).messages)
  ) {
    return jsonResponse({ error: "Se requiere un array messages." }, 400);
  }

  const rawMessages = (payload as { messages: unknown[] }).messages;
  const validMessages = rawMessages.every((message) => {
    if (typeof message !== "object" || message === null) return false;
    const candidate = message as Record<string, unknown>;
    return ["system", "user", "assistant"].includes(String(candidate.role)) &&
      typeof candidate.content === "string";
  });

  if (!validMessages || rawMessages.length === 0) {
    return jsonResponse({
      error: "Cada mensaje debe tener un role válido (system, user o assistant) y content de tipo texto.",
    }, 400);
  }

  const messages = rawMessages as ChatMessage[];
  const systemText = messages
    .filter((message) => message.role === "system")
    .map((message) => message.content)
    .join("\n\n");
  const contents = messages
    .filter((message) => message.role !== "system")
    .map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));

  if (contents.length === 0) {
    return jsonResponse({ error: "Se requiere al menos un mensaje user o assistant." }, 400);
  }

  const model = Deno.env.get("GEMINI_MODEL") ?? "gemini-2.5-flash";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          ...(systemText ? { systemInstruction: { parts: [{ text: systemText }] } } : {}),
          contents,
        }),
      },
    );

    let result: unknown;
    try {
      result = await response.json();
    } catch {
      console.error("Gemini devolvió una respuesta que no es JSON válido");
      return jsonResponse({ error: "Respuesta inválida del proveedor de IA." }, 502);
    }

    if (!response.ok) {
      console.error("Gemini devolvió un error", { status: response.status });
      return jsonResponse({ error: "No se pudo completar la solicitud de chat." }, 502);
    }

    const candidate = (result as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: unknown }> } }>;
    })?.candidates?.[0];
    const reply = candidate?.content?.parts
      ?.map((part) => typeof part.text === "string" ? part.text : "")
      .join("");

    if (typeof reply !== "string" || reply.length === 0) {
      console.error("La respuesta de Gemini no contiene texto utilizable");
      return jsonResponse({ error: "Respuesta inválida del proveedor de IA." }, 502);
    }

    return jsonResponse({ reply });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return jsonResponse({ error: "Tiempo de espera agotado al conectar con Gemini." }, 504);
    }
    console.error("Error de conexión con Gemini");
    return jsonResponse({ error: "Error de conexión con el proveedor de IA." }, 502);
  } finally {
    clearTimeout(timeout);
  }
});