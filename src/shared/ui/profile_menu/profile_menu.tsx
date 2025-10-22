import {ProfileMenuItem} from './profile_menu-item.tsx';
import style from './profile_menu.module.css';


type ProfileMenuProps = {
  profileMenuItems: ProfileMenuItem[];
}

export const ProfileMenu = (
  profileMenuProps: ProfileMenuProps
) => {
  const {profileMenuItems} = profileMenuProps;
  
  return (
    <aside className={style.profile_menu}>
      {profileMenuItems.map((item) => {
        return (
          <ProfileMenuItem key={item.id} item={item}/>
        )
      })}
    </aside>
  )
}