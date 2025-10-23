type User = {
    email: string;
    id: number;
    avatarUrl: string;
    name: string;
    location: string;
    age: string;
    gender: 'Мужской' | 'Женский';
    skillCanTeach: Category[];
    images: string[];
    subcategoriesWantToLearn: Subcategory[];
};
