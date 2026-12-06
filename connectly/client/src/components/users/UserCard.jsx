import { useApp } from '../../hooks/useApp'
import { Avatar, Button } from '../common/UI'

export function UserCard({ user }) {
  const { followedUsers, toggleFollow } = useApp()
  const following = followedUsers.includes(user.id)
  return <article className="user-card"><Avatar src={user.avatar} name={user.name} size="lg" /><h3>{user.name}</h3><small>@{user.username}</small><p>{user.bio}</p><Button variant={following ? 'outline' : 'primary'} onClick={() => toggleFollow(user.id)}>{following ? 'Following' : 'Follow'}</Button></article>
}
