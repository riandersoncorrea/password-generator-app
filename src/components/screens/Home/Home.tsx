import React from "react";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import styles from "./style";
import { Logo } from "../../Logo/Logo";
import GenerateButton from "../../Button/Button";

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Logo />
      </View>

      <View style={styles.buttonContainer}>
        <GenerateButton />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}
