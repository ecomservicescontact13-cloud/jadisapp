import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../design/useTokens";
import PressableScale from "../PressableScale";
import JadeIcon from "../JadeIcon";
import { useCommunityStore } from "../../store/communityStore";

interface CommunityChatModalProps {
  visible: boolean;
  onClose: () => void;
  roomId: string | null;
  roomName: string;
}

export default function CommunityChatModal({
  visible,
  onClose,
  roomId,
  roomName,
}: CommunityChatModalProps) {
  const Tokens = useTokens();
  const { chatMessages, sendChatMessage } = useCommunityStore();
  const [inputText, setInputText] = useState("");
  const scrollViewRef = useRef<ScrollView>(null);

  const messages = roomId ? chatMessages[roomId] || [] : [];

  const handleSend = () => {
    if (!roomId || !inputText.trim()) return;
    sendChatMessage(roomId, inputText.trim(), "Moi");
    setInputText("");
  };

  useEffect(() => {
    // Scroll to bottom when messages load/change
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages.length, visible]);

  if (!roomId) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 20,
              paddingVertical: 14,
              borderBottomWidth: 1.5,
              borderBottomColor: "rgba(1,45,29,0.06)",
            }}
          >
            <PressableScale onPress={onClose} scale={0.92}>
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: "rgba(1,45,29,0.05)", alignItems: "center", justifyContent: "center" }}>
                <JadeIcon variant="arrow" size={20} color={Tokens.colors.neo.primary} />
              </View>
            </PressableScale>

            <View style={{ flex: 1, alignItems: "center", marginHorizontal: 12 }}>
              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 18,
                  color: Tokens.colors.neo.primary,
                  textAlign: "center",
                }}
                numberOfLines={1}
              >
                {roomName}
              </Text>
              <Text style={{ fontFamily: "InterMedium", fontSize: 11, color: Tokens.colors.gold[700], marginTop: 2 }}>
                Salon d'Échange Actif
              </Text>
            </View>

            <View style={{ width: 40 }} />
          </View>

          {/* Messages List */}
          <ScrollView
            ref={scrollViewRef}
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20, gap: 12 }}
            showsVerticalScrollIndicator={false}
          >
            {messages.length === 0 ? (
              <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 12 }}>
                <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: "rgba(1,45,29,0.04)", alignItems: "center", justifyContent: "center" }}>
                  <JadeIcon variant="community" size={28} color={Tokens.colors.neo.primary} />
                </View>
                <Text style={{ fontFamily: "MerriweatherSemiBold", fontSize: 16, color: Tokens.colors.neo.primary, textAlign: "center" }}>
                  Début de la discussion
                </Text>
                <Text style={{ fontFamily: "InterRegular", fontSize: 13, color: Tokens.text.muted, textAlign: "center", paddingHorizontal: 40, lineHeight: 18 }}>
                  Échangez avec bienveillance. Vos messages guident et soutiennent la communauté.
                </Text>
              </View>
            ) : (
              messages.map((msg) => {
                const isMe = msg.senderId === "me";
                return (
                  <View
                    key={msg.id}
                    style={{
                      alignSelf: isMe ? "flex-end" : "flex-start",
                      maxWidth: "80%",
                    }}
                  >
                    {!isMe && (
                      <Text
                        style={{
                          fontFamily: "InterBold",
                          fontSize: 11,
                          color: Tokens.colors.neo.primary,
                          marginBottom: 4,
                          marginLeft: 6,
                        }}
                      >
                        {msg.senderName}
                      </Text>
                    )}
                    <View
                      style={{
                        backgroundColor: isMe
                          ? Tokens.colors.neo.primary
                          : "rgba(1,45,29,0.05)",
                        paddingHorizontal: 16,
                        paddingVertical: 10,
                        borderRadius: 18,
                        borderBottomRightRadius: isMe ? 4 : 18,
                        borderBottomLeftRadius: isMe ? 18 : 4,
                        borderWidth: isMe ? 0 : 1,
                        borderColor: "rgba(1,45,29,0.08)",
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: "InterRegular",
                          fontSize: 15,
                          color: isMe ? "#FFFFFF" : Tokens.text.primary,
                          lineHeight: 21,
                        }}
                      >
                        {msg.text}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontFamily: "Inter",
                        fontSize: 9,
                        color: Tokens.text.muted,
                        alignSelf: isMe ? "flex-end" : "flex-start",
                        marginTop: 4,
                        marginHorizontal: 6,
                      }}
                    >
                      {new Date(msg.timestamp).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Text>
                  </View>
                );
              })
            )}
          </ScrollView>

          {/* Input Bar */}
          <View
            style={{
              padding: 16,
              borderTopWidth: 1.5,
              borderTopColor: "rgba(1,45,29,0.06)",
              backgroundColor: Tokens.colors.neo.surfaceContainer,
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Écrire un message bienveillant..."
              placeholderTextColor="rgba(1,45,29,0.4)"
              multiline
              maxLength={400}
              style={{
                flex: 1,
                backgroundColor: "rgba(1,45,29,0.04)",
                borderRadius: 20,
                paddingHorizontal: 16,
                paddingVertical: 10,
                color: Tokens.text.primary,
                fontFamily: "Inter",
                fontSize: 15,
                maxHeight: 100,
                borderWidth: 1.5,
                borderColor: "rgba(1,45,29,0.08)",
              }}
            />
            <PressableScale
              disabled={!inputText.trim()}
              onPress={handleSend}
              scale={0.92}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: inputText.trim()
                    ? Tokens.colors.neo.primary
                    : "rgba(1,45,29,0.08)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View style={{ transform: [{ rotate: "180deg" }] }}>
                  <JadeIcon variant="arrow" size={20} color="#FFFFFF" />
                </View>
              </View>
            </PressableScale>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
