interface TMetadata {
  products: Products;
  banana: Products;
  apple: Products;
  orange: Products;
  tomato: Products;
  carrot: Products;
}

interface Products {
  input_name: string;
  output_name: string;
  input_size: number[];
  class_names: string[];
  mean: number[];
  std: number[];
}

export const metadata = require("@/assets/models/metadata.json") as TMetadata;
