import { ArrowUpRight, Users } from 'lucide-react'
import { useApp } from '../../hooks/useApp'
import { Button } from '../common/UI'

export function CommunityCard({ community }) {
  const { joinedCommunities, toggleCommunity } = useApp()
  const joined = joinedCommunities.includes(community.id)
  return <article className={`community-card ${community.color}`}><div className="community-card-top"><div className="community-symbol">{community.icon}</div><span className="category-pill">{community.category}</span></div><h3>{community.name}</h3><p>{community.description}</p><div className="community-card-footer"><span><Users size={15} /> {community.members} members</span><Button variant={joined ? 'outline' : 'primary'} onClick={() => toggleCommunity(community.id)}>{joined ? 'Joined' : 'Join community'}</Button></div><ArrowUpRight className="community-arrow" size={18} /></article>
}
