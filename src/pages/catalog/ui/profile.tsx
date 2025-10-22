// import { useParams } from 'react-router-dom';
import style from '../Profile.module.css'

import {ProfileMenu} from '../../../shared/ui/profile_menu/profile_menu.tsx';
import {ProfileMenuItems} from '../../../shared/lib/constants/constants.ts';
import {ProfileInfo} from '../../../shared/ui/profile-info/profile-info.tsx';

export default function ProfilePage() {
  return (
    <div className={style.profile_page}>
      <ProfileMenu profileMenuItems={ProfileMenuItems}/>
      <ProfileInfo />
    </div>
  )
}
