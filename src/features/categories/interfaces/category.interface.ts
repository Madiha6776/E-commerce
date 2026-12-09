export interface CategoryInterface {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubCategoryInterface {
  _id: string;
  name: string;
  slug: string;
  category: string;
}