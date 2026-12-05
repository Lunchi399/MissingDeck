
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';

import ChatScreen from '../screens/ChatScreen';

const { width } = Dimensions.get('window');

export default function ChatBubble() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.container}>

      {/* Ventana del chat */}
      <View
        pointerEvents={isOpen ? 'auto' : 'none'}
        style={[
          styles.chatWindow,
          {
            height: isOpen ? 480 : 0,
            opacity: isOpen ? 1 : 0,
          },
        ]}
      >

        {/* Encabezado */}
        <View style={styles.header}>

          <View style={styles.headerInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AI</Text>
            </View>

            <View>
              <Text style={styles.title}>
                Asistente virtual
              </Text>

              <Text style={styles.subtitle}>
                Estamos aquí para ayudarte
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setIsOpen(false)}
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>

        </View>

        {/* Conversación */}
        <View style={styles.chatContent}>
          <ChatScreen />
        </View>

      </View>

      {/* Botón flotante */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.85}
      >
        <Text style={styles.floatingIcon}>
          {isOpen ? '✕' : '💬'}
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    position: 'absolute',
    bottom: 20,
    right: 16,
    alignItems: 'flex-end',
    zIndex: 999,
    elevation: 15,
  },

  chatWindow: {
    width: Math.min(width - 32, 350),
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  header: {
    height: 72,
    backgroundColor: '#2563EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },

  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },

  title: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  subtitle: {
    color: '#DBEAFE',
    fontSize: 11,
    marginTop: 3,
  },

  closeButton: {
    padding: 8,
  },

  closeText: {
    color: '#FFFFFF',
    fontSize: 20,
  },

  chatContent: {
    flex: 1,
  },

  floatingButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },

  floatingIcon: {
    color: '#FFFFFF',
    fontSize: 25,
  },

});
