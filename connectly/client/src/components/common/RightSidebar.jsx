import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../hooks/useApp'
import { topics } from '../../services/demoData'
import { Avatar, Button, SearchBar } from './UI'

export function RightSidebar() {
  const { people, followedUsers, toggleFollow, query, setQuery } = useApp()
  return <aside className="right-sidebar">
    <SearchBar value={query} onChange={setQuery} placeholder="Search Connectly" />
    <section className="right-card trend-card">
      <div className="section-title"><h3>Trending topics</h3><Sparkles size={16} /></div>
      {topics.map((topic, index) => <Link className="trend-row" to="/explore" key={topic.label}><span className={`topic-num topic-${topic.color}`}>0{index + 1}</span><span><strong>#{topic.label.replaceAll(' ', '')}</strong><small>{topic.posts}</small></span><ArrowUpRight size={15} /></Link>)}
      <Link to="/explore" className="text-link">Explore all topics <span>→</span></Link>
    </section>
    <section className="right-card suggestions-card">
      <div className="section-title"><h3>People to know</h3><Link to="/explore">See all</Link></div>
      {people.slice(0, 3).map((person) => <div className="suggestion-row" key={person.id}><Avatar src={person.avatar} name={person.name} size="sm" /><span className="suggestion-copy"><strong>{person.name}</strong><small>@{person.username}</small></span><button className={`follow-mini ${followedUsers.includes(person.id) ? 'following' : ''}`} onClick={() => toggleFollow(person.id)}>{followedUsers.includes(person.id) ? 'Following' : 'Follow'}</button></div>)}
    </section>
    <section className="community-promo">
      <div className="promo-icon">✳</div><span className="eyebrow">YOUR PEOPLE ARE HERE</span><h3>Find your corner<br />of the internet.</h3><p>Meet the communities turning shared interests into real connection.</p>
      <Link to="/communities"><Button variant="light">Discover communities <span>↗</span></Button></Link>
    </section>
    <p className="footer-note">About&nbsp; · &nbsp;Guidelines&nbsp; · &nbsp;Privacy<br />© 2025 Connectly, Inc.</p>
  </aside>
}
