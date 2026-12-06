import { Bell, Heart, MessageCircle, UserRoundPlus } from 'lucide-react'
import { Avatar } from './UI'

const icons = { like: Heart, comment: MessageCircle, follow: UserRoundPlus }

export function NotificationCard({ notification, onRead }) {
  const Icon = icons[notification.type] || Bell
  return <button className={`notification-card ${notification.read ? '' : 'unread'}`} onClick={onRead}>
    <Avatar src={notification.user.avatar} name={notification.user.name} size="md" />
    <span className={`notification-type type-${notification.type}`}><Icon size={13} /></span>
    <span className="notification-copy"><strong>{notification.user.name}</strong> {notification.text}<small>{notification.detail}</small><small className="notification-time">{notification.time}</small></span>
    {!notification.read && <span className="unread-dot" />}
  </button>
}
