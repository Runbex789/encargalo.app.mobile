export interface Shop {
  id: string | number;
  name: string;
  tag: string;
  logo: string;
  banner?: string;
  score: number;
  delivery_fee: number;
  time?: number;
}
