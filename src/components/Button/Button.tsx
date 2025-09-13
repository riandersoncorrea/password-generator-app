import React, { useState } from "react";
import { Text, Pressable, Image } from "react-native";
import Input from "../Input/Input";
import { styles } from "./ButtonStyle";
import passwordGenerate from "../../services/passwordGenerate";
import copyIcon from "../../../assets/copy-icon.png";
import * as Clipboard from "expo-clipboard";

export function GenerateButton() {
  const [pass, setPass] = useState("");

  function handleGenerateButton() {
    setPass(passwordGenerate);
  }

  function copyToClipboard() {
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <Input pass={pass} />
      <Pressable onPress={handleGenerateButton} style={styles.buttonStyle}>
        <Text style={styles.text}>Generate</Text>
      </Pressable>

      <Pressable style={styles.buttonStyle} onPress={copyToClipboard}>
        <Image source={copyIcon} style={{ width: 24 }} />
        <Text style={styles.text}>Copy</Text>
      </Pressable>
    </>
  );
}

export default GenerateButton;
