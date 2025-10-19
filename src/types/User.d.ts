type User = {
    id: number;
    avatarUrl: string;
    name: string;
    location: string;
    /** строка, типа "34 года" */
    age: string;
    gender: 'Мужской' | 'Женский';
    skillCanTeach: Skill[];
    images: string[];
    subcategoriesWantToLearn: Subcategory[];
};
