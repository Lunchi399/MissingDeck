export const sendMessage = async (messages) => {
  const recentMessages = messages.slice(-10);

  const { data, error } = await supabase.functions.invoke(
    'ai-chat',
    {
      body: {
        messages: recentMessages
      }
    }
  );

  if (error) {
    throw error;
  }

  if (!data?.reply) {
    throw new Error('Gemini no devolvió una respuesta');
  }

  return data.reply;
};