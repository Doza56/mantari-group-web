export type ProductCategory =
  | 'Todos'
  | 'Sweaters & Chompas'
  | 'Abrigos & Ruanas'
  | 'Bufandas & Accesorios'
  | 'Algodón Pima';

export type FiberType =
  | 'Todas'
  | '100% Baby Alpaca'
  | 'Alpaca Suri & Merino'
  | 'Algodón Pima Orgánico'
  | 'Mezcla Alpaca & Pima';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'Todos'>;
  fiber: Exclude<FiberType, 'Todas'>;
  micronage: string;
  gauge: string;
  origin: string;
  pricePen: number;
  moqWholesale: number;
  image: string;
  secondaryImage: string;
  badge?: string;
  colors: ColorSwatch[];
  sizes: string[];
  description: string;
  craftNotes: string;
}

export interface MaterialSpec {
  id: string;
  title: string;
  subtitle: string;
  micronage: string;
  origin: string;
  certification: string;
  image: string;
  description: string;
  properties: string[];
}

export interface AtelierStage {
  number: string;
  title: string;
  location: string;
  description: string;
  detail: string;
  image: string;
}

export interface LookbookFrame {
  id: string;
  title: string;
  season: string;
  caption: string;
  garments: string;
  location: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface QuoteItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}
