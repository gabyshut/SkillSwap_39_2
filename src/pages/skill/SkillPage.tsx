import React, { useMemo } from 'react';
import usersJson from '../../../public/db/users.json';
import skillsJson from '../../../public/db/skills.json';
import { findSkillBySubcategoryId } from '../../shared/utils/findSkillBySubcategoryID';
import SkillsPageUI from './Skill';
import { useParams } from 'react-router-dom';
import { userModel } from '../../features/auth/register-wizard/userModel';

const usersData = usersJson as { users: User[] };
const skillsData = skillsJson as { skills: Skill[] };

export const SkillsPage: React.FC = () => {
    const { skillId } = useParams<{ skillId: string }>();
    const numericSkillId = Number(skillId);

    {
        /**TODO: вставить проверку пользователя по модели userModel для localStorage */
    }
    const currentUser = userModel.get();
    const currentUserId = currentUser?.id ?? null;

    const mainUser = useMemo<User | undefined>(() => {
        return usersData.users.find((user: User) =>
            user.skillCanTeach.some(skill => skill.id === numericSkillId)
        );
    }, [skillId]);

    if (!mainUser) {
        return <div>Навык не найден</div>;
    }

    const isCurrentUser = mainUser.id === currentUserId;
    const skill = findSkillBySubcategoryId(skillsData.skills, numericSkillId);

    const similarUsers = useMemo<User[]>(() => {
        if (!skill) return [];
        return usersData.users.filter(
            (user: User) =>
                user.id !== mainUser.id &&
                user.skillCanTeach.some(s =>
                    skill.subcategories.some(sub => s.id === sub.id)
                )
        );
    }, [mainUser.id, skill]);

    {
        /**TODO: вставить реальные функции для обработки скила */
    }
    const handleEdit = (id: number) => {
        console.log(`Редактировать навык с id=${id}`);
    };

    const handleProposeExchange = (skillId: number, ownerId: number) => {
        console.log(`Предложить обмен навыком ${skillId} владельцу ${ownerId}`);
    };

    return (
        <SkillsPageUI
            skillId={numericSkillId}
            mainUser={mainUser}
            similarUsers={similarUsers.slice(0, 4)}
            isCurrentUser={isCurrentUser}
            onProposeExchange={handleProposeExchange}
            onEdit={handleEdit}
        />
    );
};
