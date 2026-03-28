export interface UserAddress {
  address: string;
  alias: string;
  type: string;
  lat: number;
  long: number;
  extra: unknown;
  instructions?: string;
}
