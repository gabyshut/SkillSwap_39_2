import { ProfileMenuItem } from './profile_menu-item.tsx'
import style from './profile_menu.module.css'

type ProfileMenuProps = {
  profileMenuItems: ProfileMenuItem[]
}

export const ProfileMenu = ({ profileMenuItems }: ProfileMenuProps) => {
  return (
    <aside className={style.profile_menu}>
      {profileMenuItems.map(item => {
        return (
          <ProfileMenuItem
            key={item.id}
            item={item}
          />
        )
      })}
    </aside>
  )
}
