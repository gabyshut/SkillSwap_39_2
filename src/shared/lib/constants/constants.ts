import request from "../../../../public/assets/icons/request.svg";
import message from "../../../../public/assets/icons/message.svg";
import like from "../../../../public/assets/icons/like.svg";
import idea from "../../../../public/assets/icons/idea.svg";
import user from "../../../../public/assets/icons/user.svg";

export const tagColors: Record<number, string> = {
  1: "var(--tag-biznes-i-karera)",
  4: "var(--tag-tvorchestvo-i-iskusstvo)",
  2: "var(--tag-inostrannye-yazyki)",
  5: "var(--tag-obrazovanie-i-razvitie)",
  3: "var(--tag-dom-i-uyut)",
  6: "var(--tag-zdorove-i-layfstayl)",
};

export const ProfileMenuItems = [
  {
    id: "request",
    title: "Заявки",
    icon: request,
  },
  {
    id: "message",
    title: "Мои обмены",
    icon: message,
  },
  {
    id: "like",
    title: "Избранное",
    path: "/profile/favourites",
    icon: like,
  },
  {
    id: "idea",
    title: "Мои навыки",
    icon: idea,
  },
  {
    id: "myData",
    title: "Личные данные",
    path: "/profile",
    icon: user,
  },
];
