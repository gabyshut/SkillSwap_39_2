import { useParams } from 'react-router-dom';

export default function ProfilePage() {
  const { id } = useParams();
  return <div> профиль (id: {id})</div>;
}
