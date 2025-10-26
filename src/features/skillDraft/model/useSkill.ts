import { useState, useCallback } from "react";
import type { SkillDraft } from "../../../types/registration";
import { useLocalList } from "../../../shared/hooks/useLocalList";

const SKILL_DRAFT_KEY = "registration_skill_draft";

export const useSkill = () => {
  const [skills, setSkills] = useLocalList<SkillDraft>(SKILL_DRAFT_KEY, []);
  const currentSkill = skills[0] || null;

  const [loading, setLoading] = useState<boolean>(false);

  const loadSkill = useCallback(async () => {
    setLoading(true);

    try {
      if (currentSkill) {
        return currentSkill;
      }
      // заглушка для даннных, получаемых с предыдущего шага регистрации
      const mockSkill: SkillDraft = {
        title: "Игра на барабанах",
        category: "Творчество и искусство",
        subcategory: "Музыка и звук",
        description: `Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без партитуры`,
        imageURL: [
          "/assets/skills/img1.png",
          "/assets/skills/img2.jpg",
          "/assets/skills/img3.jpg",
          "/assets/skills/img4.jpg",
          "/assets/skills/img5.jpg",
          "/assets/skills/img6.jpg",
          "/assets/skills/img7.jpg",
        ],
      };

      setSkills([mockSkill]);
      return mockSkill;
    } catch (error) {
      console.error("Error loading skill:", error);
      return null;
    } finally {
      setLoading(false);
    }
  }, [currentSkill, setSkills]);

  const saveSkill = useCallback(
    async (skillData: SkillDraft) => {
      setLoading(true);
      try {
        setSkills([skillData]);
        return true;
      } catch (error) {
        console.error("Error saving skill:", error);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [setSkills]
  );

  return {
    skill: currentSkill,
    loading,
    loadSkill,
    saveSkill,
  };
};
