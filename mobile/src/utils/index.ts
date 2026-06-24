import * as Constants from "expo-constants";
import * as Haptics from "expo-haptics";
import * as StoreReview from "expo-store-review";
import * as Updates from "expo-updates";
import { Alert } from "react-native";
import { ReactNativeFile } from "apollo-upload-client";
import * as rnMimeTypes from "react-native-mime-types";
import mime from "mime";
import * as FileSystem from "expo-file-system";

export const getMimeType = (url: string) => mime.getType(url) || undefined;

export const generateRNFile = ({
  uri,
  name,
}: {
  uri: string;
  name: string;
}) => {
  return uri
    ? new ReactNativeFile({
        uri,
        type: rnMimeTypes.lookup(uri) || "image",
        name,
      })
    : null;
};

export const onImpact = async () =>
  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

export const rateApp = async () => {
  const available = await StoreReview.isAvailableAsync();
  if (available) {
    const hasAction = await StoreReview.hasAction();
    if (hasAction) {
      await StoreReview.requestReview();
    }
  }
};
export const onFetchUpdateAsync = async () => {
  try {
    const update = await Updates.checkForUpdateAsync();
    if (update.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  } catch (error) {
    Alert.alert(
      Constants.default.name,
      error as any,
      [{ text: "OK", style: "destructive" }],
      { cancelable: false },
    );
  }
};

export const getRandomItem = <T>(items: T[]) => {
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
};

export const getFileSize = async (fileUri: string) => {
  const response = await fetch(fileUri);
  const blob = await response.blob();
  return blob.size;
};

export const fileSizeToReadable = (bytes: number): string => {
  let num = bytes;
  for (const unit of ["bytes", "KB", "MB", "GB", "TB"]) {
    if (num < 1024.0) {
      return `${num.toFixed(2)} ${unit}`;
    }
    num /= 1024.0;
  }
  return `${num.toFixed(2)} TB`;
};
