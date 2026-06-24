import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as jpeg from "jpeg-js";
import { toByteArray } from "base64-js";
import { metadata } from "./metadata";

export async function preprocessImageToTensor(
  imageUri: string,
  model: keyof typeof metadata,
): Promise<Float32Array> {
  const [width, height] = metadata[model].input_size;
  const context = ImageManipulator.manipulate(imageUri);

  context.resize({
    width,
    height,
  });

  const renderedImage = await context.renderAsync();

  const result = await renderedImage.saveAsync({
    format: SaveFormat.JPEG,
    compress: 1,
    base64: true,
  });

  if (!result.base64) {
    throw new Error("Failed to convert image to base64.");
  }

  const imageBytes = toByteArray(result.base64);
  const decoded = jpeg.decode(imageBytes, {
    useTArray: true,
  });

  const rgba = decoded.data;

  if (decoded.width !== width || decoded.height !== height) {
    throw new Error(
      `Unexpected image size. Expected ${width}x${height}, got ${decoded.width}x${decoded.height}.`,
    );
  }

  const [meanR, meanG, meanB] = metadata[model].mean;
  const [stdR, stdG, stdB] = metadata[model].std;

  const tensor = new Float32Array(1 * 3 * height * width);
  const channelSize = height * width;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixelIndex = (y * width + x) * 4;

      const r = rgba[pixelIndex] / 255.0;
      const g = rgba[pixelIndex + 1] / 255.0;
      const b = rgba[pixelIndex + 2] / 255.0;

      const tensorIndex = y * width + x;

      tensor[tensorIndex] = (r - meanR) / stdR;
      tensor[channelSize + tensorIndex] = (g - meanG) / stdG;
      tensor[2 * channelSize + tensorIndex] = (b - meanB) / stdB;
    }
  }
  return tensor;
}
