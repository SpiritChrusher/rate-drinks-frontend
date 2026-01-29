import type { AlcoholType } from '../types';

export interface Drink {
  id: string;
  name: string;
  alcoholContent: number;
  type: number;
  [key: string]: any;
}
