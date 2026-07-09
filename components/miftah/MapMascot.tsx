import React from "react";
import { View, Text } from "react-native";
import JadeMascot from "../JadeMascot";
import { COLORS } from "../../constants/miftahMap";

export default React.memo(function MapMascot() {
  return (
    <View style={{ position: "absolute", right: 12, top: 0, alignItems: "center" }}>
      <View
        style={{
          backgroundColor: COLORS.bubbleBg,
          borderRadius: 16,
          borderBottomRightRadius: 4,
          paddingHorizontal: 12,
          paddingVertical: 10,
          borderWidth: 2,
          borderColor: COLORS.bubbleBorder,
          shadowColor: COLORS.bubbleBorder,
          shadowOffset: { width: 3, height: 3 },
          shadowOpacity: 1,
          shadowRadius: 0,
          marginBottom: 8,
          maxWidth: 160,
        }}
      >
        <Text
          style={{
            fontFamily: "InterMedium",
            fontSize: 11,
            color: COLORS.bubbleText,
            lineHeight: 16,
          }}
        >
          Continue, tu y es presque !
        </Text>
      </View>
      <JadeMascot size={90} interactive={false} animate />
    </View>
  );
});
