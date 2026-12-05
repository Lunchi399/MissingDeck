
import React, { useState, useRef, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import { sendMessage } from '../services/chatService';

export default function ChatScreen() {

  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'assistant',
      content: '¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte?',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages, loading]);

  const handleSend = async () => {

    const text = input.trim();

    if (!text || loading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {

      const history = updatedMessages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const reply = await sendMessage(history);

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: reply,
        },
      ]);

    } catch (error) {

      console.error('Error en el chat:', error);

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: `No pude responder: ${error.message}. Inténtalo nuevamente.`,
        },
      ]);

    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }) => {

    const isUser = item.role === 'user';

    return (
      <View
        style={[
          styles.message,
          isUser ? styles.userMessage : styles.botMessage,
        ]}
      >
        <Text style={[
          styles.messageText,
          isUser && styles.userText
        ]}>
          {item.content}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.chat}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messages}
        keyboardShouldPersistTaps="handled"
      />

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator color="#2563EB" />
          <Text style={styles.loadingText}>
            El asistente está escribiendo...
          </Text>
        </View>
      )}

      <View style={styles.inputContainer}>

        <TextInput
          style={styles.input}
          placeholder="Escribe un mensaje..."
          value={input}
          onChangeText={setInput}
          multiline
          maxLength={5000}
          editable={!loading}
        />

        <TouchableOpacity
          style={[
            styles.sendButton,
            (!input.trim() || loading) && styles.disabledButton
          ]}
          onPress={handleSend}
          disabled={!input.trim() || loading}
        >
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  chat: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  messages: {
    padding: 12,
    paddingBottom: 15,
    flexGrow: 1,
  },

  message: {
    padding: 12,
    borderRadius: 15,
    marginVertical: 5,
    maxWidth: '88%',
  },

  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#2563EB',
    borderBottomRightRadius: 4,
  },

  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  messageText: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
  },

  userText: {
    color: '#FFFFFF',
  },

  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 8,
  },

  loadingText: {
    fontSize: 12,
    color: '#64748B',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 8,
  },

  input: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 80,
  },

  sendButton: {
    backgroundColor: '#2563EB',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.5,
  },

  sendText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

});
