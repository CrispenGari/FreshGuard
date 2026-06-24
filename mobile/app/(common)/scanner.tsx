import { View, Text, ImageBackground } from "react-native";
import React from "react";
import { IMAGES } from "@/src/constants";

const Page = () => {
  return (
    <ImageBackground
      style={{
        flex: 1,
      }}
      source={IMAGES.background}
      blurRadius={80}
    >
      <Text>QR Code Scanner</Text>
    </ImageBackground>
  );
};

export default Page;
