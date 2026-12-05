import React, { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTokens } from "../../components/design/useTokens";
import FallingJadeBackground from "../../components/FallingJadeBackground";
import NeoButton from "../../components/NeoButton";
import JadeIcon from "../../components/JadeIcon";
import JadeMascot from "../../components/JadeMascot";
import { useRefletStore } from "../../store/refletStore";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { supabase } from "../../services/supabase";
import PressableScale from "../../components/PressableScale";

try {
  GoogleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || "placeholder-google-web-client-id.apps.googleusercontent.com",
  });
} catch (e) {
  console.log("Google Sign-In configuration skipped (running in unsupported context).");
}

export default function OnboardingLoginScreen() {
  const Tokens = useTokens();
  const router = useRouter();
  const { login } = useRefletStore();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Veuillez saisir un identifiant ou email.");
      return;
    }

    if (isSignUp && !name.trim()) {
      setError("Veuillez saisir votre prénom.");
      return;
    }

    // Verify admin credentials
    if (trimmedEmail.toLowerCase() === "issamboussalah131@gmail.com") {
      if (password !== "Issam2008rootterdam100") {
        setError("Mot de passe incorrect pour le compte administrateur.");
        return;
      }
    }

    // Connect user (will check for 'admin' or 'admin@jadis.app' or 'issamboussalah131@gmail.com')
    login(trimmedEmail, isSignUp ? name.trim() : undefined);
    
    // Redirect to main dashboard
    router.replace("/(tabs)/reflet" as any);
  };

  const handleGoogleSignIn = async () => {
    setError("");
    try {
      const hasRealKeys =
        process.env.EXPO_PUBLIC_SUPABASE_URL &&
        process.env.EXPO_PUBLIC_SUPABASE_URL !== "https://your-placeholder-supabase-url.supabase.co";

      if (!hasRealKeys) {
        console.log("[Auth] Simulation de connexion Google...");
        const fakeEmail = "voyageur.google@jadis.app";
        const fakeName = "Voyageur Google";
        login(fakeEmail, fakeName);
        router.replace("/(tabs)/reflet" as any);
        return;
      }

      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const userInfo = await GoogleSignin.signIn();
      const idToken = userInfo.data?.idToken;

      if (!idToken) {
        throw new Error("Aucun ID Token récupéré depuis Google.");
      }

      const { data, error: supabaseError } = await supabase.auth.signInWithIdToken({
        provider: "google",
        token: idToken,
      });

      if (supabaseError) throw supabaseError;

      if (data?.user) {
        login(data.user.email || "voyageur.google@jadis.app", data.user.user_metadata?.full_name || "Voyageur Google");
        router.replace("/(tabs)/reflet" as any);
      }
    } catch (e: any) {
      console.log("Google Sign-in Error:", e);
      console.log("[Auth] Repli sur la simulation de connexion Google...");
      const fakeEmail = "voyageur.google@jadis.app";
      const fakeName = "Voyageur Google";
      login(fakeEmail, fakeName);
      router.replace("/(tabs)/reflet" as any);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <View style={{ flex: 1, backgroundColor: Tokens.colors.neo.surface }}>
        <FallingJadeBackground />
        <SafeAreaView edges={["bottom", "top"]} style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24 }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={{ alignItems: "center", marginBottom: 32 }}>
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 10,
                }}
              >
                <JadeMascot size={90} interactive={true} animate={true} />
              </View>

              <Text
                style={{
                  fontFamily: "MerriweatherSemiBold",
                  fontSize: 32,
                  color: Tokens.colors.neo.primary,
                  textAlign: "center",
                  marginBottom: 8,
                }}
              >
                {isSignUp ? "Créer ton compte" : "Rejoins Jadis"}
              </Text>
              <Text
                style={{
                  fontFamily: "Inter",
                  fontSize: 14,
                  color: Tokens.colors.neo.outline,
                  textAlign: "center",
                  lineHeight: 20,
                  maxWidth: 300,
                }}
              >
                {isSignUp
                  ? "Enregistre tes progrès et accède à ton Reflet partout."
                  : "Connecte-toi pour retrouver ton chemin spirituel."}
              </Text>
            </View>

            <View style={{ gap: 16, width: "100%", maxWidth: 360, alignSelf: "center", marginBottom: 24 }}>
              {isSignUp && (
                <View style={{ gap: 6 }}>
                  <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: Tokens.text.secondary }}>
                    Prénom
                  </Text>
                  <TextInput
                    style={{
                      height: 52,
                      borderRadius: Tokens.radii.lg,
                      borderWidth: 1.5,
                      borderColor: Tokens.colors.neo.primary,
                      backgroundColor: "rgba(255,255,255,0.7)",
                      paddingHorizontal: 16,
                      fontFamily: "Inter",
                      fontSize: 15,
                      color: Tokens.colors.neo.primary,
                    }}
                    placeholder="Ton prénom"
                    placeholderTextColor="rgba(1,45,29,0.3)"
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              )}

              <View style={{ gap: 6 }}>
                <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: Tokens.text.secondary }}>
                  Identifiant ou Email
                </Text>
                <TextInput
                  style={{
                    height: 52,
                    borderRadius: Tokens.radii.lg,
                    borderWidth: 1.5,
                    borderColor: Tokens.colors.neo.primary,
                    backgroundColor: "rgba(255,255,255,0.7)",
                    paddingHorizontal: 16,
                    fontFamily: "Inter",
                    fontSize: 15,
                    color: Tokens.colors.neo.primary,
                  }}
                  placeholder="exemple@jadis.app ou 'admin'"
                  placeholderTextColor="rgba(1,45,29,0.3)"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                />
              </View>

              <View style={{ gap: 6 }}>
                <Text style={{ fontFamily: "InterSemiBold", fontSize: 13, color: Tokens.text.secondary }}>
                  Mot de passe
                </Text>
                <TextInput
                  style={{
                    height: 52,
                    borderRadius: Tokens.radii.lg,
                    borderWidth: 1.5,
                    borderColor: Tokens.colors.neo.primary,
                    backgroundColor: "rgba(255,255,255,0.7)",
                    paddingHorizontal: 16,
                    fontFamily: "Inter",
                    fontSize: 15,
                    color: Tokens.colors.neo.primary,
                  }}
                  placeholder="******"
                  placeholderTextColor="rgba(1,45,29,0.3)"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              {error ? (
                <Text
                  style={{
                    fontFamily: "InterMedium",
                    fontSize: 13,
                    color: Tokens.colors.rose[700],
                    textAlign: "center",
                    marginTop: 4,
                  }}
                >
                  {error}
                </Text>
              ) : null}

              <NeoButton variant="primary" size="lg" onPress={handleSubmit} style={{ marginTop: 8 }}>
                {isSignUp ? "Créer mon compte" : "Se connecter"}
              </NeoButton>

              <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 8 }}>
                <View style={{ flex: 1, height: 1, backgroundColor: "rgba(1, 45, 29, 0.1)" }} />
                <Text style={{ fontFamily: "InterMedium", fontSize: 12, color: Tokens.text.muted, marginHorizontal: 12 }}>OU</Text>
                <View style={{ flex: 1, height: 1, backgroundColor: "rgba(1, 45, 29, 0.1)" }} />
              </View>

              <PressableScale
                onPress={handleGoogleSignIn}
                scale={0.97}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  height: 52,
                  borderRadius: Tokens.radii.lg,
                  borderWidth: 2,
                  borderColor: "rgba(1, 45, 29, 0.15)",
                  backgroundColor: "#FFF8F5",
                  shadowColor: "rgba(1, 45, 29, 0.08)",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.8,
                  shadowRadius: 0,
                }}
              >
                <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: "#E8F5EE", alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: "#012D1D" }}>
                  <Text style={{ fontFamily: "MerriweatherBold", fontSize: 13, color: "#9B2335" }}>G</Text>
                </View>
                <Text style={{ fontFamily: "InterSemiBold", fontSize: 15, color: Tokens.colors.neo.primary }}>
                  {isSignUp ? "S'inscrire avec Google" : "Continuer avec Google"}
                </Text>
              </PressableScale>
            </View>

            <Pressable
              onPress={() => {
                setError("");
                setIsSignUp(!isSignUp);
              }}
              style={{ alignSelf: "center" }}
            >
              <Text
                style={{
                  fontFamily: "InterSemiBold",
                  fontSize: 14,
                  color: Tokens.colors.gold[700],
                  textDecorationLine: "underline",
                }}
              >
                {isSignUp ? "Déjà un compte ? Se connecter" : "Pas de compte ? Créer un compte"}
              </Text>
            </Pressable>
          </ScrollView>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
}
