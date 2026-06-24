import { Platform } from "react-native";
import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";
import * as ort from "onnxruntime-react-native";

const MODEL_ASSETS = {
  products: require("@/assets/models/products_mobilenetv3.onnx"),
  carrot: require("@/assets/models/carrot_mobilenetv3.onnx"),
  banana: require("@/assets/models/banana_mobilenetv3.onnx"),
  apple: require("@/assets/models/apple_mobilenetv3.onnx"),
  orange: require("@/assets/models/orange_mobilenetv3.onnx"),
  tomato: require("@/assets/models/tomato_mobilenetv3.onnx"),
};

const cachedSessions: Partial<
  Record<keyof typeof MODEL_ASSETS, ort.InferenceSession>
> = {};
async function copyAssetToDocumentDirectory(
  assetModule: number,
  outputName: string,
): Promise<string> {
  const asset = Asset.fromModule(assetModule);
  await asset.downloadAsync();
  const sourceUri = asset.localUri ?? asset.uri;
  if (!sourceUri) {
    throw new Error(`Could not resolve asset URI for ${outputName}`);
  }
  if (!FileSystem.documentDirectory) {
    throw new Error("FileSystem documentDirectory is not available.");
  }
  const destinationUri = `${FileSystem.documentDirectory}${outputName}`;
  const fileInfo = await FileSystem.getInfoAsync(destinationUri);
  if (fileInfo.exists) {
    await FileSystem.deleteAsync(destinationUri, { idempotent: true });
  }
  await FileSystem.copyAsync({
    from: sourceUri,
    to: destinationUri,
  });

  return destinationUri;
}

export async function getLocalModelPath(
  model: keyof typeof MODEL_ASSETS,
): Promise<string> {
  const modelUri = await copyAssetToDocumentDirectory(
    MODEL_ASSETS[model],
    `${model}.onnx`,
  );
  if (Platform.OS === "ios") {
    return modelUri.replace("file://", "");
  }
  return modelUri;
}

export async function loadModel(
  model: keyof typeof MODEL_ASSETS,
): Promise<ort.InferenceSession> {
  if (cachedSessions[model]) {
    return cachedSessions[model]!;
  }
  const modelPath = await getLocalModelPath(model);
  const session = await ort.InferenceSession.create(modelPath, {
    executionProviders: ["cpu"],
    graphOptimizationLevel: "all",
  });

  cachedSessions[model] = session;
  return session;
}
