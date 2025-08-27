import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Button } from "react-native-paper";
import AntDesign from "react-native-vector-icons/AntDesign";
import { useNavigation } from "@react-navigation/native";

function Header({ name, icon = "" }) {
  const navigation = useNavigation();
  return (
    <View style={styles.topBarStyles}>
      <View style={styles.iconWithText}>
        <AntDesign name={icon} size={20} color="#000" />
        <Text style={styles.iconText}>{name}</Text>
      </View>

      <View style={styles.iconWithText}>
        <Button onPress={() => navigation.navigate("Profile")}>About</Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  iconWithText: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    borderRadius: 6,
  },
  iconText: {
    color: "#000",
    marginLeft: 6,
    fontSize: 16,
    fontWeight: "bold",
  },
  topBarStyles: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default Header;
