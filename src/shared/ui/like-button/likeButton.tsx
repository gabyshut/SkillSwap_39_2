import React, { useState } from "react";
import styles from "./likeButton.module.css";

export const LikeButton = () => {
  const [isActive, setIsActive] = useState(false);

  const handleLikeClick = () => {
    setIsActive(!isActive);
  };
  return (
    <button
      className={`${styles["card__like-button"]} ${
        isActive ? styles["card__like-button_is-active"] : ""
      }`}
      onClick={handleLikeClick}
      type="button"
    ></button>
  );
};
