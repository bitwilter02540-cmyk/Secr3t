
import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar
} from "react-native";

export default function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);

  function sendMessage() {
    if (!message.trim()) return;

    setChats(old => [
      ...old,
      { text: message, type: "user" },
      {
        text: "Hello! I'm Secr3t. Your personal AI assistant is ready. AI connection will be added next!",
        type: "ai"
      }
    ]);

    setMessage("");
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>Secr3t.</Text>
        <Text style={styles.status}>YOUR AI ASSISTANT</Text>
      </View>

      <ScrollView style={styles.chat}>
        <Text style={styles.welcome}>Hello there.</Text>
        <Text style={styles.subtitle}>
          How can I help you today?
        </Text>

        {chats.map((chat, index) => (
          <View key={index} style={[
            styles.bubble,
            chat.type === "user" ? styles.user : styles.ai
          ]}>
            <Text style={styles.chatText}>{chat.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Ask me anything..."
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity style={styles.send} onPress={sendMessage}>
          <Text style={styles.sendText}>↑</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>MADE WITH SECR3T</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F6",
    paddingTop: 45
  },
  header: {
    padding: 22,
    borderBottomWidth: 1,
    borderColor: "#E8E8E5"
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#171717"
  },
  status: {
    color: "#999",
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 4
  },
  chat: {
    flex: 1,
    padding: 20
  },
  welcome: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#171717",
    marginTop: 35
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    marginTop: 8,
    marginBottom: 25
  },
  bubble: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    maxWidth: "90%"
  },
  user: {
    backgroundColor: "#222",
    alignSelf: "flex-end"
  },
  ai: {
    backgroundColor: "#EAEAE6",
    alignSelf: "flex-start"
  },
  chatText: {
    color: "#222",
    fontSize: 15
  },
  inputArea: {
    flexDirection: "row",
    margin: 15,
    padding: 8,
    backgroundColor: "white",
    borderRadius: 18,
    alignItems: "center"
  },
  input: {
    flex: 1,
    padding: 10,
    color: "#171717"
  },
  send: {
    backgroundColor: "#171717",
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  sendText: {
    color: "white",
    fontSize: 25
  },
  footer: {
    textAlign: "center",
    color: "#AAA",
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 10
  }
});

