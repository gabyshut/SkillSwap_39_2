import { CategoryGrid } from '../../entities/category-grid/CategoryGrid';
import { ListingCard } from '../../entities/ListingCard/ListingCard';
import Button from '../../shared/ui/Button/Button';
import ChevronRight from '../../../public/assets/icons/chevron-right.svg?react';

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
                onClick ? (
                    <Button
                        text='Смотреть все'
                        onClick={onClick}
                        color='tertiary'
                        endIcon={<ChevronRight />}
                    ></Button>
                ) : null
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
