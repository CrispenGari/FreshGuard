import * as ort from "onnxruntime-react-native";
import { preprocessImageToTensor } from "./preprocessImage";
import { loadModel } from "./productModels";
import { metadata } from "./metadata";
import { TInferenceResponse } from "../types";
import { fileSizeToReadable, getFileSize } from ".";
import * as Crypto from "expo-crypto";

export type TPrediction = {
  className: string;
  id: number;
  probability: number;
};
export type TProductPrediction = {
  classIndex: number;
  className: string;
  confidence: number;
  predictions: TPrediction[];
};

const softmax = (values: number[]): number[] => {
  const maxValue = Math.max(...values);
  const expValues = values.map((value) => Math.exp(value - maxValue));
  const expSum = expValues.reduce((sum, value) => sum + value, 0);
  return expValues.map((value) => value / expSum);
};

const sigmoid = (logit: number): number => {
  const sigmoid = 1 / (1 + Math.exp(-logit));
  return sigmoid;
};
const toBinary = (probability: number, threshold: number = 0.5) => {
  return probability >= threshold ? 1 : 0;
};

const softmaxBinaryFromLogit = (logit: number) => {
  const rottenProb = sigmoid(logit);
  const freshProb = 1 - rottenProb;

  return [
    {
      label: 0,
      class_label: "fresh",
      probability: freshProb,
    },
    {
      label: 1,
      class_label: "rotten",
      probability: rottenProb,
    },
  ];
};
export const predictFreshness = async (
  imageUri: string,
  product: keyof typeof metadata,
) => {
  const session = await loadModel(product);
  const inputData = await preprocessImageToTensor(imageUri, product);
  const [width, height] = metadata[product].input_size;
  const inputTensor = new ort.Tensor("float32", inputData, [
    1,
    3,
    height,
    width,
  ]);
  const feeds: Record<string, ort.Tensor> = {
    [metadata[product].input_name]: inputTensor,
  };
  const results = await session.run(feeds);
  const outputTensor =
    results[metadata[product].output_name] ?? results[Object.keys(results)[0]];
  if (!outputTensor) {
    throw new Error("ONNX model did not return an output tensor.");
  }
  const logit = sigmoid(outputTensor.data[0] as number);
  const condition_probabilities = softmaxBinaryFromLogit(logit);

  const condition_prediction = {
    label: toBinary(logit),
    class_label: metadata[product].class_names[toBinary(logit)],
    probability: sigmoid(logit),
  };

  return {
    condition_probabilities,
    condition_prediction,
  };
};

export const predictProduct = async (imageUri: string) => {
  const start = performance.now();
  const session = await loadModel("products");
  const inputData = await preprocessImageToTensor(imageUri, "products");
  const [width, height] = metadata["products"].input_size;
  const inputTensor = new ort.Tensor("float32", inputData, [
    1,
    3,
    height,
    width,
  ]);
  const feeds: Record<string, ort.Tensor> = {
    [metadata["products"].input_name]: inputTensor,
  };
  const results = await session.run(feeds);
  const outputTensor =
    results[metadata["products"].output_name] ??
    results[Object.keys(results)[0]];
  if (!outputTensor) {
    throw new Error("ONNX model did not return an output tensor.");
  }
  const logits = Array.from(outputTensor.data as Float32Array);

  const probabilities = softmax(logits);
  let bestIndex = 0;
  let bestProbability = probabilities[0];
  for (let i = 1; i < probabilities.length; i++) {
    if (probabilities[i] > bestProbability) {
      bestProbability = probabilities[i];
      bestIndex = i;
    }
  }
  const fruit_prediction = {
    label: bestIndex,
    class_label: metadata["products"].class_names[bestIndex],
    probability: bestProbability,
  };
  const fruit_probabilities = probabilities.map((prob, index) => ({
    label: index,
    class_label: metadata["products"].class_names[index],
    probability: prob,
  }));

  const { condition_prediction, condition_probabilities } =
    await predictFreshness(
      imageUri,
      fruit_prediction.class_label as keyof typeof metadata,
    );
  const duration = performance.now() - start;
  const size = await getFileSize(imageUri);
  const uuid = Crypto.randomUUID();
  const pred = {
    time: duration,
    ok: true,
    status: "ok",
    size: fileSizeToReadable(size),
    id: uuid,
    prediction: {
      fruit_prediction,
      fruit_probabilities,
      condition_prediction,
      condition_probabilities,

      pipeline: {
        predicted_fruit: fruit_prediction.class_label,
        selected_condition_model: `${fruit_prediction.class_label} fresh/rotten model`,
        condition_classes: ["fresh", "rotten"],
      },
    },
  } satisfies TInferenceResponse;
  return pred;
};
