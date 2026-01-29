export interface BeerInput {
  name: string;
  type: 'Beer';
  alcoholContent: string;
  ibu?: string;
  brewery?: string;
}

export interface WineInput {
  name: string;
  type: 'Wine';
  alcoholContent: string;
  grape?: string;
  region?: string;
  year?: string;
}

export interface VodkaInput {
  name: string;
  type: 'Vodka';
  alcoholContent: string;
  origin?: string;
  distillationCount?: string;
}

export type DrinkInput = BeerInput | WineInput | VodkaInput | GenericDrinkInput;

export interface GenericDrinkInput {
  name: string;
  type: string;
  alcoholContent: string;
  [key: string]: string | undefined;
}
