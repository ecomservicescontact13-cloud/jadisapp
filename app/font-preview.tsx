import React from "react";
import { View, Text, ScrollView } from "react-native";
import { useFonts } from "expo-font";
import { Amiri_400Regular, Amiri_700Bold } from "@expo-google-fonts/amiri";
import { Cinzel_400Regular, Cinzel_700Bold } from "@expo-google-fonts/cinzel";
import { Merriweather_400Regular, Merriweather_700Bold } from "@expo-google-fonts/merriweather";
import { PTSerif_400Regular, PTSerif_700Bold } from "@expo-google-fonts/pt-serif";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function FontPreviewScreen() {
  const router = useRouter();
  const [loaded] = useFonts({
    Amiri_400Regular,
    Amiri_700Bold,
    Cinzel_400Regular,
    Cinzel_700Bold,
    Merriweather_400Regular,
    Merriweather_700Bold,
    PTSerif_400Regular,
    PTSerif_700Bold,
  });

  if (!loaded) return <View style={{ flex: 1, backgroundColor: "#1C1C1A" }} />;

  const sampleText = "La Personnalité, l'Identité et le Cerveau.";
  const sampleParagraph = "Longtemps, la personnalité a été perçue comme un bloc de granit figé dès l'enfance. Or, les neurosciences et la psychologie moderne nous démontrent que notre identité est une construction dynamique.";

  const fonts = [
    { name: "Amiri (L'ADN pur Jadis)", family: "Amiri_400Regular", boldFamily: "Amiri_700Bold" },
    { name: "Cinzel (Historique, Épique)", family: "Cinzel_400Regular", boldFamily: "Cinzel_700Bold" },
    { name: "Merriweather (Classique, Solennelle)", family: "Merriweather_400Regular", boldFamily: "Merriweather_700Bold" },
    { name: "PT Serif (Similaire à Times New Roman)", family: "PTSerif_400Regular", boldFamily: "PTSerif_700Bold" },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1C1C1A" }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ color: "#D4AF37", fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" }}>
          Échantillons de Polices
        </Text>
        
        {fonts.map((f, i) => (
          <View key={i} style={{ marginBottom: 40, padding: 16, backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 12 }}>
            <Text style={{ color: "#638C72", fontSize: 14, fontWeight: "bold", textTransform: "uppercase", marginBottom: 12 }}>
              {f.name}
            </Text>
            
            <Text style={{ fontFamily: f.boldFamily, fontSize: 26, color: "#F7F4EC", marginBottom: 12, lineHeight: 32 }}>
              {sampleText}
            </Text>
            
            <Text style={{ fontFamily: f.family, fontSize: 16, color: "rgba(247,244,236,0.8)", lineHeight: 26 }}>
              {sampleParagraph}
            </Text>
          </View>
        ))}

        <View style={{ marginTop: 20, marginBottom: 40, alignItems: "center" }}>
          <Text style={{ color: "#F7F4EC", fontSize: 16, textAlign: "center", marginBottom: 16 }}>
            Choisissez la police qui correspond le mieux à Jadis, puis répondez dans le chat !
          </Text>
          <Text 
            style={{ color: "#D4AF37", padding: 12, backgroundColor: "rgba(212,175,55,0.2)", borderRadius: 8, overflow: "hidden" }}
            onPress={() => router.back()}
          >
            Retour à l'application
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
