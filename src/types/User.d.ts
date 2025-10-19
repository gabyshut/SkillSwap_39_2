type User = {
  id: number;
  avatarUrl: string;
  name: string;
  location: string;
  age: string; // строка, типа "34 года"
  gender: string;
  skillCanTeach: Skill[];
  images: string[];
  subcategoriesWantToLearn: Subcategory[];
};
