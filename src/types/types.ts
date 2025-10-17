export type Category = {
  id: number;
  name: string;
  description?: string;
  subcategories?: Subcategory[];
}

export type Subcategory = {
  id: number;
  name: string;
}