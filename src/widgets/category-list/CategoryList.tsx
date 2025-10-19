import { CategoryGrid } from '../../entities/category-grid/CategoryGrid';
import { ListingCard } from '../../entities/ListingCard/ListingCard';

type CategoryListProps = {
    items: User[];
    name: string;
    onClick?: () => void;
};

export const CategoryList = ({
    items = [],
    name,
    onClick,
}: CategoryListProps) => {
    return (
        <CategoryGrid
            name={name}
            button={
                onClick ? <button onClick={onClick}>Смотреть всё</button> : null
            }
        >
            {items.map(user => (
                <ListingCard
                    key={user.id}
                    image={user.avatarUrl}
                    userInfo={{
                        name: user.name,
                        city: user.location,
                        age: user.age,
                    }}
                    desiredSkills={user.subcategoriesWantToLearn}
                    skills={user.skillCanTeach}
                />
            ))}
        </CategoryGrid>
    );
};
