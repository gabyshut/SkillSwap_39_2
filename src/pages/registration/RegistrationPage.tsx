import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegistrationStepFirst } from './RegistrationStepFirst/RegistrationStepFirst';
import { RegistrationStepSecond } from './RegistrationStepSecond/RegistrationStepSecond';
import { RegistrationStepThird } from './RegistrationStepThird/RegistrationStepThird';
import { RegistrationLayout } from './ui/RegistrationLayout';
import { userModel } from '../../features/auth/register-wizard/userModel';
import type { SkillDraft } from '../../types/registration';
import { SkillModal } from '../../shared/ui/ModalEditRegistration/SkillModal';
import { useSkill } from '../../features/skillDraft/model/useSkill';
import { StatusModal } from '../../shared/ui/modal/StatusModal';

// Тип формы регистрации
type RegistrationForm = {
  email: string;
  password: string;
  name: string;
  birthday: string;
  gender: string;
  city: string;
  skillCanTeach: SkillDraft;
};

export default function RegistrationPage() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { saveSkill } = useSkill();

  const [formData, setFormData] = useState<RegistrationForm>({
    email: '',
    password: '',
    name: '',
    birthday: '',
    gender: '',
    city: '',
    skillCanTeach: {
      title: '',
      description: '',
      category: '',
      subcategory: '',
      imageURL: [],
    },
  });

  const [isSkillModalOpen, setSkillModalOpen] = useState(false);
  const [isStatusModalOpen, setStatusModalOpen] = useState(false);

  const handleChange = (field: string, value: string | string[]) => {
    if (field.startsWith('skillCanTeach.')) {
      const key = field.split('.')[1] as keyof SkillDraft;
      setFormData((prev) => ({
        ...prev,
        skillCanTeach: {
          ...prev.skillCanTeach,
          [key]: value,
        },
      }));
    } else if (field === 'skillCategory') {
      setFormData((prev) => ({
        ...prev,
        skillCanTeach: {
          ...prev.skillCanTeach,
          category: value as string,
        },
      }));
    } else if (field === 'skillSubcategory') {
      setFormData((prev) => ({
        ...prev,
        skillCanTeach: {
          ...prev.skillCanTeach,
          subcategory: value as string,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleNext = async () => {
    if (step === 3) {
      await saveSkill(formData.skillCanTeach);
      setSkillModalOpen(true);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => setStep((prev) => prev - 1);

  const handleSkillModalClose = () => {
    setSkillModalOpen(false);
  };

  const handleComplete = () => {
    const skill: Category = {
      id: Date.now(),
      name: formData.skillCanTeach.title,
    };

    const newUser: User = {
      id: Date.now(),
      email: formData.email,
      avatarUrl: '',
      name: formData.name,
      location: formData.city,
      age: formData.birthday,
      gender: formData.gender as 'Мужской' | 'Женский',
      about: formData.skillCanTeach.description,
      skillCanTeach: [skill],
      images: formData.skillCanTeach.imageURL,
      subcategoriesWantToLearn: [],
    };

    userModel.add(newUser);
    userModel.setCurrent(newUser);

    setSkillModalOpen(false);
    setStatusModalOpen(true); // открываем StatusModal
  };

  const handleStatusModalClose = () => {
    setStatusModalOpen(false);
    navigate('/catalog'); // после закрытия переходим в каталог
  };

  const existingUsers = userModel.getAll();
  const existingEmails = existingUsers.map((u) => u.email);

  const rightContent = [
    {
      image: '../../../public/assets/registration/registration1.svg',
      title: 'Добро пожаловать в SkillSwap!',
      subtitle:
        'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
    },
    {
      image: '../../../public/assets/registration/registration2.svg',
      title: 'Расскажите о себе',
      subtitle:
        'Добавьте немного информации, чтобы пользователи могли вас найти',
    },
    {
      image: '../../public/assets/registration/registration3.svg',
      title: 'Укажите, чем вы готовы поделиться',
      subtitle:
        'Так другие люди смогут увидеть ваши предложения и предложить вам обмен!',
    },
  ];

  const leftContent = [
    <RegistrationStepFirst
      key="step1"
      email={formData.email}
      password={formData.password}
      existingEmails={existingEmails}
      onChange={handleChange}
      onNext={handleNext}
    />,
    <RegistrationStepSecond
      key="step2"
      name={formData.name}
      birthday={formData.birthday}
      gender={formData.gender}
      city={formData.city}
      skillCategory={formData.skillCanTeach.category}
      skillSubcategory={formData.skillCanTeach.subcategory}
      onChange={handleChange}
      onNext={handleNext}
      onBack={handleBack}
    />,

    <RegistrationStepThird
      key="step3"
      skillTitle={formData.skillCanTeach.title}
      skillCategory={formData.skillCanTeach.category}
      skillSubcategory={formData.skillCanTeach.subcategory}
      skillDescription={formData.skillCanTeach.description}
      onChange={handleChange}
      onNext={handleNext}
      onBack={handleBack}
    />,
  ];

  return (
    <>
      <RegistrationLayout
        title={`Шаг ${step} из 3`}
        onClose={() => navigate('/catalog')}
        left={leftContent[step - 1]}
        right={rightContent[step - 1]}
      />

      <SkillModal
        isOpen={isSkillModalOpen}
        onClose={handleSkillModalClose}
        onComplete={handleComplete}
      />

      <StatusModal
        isOpen={isStatusModalOpen}
        onClose={handleStatusModalClose}
        type="success"
        onButtonClick={handleStatusModalClose}
      />
    </>
  );
}
