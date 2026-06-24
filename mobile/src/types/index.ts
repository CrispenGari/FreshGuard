export interface TInferenceResponse {
  time: number;
  ok: boolean;
  status: string;
  prediction: TPrediction;
  size: string;
  id: string;
}

interface TPrediction {
  fruit_prediction: TFruitprediction;
  fruit_probabilities: TFruitprediction[];
  condition_prediction: TFruitprediction;
  condition_probabilities: TFruitprediction[];
  pipeline: TPipeline;
}

interface TPipeline {
  predicted_fruit: string;
  selected_condition_model: string;
  condition_classes: string[];
}

interface TFruitprediction {
  label: number;
  class_label: string;
  probability: number;
}

export type THistory = TInferenceResponse & {
  date: Date;
  uri: string;
};
