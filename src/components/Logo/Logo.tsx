import React from "react";
import { View, Text, Image } from "react-native";
import { styles } from "./LogoStyle";
import LogoApp from "../../../assets/Logo.png";

export function Logo() {
  return (
    <>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Pass</Text>
        <Text style={styles.title}> Generator</Text>
      </View>

      <Image source={LogoApp} style={styles.imageLogo} />
    </>
  );
}
