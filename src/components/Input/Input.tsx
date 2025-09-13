import React, { Component } from "react";
import { Text, View, TextInput } from "react-native";
import { styles } from "./InputStyle";

interface textInput {
  pass: string;
}

export function Input(props: textInput) {
  return (
    <TextInput
      style={styles.inputBox}
      placeholder="Click on generate"
      value={props.pass}
    />
  );
}

export default Input;
