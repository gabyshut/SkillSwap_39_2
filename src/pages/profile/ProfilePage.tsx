import { ProfileInfo } from "./components/profile-info/profile-info.tsx";
import style from "./Profile.module.css";

export default function ProfilePage() {
  return (
    <>
      <div className={style.profile_page}>
        <ProfileInfo />
      </div>
    </>
  );
}
