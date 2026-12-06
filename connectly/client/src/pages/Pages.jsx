import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Bell, Bookmark, Check, ChevronDown, Compass, ImagePlus, LockKeyhole, MessageCircle, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import { communities as seedCommunities } from '../services/demoData'
import { Avatar, Brand, Button, EmptyState, Modal, PasswordField, SearchBar } from '../components/common/UI'
import { NotificationCard } from '../components/common/NotificationCard'
import { CommunityCard } from '../components/communities/CommunityCard'
import { CreatePost } from '../components/posts/CreatePost'
import { PostCard } from '../components/posts/PostCard'
import { UserCard } from '../components/users/UserCard'
import { Navbar } from '../components/layout/Navbar'
import { authService } from '../services/authService'
import api from '../services/api'

function PageHeading({ eyebrow, title, description, action }) {
  return <header className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</header>
}

function AuthLayout({ children, title, subtitle, alternate, alternateText }) {
  return <main className="auth-page"><section className="auth-visual"><Brand light /><div className="auth-quote"><span className="quote-mark">“</span><h2>Good things happen when we connect.</h2><p>A place to share what matters, find your people, and feel a little more at home online.</p><div className="auth-people"><Avatar src="https://i.pravatar.cc/80?img=44" name="Olivia Park" size="sm" /><Avatar src="https://i.pravatar.cc/80?img=53" name="Sam Rivera" size="sm" /><Avatar src="https://i.pravatar.cc/80?img=47" name="Maya Chen" size="sm" /><span>Join 28,000+ thoughtful people</span></div></div><div className="auth-art"><span>✳</span><i>♡</i><b>✦</b></div></section><section className="auth-form-side"><div className="auth-mobile-brand"><Brand /></div><div className="auth-form-wrap"><span className="eyebrow">WELCOME TO CONNECTLY</span><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p>{children}<div className="auth-alternate">{alternateText} <Link to={alternate}>{alternate === '/login' ? 'Log in' : 'Create an account'} <ArrowRight size={14} /></Link></div><p className="auth-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p></div></section></main>
}

export function LandingPage() {
  return <main className="landing-page"><Navbar />
    <section className="landing-hero"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /> A SOCIAL SPACE THAT FEELS LIKE YOU</span><h1>Find your people.<br /><em>Feel at home.</em></h1><p>Real conversations, shared interests, and a little more humanity in your everyday scroll. Your next favorite corner of the internet starts here.</p><div className="hero-ctas"><Link to="/register"><Button>Create your free account <ArrowRight size={17} /></Button></Link><a href="#features" className="watch-link"><span className="play-icon">▶</span> Get to know us</a></div><div className="hero-proof"><div className="avatar-stack"><Avatar src="https://i.pravatar.cc/80?img=12" name="Alex" size="xs" /><Avatar src="https://i.pravatar.cc/80?img=47" name="Maya" size="xs" /><Avatar src="https://i.pravatar.cc/80?img=11" name="Jordan" size="xs" /><Avatar src="https://i.pravatar.cc/80?img=53" name="Sam" size="xs" /></div><span><strong>28k+</strong> kind humans, and counting</span></div></div>
      <div className="hero-art" aria-label="Connectly community members"><div className="hero-circle circle-one" /><div className="hero-circle circle-two" /><div className="hero-photo photo-one"><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=85" alt="Community member laughing" /></div><div className="hero-photo photo-two"><img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=420&q=85" alt="Community member smiling" /></div><div className="hero-photo photo-three"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=380&q=85" alt="Community member smiling" /></div><div className="floating-note"><span>✳</span><div><strong>Little moments,</strong><small>shared together.</small></div></div><div className="floating-heart">♡</div><div className="hero-sparkle">✦</div></div>
      <div className="hero-bottom-note"><span>01 — 03</span><div /><span>SCROLL TO FIND YOUR PEOPLE</span></div>
    </section>
    <section className="landing-strip"><span>MADE FOR THE WAY WE CONNECT NOW</span><b>Real conversations</b><i>✳</i><b>Shared interests</b><i>✳</i><b>Good people</b><i>✳</i><b>Room to be you</b></section>
    <section className="landing-features" id="features"><div className="feature-intro"><span className="eyebrow">A BETTER KIND OF SOCIAL</span><h2>Less noise.<br /><em>More meaning.</em></h2><p>Not another feed to keep up with. A place that helps you feel closer to the things — and people — you care about.</p><Link to="/register" className="text-link">Find your community <ArrowRight size={15} /></Link></div><div className="feature-grid"><article className="feature-card"><span className="feature-icon icon-purple"><Users size={20} /></span><span className="feature-index">01</span><h3>Find your people</h3><p>Join thoughtful communities built around the things you love, not the things that go viral.</p><span className="feature-decoration">✳</span></article><article className="feature-card"><span className="feature-icon icon-peach"><MessageCircle size={20} /></span><span className="feature-index">02</span><h3>Share your way</h3><p>Show up as you are. Share a small win, a big idea, or just a thing you can't stop thinking about.</p><span className="feature-decoration">♡</span></article><article className="feature-card"><span className="feature-icon icon-mint"><Sparkles size={20} /></span><span className="feature-index">03</span><h3>Make it meaningful</h3><p>A calmer space, kinder conversations, and more of what makes being online feel good.</p><span className="feature-decoration">✦</span></article></div></section>
    <section className="landing-cta" id="about"><div className="cta-pattern">✳</div><span className="eyebrow">YOUR PEOPLE ARE WAITING</span><h2>Come as you are.<br /><em>Stay for the good stuff.</em></h2><p>Make space for your interests, your ideas, your kind of people.</p><Link to="/register"><Button variant="light">Join Connectly for free <ArrowRight size={17} /></Button></Link><div className="cta-small">No noise. No pressure. Just connection.</div></section>
    <footer className="landing-footer"><Brand /><span>© 2025 Connectly. Made for meaningful connection.</span><div><a href="#privacy">Privacy</a><a href="#guidelines">Community guidelines</a><a href="#contact">Contact</a></div></footer>
  </main>
}

function AuthForm({ mode }) {
  const { setSession } = useApp()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', username: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const update = (key) => (event) => setValues((value) => ({ ...value, [key]: event.target.value }))
  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (mode === 'register' && values.password !== values.confirm) { setError('Your passwords don’t match. Please try again.'); return }
    try {
      const response = mode === 'login'
        ? await authService.login({ email: values.email, password: values.password })
        : await authService.signup({ name: values.name, username: values.username, email: values.email, password: values.password })
      window.localStorage.setItem('connectly-token', response.data.token)
      setSession({ ...response.data.user, id: response.data.user.id || 'you' })
      navigate('/home')
    } catch (requestError) {
      setError(requestError.message)
    }
  }
  const login = mode === 'login'
  return <AuthLayout title={login ? 'Welcome back' : 'Make yourself at home'} subtitle={login ? 'Pick up right where you left off.' : 'Your people, your interests, your space.'} alternate={login ? '/register' : '/login'} alternateText={login ? 'New to Connectly?' : 'Already part of the community?'}>
    <form className="auth-form" onSubmit={submit}>
      {!login && <><label className="form-field"><span>Full name</span><input value={values.name} onChange={update('name')} placeholder="Your name" autoComplete="name" required /></label><label className="form-field"><span>Username</span><div className="username-input"><span>@</span><input value={values.username} onChange={update('username')} placeholder="choose-a-username" pattern="[A-Za-z0-9_]{3,20}" title="Use 3–20 letters, numbers, or underscores." required /></div></label></>}
      <label className="form-field"><span>Email address</span><input type="email" value={values.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" required /></label>
      <PasswordField label="Password" value={values.password} onChange={update('password')} autoComplete={login ? 'current-password' : 'new-password'} />
      {login && <div className="forgot-row"><span>At least 8 characters</span><a href="#forgot" onClick={(event) => { event.preventDefault(); window.alert('Password reset will be available when the backend is connected.') }}>Forgot password?</a></div>}
      {!login && <PasswordField label="Confirm password" value={values.confirm} onChange={update('confirm')} autoComplete="new-password" />}
      {error && <p className="form-error" role="alert">{error}</p>}
      <Button type="submit" className="auth-submit">{login ? 'Log in to Connectly' : 'Create my account'} <ArrowRight size={16} /></Button>
      <div className="auth-demo-note"><LockKeyhole size={14} /> Your account session is protected with a secure token.</div>
    </form>
  </AuthLayout>
}

export function LoginPage() { return <AuthForm mode="login" /> }
export function RegisterPage() { return <AuthForm mode="register" /> }

function StoryRail() {
  const { profile, people } = useApp()
  const [activeStory, setActiveStory] = useState('')
  const stories = [{ ...profile, label: 'Your story', own: true }, ...people.slice(0, 4).map((person, index) => ({ ...person, label: ['Maya', 'Jordan', 'Sam', 'Olivia'][index] }))]
  return <section className="story-card"><div className="story-heading"><div><span className="eyebrow">YOUR CIRCLE</span><h2>Little moments</h2></div><button className="story-see-all" onClick={() => setActiveStory('All stories are up to date ✨')}>See all <ArrowRight size={14} /></button></div><div className="story-list">{stories.map((story) => <button className="story-item" key={story.id} onClick={() => setActiveStory(story.own ? 'Share a little moment with your circle.' : `${story.name} shared a new moment.`)}><span className={`story-ring ${story.own ? 'story-own' : ''}`}><Avatar src={story.avatar} name={story.name} size="md" /></span><span>{story.own ? <b>＋</b> : ''}{story.label}</span></button>)}</div>{activeStory && <div className="story-toast" role="status">{activeStory}<button onClick={() => setActiveStory('')} aria-label="Dismiss">×</button></div>}</section>
}

export function FeedPage() {
  const { posts, query, profile, loading, error } = useApp()
  const [tab, setTab] = useState('For you')
  const [sort, setSort] = useState('Latest')
  const filtered = useMemo(() => {
    const result = posts.filter((post) => {
      const matches = !query || `${post.text} ${post.user.name} ${post.user.username} ${post.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())
      return matches && (tab !== 'Following' || post.user.id === 'you' || post.user.id === 'maya')
    })
    return sort === 'Popular' ? result.sort((first, second) => second.likes - first.likes) : result
  }, [posts, query, tab, sort])
  return <><PageHeading eyebrow="TODAY" title={`Good morning, ${profile?.name?.split(' ')[0] || 'friend'}.`} description="A little inspiration from your corner of the internet." action={<button className="today-pill"><span /> Your space, your pace</button>} /><StoryRail /><CreatePost compact /><div className="feed-tabs"><div><button className={tab === 'For you' ? 'active' : ''} onClick={() => setTab('For you')}>For you</button><button className={tab === 'Following' ? 'active' : ''} onClick={() => setTab('Following')}>Following</button></div><button className="sort-button" onClick={() => setSort(sort === 'Latest' ? 'Popular' : 'Latest')}>{sort} <ChevronDown size={15} /></button></div>{loading && <EmptyState icon={Compass} title="Loading posts" text="Please wait while we get the latest posts." />}{error && <p className="form-error" role="alert">{error}</p>}{filtered.length ? filtered.map((post) => <PostCard post={post} key={post.id} />) : !loading && <EmptyState icon={Compass} title="Nothing here just yet" text="Create the first post and start the conversation." />}</>
}

export function ExplorePage() {
  const { people, posts, query, setQuery, communities } = useApp()
  const matches = (value) => !query || value.toLowerCase().includes(query.toLowerCase())
  const filteredPeople = people.filter((user) => matches(`${user.name} ${user.username} ${user.bio}`))
  const filteredPosts = posts.filter((post) => matches(`${post.text} ${post.user.name}`))
  const filteredCommunities = communities.filter((community) => matches(`${community.name} ${community.description} ${community.category}`))
  return <><PageHeading eyebrow="FIND YOUR NEXT FAVORITE THING" title="Explore" description="Discover conversations, people, and communities worth your time." /><SearchBar value={query} onChange={setQuery} placeholder="Search people, topics, communities..." /><section className="explore-section"><div className="section-title"><h2>Trending this week</h2><span className="live-tag"><span /> LIVE</span></div><div className="explore-topic-grid">{['#DesignSystems', '#SlowLiving', '#CreativeProcess', '#CommunityFirst'].map((topic, index) => <button className={`explore-topic topic-bg-${index}`} key={topic} onClick={() => setQuery(topic.slice(1))}><span>0{index + 1} / TRENDING</span><strong>{topic}</strong><small>{['2.4k', '1.8k', '986', '752'][index]} conversations</small><ArrowUpRight size={17} /></button>)}</div></section>
    <section className="explore-section"><div className="section-title"><h2>People you might like</h2><span className="muted-caption">{filteredPeople.length} people</span></div><div className="user-grid">{filteredPeople.map((user) => <UserCard key={user.id} user={user} />)}</div></section>
    <section className="explore-section"><div className="section-title"><h2>Communities to explore</h2><Link to="/communities" className="text-link">All communities <ArrowRight size={14} /></Link></div><div className="community-grid">{filteredCommunities.slice(0, 2).map((community) => <CommunityCard key={community.id} community={community} />)}</div></section>
    {filteredPosts.length > 0 && <section className="explore-section"><div className="section-title"><h2>Conversations</h2></div>{filteredPosts.slice(0, 2).map((post) => <PostCard key={post.id} post={post} />)}</section>}
    {query && !filteredPeople.length && !filteredPosts.length && !filteredCommunities.length && <EmptyState title="No matches yet" text="Try another name, topic, or community." />}
  </>
}

export function CommunitiesPage() {
  const { communities } = useApp()
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(communities.map((community) => community.category))]
  const visible = filter === 'All' ? communities : communities.filter((community) => community.category === filter)
  return <><PageHeading eyebrow="FIND YOUR PEOPLE" title="Communities" description="Good conversations start with something in common." action={<Button onClick={() => window.alert('Community creation will be available when the backend is connected.')}>＋ Start a community</Button>} /><div className="filter-pills">{categories.map((category) => <button key={category} className={category === filter ? 'selected' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div><div className="community-grid">{visible.map((community) => <CommunityCard community={community} key={community.id} />)}</div><section className="community-banner"><div><span className="eyebrow">A LITTLE MORE YOU, TOGETHER</span><h2>Haven’t found your people yet?</h2><p>Good communities start with one person and a thing they care about.</p></div><Button variant="light" onClick={() => window.alert('Community creation will be available when the backend is connected.')}>Start something new <ArrowRight size={16} /></Button></section></>
}

export function ProfilePage() {
  const { profile, posts, saveProfile } = useApp()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const userPosts = posts.filter((post) => post.user.id === 'you')
  const save = (event) => { event.preventDefault(); saveProfile(draft); setEditing(false) }
  return <><div className="profile-cover"><span>✳</span><span>✦</span><span>✳</span></div><section className="profile-intro"><Avatar src={profile.avatar} name={profile.name} size="xl" /><Button variant="outline" onClick={() => { setDraft(profile); setEditing(true) }}>Edit profile</Button><div className="profile-name"><h1>{profile.name}</h1><span className="verified">✓</span></div><p className="profile-handle">@{profile.username}</p><p className="profile-bio">{profile.bio}</p><div className="profile-counts"><span><strong>{profile.followers?.toLocaleString() || 0}</strong> followers</span><span><strong>{profile.following?.toLocaleString() || 0}</strong> following</span></div><div className="profile-tabs"><button className="active">Posts <span>{userPosts.length}</span></button><button onClick={() => window.alert('Replies are coming soon.')}>Replies</button><button onClick={() => window.alert('Media view is coming soon.')}>Media</button></div></section>{userPosts.length ? userPosts.map((post) => <PostCard key={post.id} post={post} />) : <EmptyState icon={ImagePlus} title="Your story starts here" text="Share your first post and let your community get to know you." />}
    {editing && <Modal title="Edit your profile" onClose={() => setEditing(false)}><form className="edit-profile-form" onSubmit={save}><label className="form-field"><span>Name</span><input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} required /></label><label className="form-field"><span>Username</span><input value={draft.username} onChange={(event) => setDraft({ ...draft, username: event.target.value.replace(/^@/, '') })} required /></label><label className="form-field"><span>Bio</span><textarea value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} maxLength={160} /></label><div className="modal-actions"><Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancel</Button><Button type="submit">Save changes</Button></div></form></Modal>}
  </>
}

export function NotificationsPage() {
  const { notices, markRead } = useApp()
  return <><PageHeading eyebrow="YOUR CIRCLE, CHECKING IN" title="Notifications" description="Little signals from the people and spaces you care about." action={<Button variant="outline" onClick={() => markRead()}>Mark all as read <Check size={15} /></Button>} />{notices.length ? <div className="notifications-list">{notices.map((notice) => <NotificationCard key={notice.id} notification={notice} onRead={() => markRead(notice.id)} />)}</div> : <EmptyState icon={Bell} title="All caught up" text="When someone reaches out, you’ll find it here." />}</>
}

export function BookmarksPage() {
  const { posts, savedIds } = useApp()
  const savedPosts = posts.filter((post) => savedIds.includes(post.id))
  return <><PageHeading eyebrow="A LITTLE COLLECTION OF YOU" title="Bookmarks" description="Good things you wanted to come back to." />{savedPosts.length ? savedPosts.map((post) => <PostCard key={post.id} post={post} />) : <EmptyState icon={Bookmark} title="Keep the good stuff close" text="Save a post and it’ll be waiting for you here." />}</>
}

export function SettingsPage() {
  const { profile, saveProfile, logout } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState(profile)
  const [saved, setSaved] = useState(false)
  const [password, setPassword] = useState({ current: '', next: '', confirm: '' })
  const [passwordMessage, setPasswordMessage] = useState('')
  const save = (event) => { event.preventDefault(); saveProfile(form); setSaved(true); window.setTimeout(() => setSaved(false), 2500) }
  const changePassword = (event) => {
    event.preventDefault()
    if (password.next !== password.confirm) { setPasswordMessage('New passwords don’t match.'); return }
    setPasswordMessage('Password changes will be saved when the backend is connected.')
    setPassword({ current: '', next: '', confirm: '' })
  }
  const leave = () => { if (window.confirm('Are you sure you want to log out?')) { logout(); navigate('/') } }
  return <><PageHeading eyebrow="MAKE THIS SPACE YOURS" title="Settings" description="Manage your account and how Connectly feels." /><div className="settings-layout"><nav className="settings-nav"><a className="active" href="#account">Account details</a><a href="#password">Password & security</a><a href="#notifications">Notifications</a><a href="#privacy">Privacy</a></nav><div className="settings-content"><form className="settings-card" id="account" onSubmit={save}><span className="eyebrow">YOUR DETAILS</span><h2>Account information</h2><p>Update the details people see around Connectly.</p><div className="settings-avatar"><Avatar src={form.avatar} name={form.name} size="lg" /><div><strong>Your profile photo</strong><small>Shown on your profile and posts</small></div><Button type="button" variant="outline" onClick={() => window.alert('Photo uploads will be available when the backend is connected.')}>Change</Button></div><label className="form-field"><span>Full name</span><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label><label className="form-field"><span>Username</span><input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value.replace(/^@/, '') })} required /></label><label className="form-field"><span>Email address</span><input type="email" value={form.email || ''} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><label className="form-field"><span>Bio</span><textarea value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} maxLength={160} /></label><div className="settings-submit">{saved && <span className="success-message"><Check size={15} /> Changes saved</span>}<Button type="submit">Save changes</Button></div></form><form className="settings-card" id="password" onSubmit={changePassword}><span className="eyebrow">KEEP IT SECURE</span><h2>Password & security</h2><p>Choose a password you don’t use anywhere else.</p><PasswordField label="Current password" value={password.current} onChange={(event) => setPassword({ ...password, current: event.target.value })} autoComplete="current-password" /><PasswordField label="New password" value={password.next} onChange={(event) => setPassword({ ...password, next: event.target.value })} autoComplete="new-password" /><PasswordField label="Confirm new password" value={password.confirm} onChange={(event) => setPassword({ ...password, confirm: event.target.value })} autoComplete="new-password" />{passwordMessage && <p className={passwordMessage.startsWith('New') ? 'form-error' : 'success-message'}>{passwordMessage}</p>}<Button type="submit">Update password</Button></form><div className="settings-card logout-card"><div><h2>Ready to go?</h2><p>You can always come back to your people.</p></div><Button variant="danger" onClick={leave}>Log out</Button></div></div></div></>
}

export function AdminPage() {
  const { posts, removePost } = useApp()
  const [reports, setReports] = useState([{ id: 'r1', reason: 'Potential spam', post: posts[1] }, { id: 'r2', reason: 'Community guideline review', post: posts[2] }])
  const dismiss = (id) => {
    if (window.confirm('Dismiss this report?')) setReports((items) => items.filter((item) => item.id !== id))
  }
  const reportedPosts = reports.map((report) => ({ ...report, post: posts.find((post) => post.id === report.post.id) })).filter((report) => report.post)
  return <><PageHeading eyebrow="COMMUNITY CARE" title="Admin dashboard" description="A quick view of Connectly’s health and community reports." action={<span className="admin-badge"><ShieldCheck size={15} /> Admin access</span>} /><div className="admin-stats"><article><span>Total members</span><strong>28,409</strong><small>↗ 12% this month</small><Users size={19} /></article><article><span>Posts shared</span><strong>{posts.length + 12483}</strong><small>↗ 8% this month</small><MessageCircle size={19} /></article><article><span>Communities</span><strong>{seedCommunities.length + 42}</strong><small>↗ 6 new this week</small><Compass size={19} /></article><article><span>Pending reports</span><strong>{reports.length}</strong><small className="pending-copy">Needs your attention</small><Bell size={19} /></article></div><section className="admin-panel"><div className="section-title"><div><span className="eyebrow">MODERATION QUEUE</span><h2>Reported content</h2></div><span className="report-count">{reports.length} pending</span></div>{reportedPosts.length ? reportedPosts.map((report) => <article className="report-card" key={report.id}><div className="report-reason"><span className="report-flag">!</span><div><strong>{report.reason}</strong><small>Reported 2 hours ago · Review requested</small></div></div><p className="report-text">“{report.post.text}”</p><div className="report-actions"><span>by @{report.post.user.username}</span><button className="text-button" onClick={() => dismiss(report.id)}>Dismiss report</button><Button variant="danger" onClick={() => { if (removePost(report.post.id, 'Remove this post from Connectly?')) setReports((items) => items.filter((item) => item.id !== report.id)) }}>Remove post</Button></div></article>) : <EmptyState icon={Check} title="You're all caught up" text="No community reports need review right now." />}</section><p className="admin-demo-note"><LockKeyhole size={14} /> Admin metrics and reports are sample data for frontend demonstration.</p></>
}

export function MessagesPage() {
  const { people, currentUser } = useApp()
  const [selected, setSelected] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [messageError, setMessageError] = useState('')

  useEffect(() => {
    if (!selected) return
    api.get(`/messages/${selected.id}`)
      .then((response) => setMessages(response.data.messages))
      .catch((requestError) => setMessageError(requestError.message))
  }, [selected])

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!selected || !text.trim()) return

    try {
      const response = await api.post(`/messages/${selected.id}`, { text: text.trim() })
      setMessages((oldMessages) => [...oldMessages, response.data.message])
      setText('')
      setMessageError('')
    } catch (requestError) {
      setMessageError(requestError.message)
    }
  }

  return <>
    <PageHeading eyebrow="ONE-TO-ONE CONNECTION" title="Messages" description="Choose a registered user and start a conversation." />
    {messageError && <p className="form-error" role="alert">{messageError}</p>}
    <div className="messages-layout">
      <div className="message-users">
        {people.length === 0 && <EmptyState icon={Users} title="No other users yet" text="Create another account to start chatting." />}
        {people.map((person) => (
          <button className={`message-row ${selected?.id === person.id ? 'active' : ''}`} key={person.id} onClick={() => { setSelected(person); setMessageError('') }}>
            <Avatar src={person.avatar} name={person.name} size="md" />
            <span><strong>{person.name}</strong><small>@{person.username}</small></span>
            <ArrowRight size={16} />
          </button>
        ))}
      </div>
      <section className="chat-panel">
        {!selected ? <EmptyState icon={MessageCircle} title="Select a conversation" text="Choose a user from the list." /> : <>
          <div className="chat-header"><Avatar src={selected.avatar} name={selected.name} size="sm" /><div><strong>{selected.name}</strong><small>@{selected.username}</small></div></div>
          <div className="chat-messages">
            {messages.length === 0 && <p className="chat-empty">No messages yet. Say hello.</p>}
            {messages.map((message) => <div className={`chat-bubble ${message.sender === currentUser?.id ? 'sent' : 'received'}`} key={message._id}>{message.text}</div>)}
          </div>
          <form className="chat-form" onSubmit={sendMessage}>
            <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Write a message..." aria-label="Write a message" />
            <Button type="submit" disabled={!text.trim()}>Send</Button>
          </form>
        </>}
      </section>
    </div>
  </>
}
