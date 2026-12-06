export const demoUser = {
  id: 'you',
  name: 'Alex Morgan',
  username: 'alexmorgan',
  email: 'alex@example.com',
  bio: 'Product designer, curious mind, and believer in the power of good conversations. ✨',
  avatar: 'https://i.pravatar.cc/160?img=12',
  followers: 1284,
  following: 386,
}

export const people = [
  { id: 'maya', name: 'Maya Chen', username: 'mayachen', avatar: 'https://i.pravatar.cc/120?img=47', bio: 'Designing a more thoughtful internet.' },
  { id: 'jordan', name: 'Jordan Lee', username: 'jordanlee', avatar: 'https://i.pravatar.cc/120?img=11', bio: 'Photographer & weekend explorer.' },
  { id: 'sam', name: 'Sam Rivera', username: 'samrivera', avatar: 'https://i.pravatar.cc/120?img=53', bio: 'Building things with people.' },
  { id: 'olivia', name: 'Olivia Park', username: 'oliviapark', avatar: 'https://i.pravatar.cc/120?img=44', bio: 'Coffee, code, community.' },
  { id: 'noah', name: 'Noah Williams', username: 'noahw', avatar: 'https://i.pravatar.cc/120?img=60', bio: 'Stories from the outdoors.' },
]

export const initialPosts = [
  {
    id: 'p1', user: people[0], time: '24 min ago',
    text: 'A little reminder for your next creative block: you don’t have to make something new. Sometimes the best thing you can do is pay closer attention to what’s already there. 🌿',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85',
    likes: 248, comments: [
      { id: 'c1', user: people[1], text: 'Needed this today. Thank you for sharing!' },
      { id: 'c2', user: people[3], text: 'Such a lovely perspective 💛' },
    ], liked: false, saved: false, tags: ['Design', 'Mindful moments'],
  },
  {
    id: 'p2', user: people[1], time: '1 hr ago',
    text: 'Found a quiet little corner of the city this morning. It’s amazing how a ten-minute walk can make the whole day feel different.',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=85',
    likes: 96, comments: [{ id: 'c3', user: people[2], text: 'Adding this to my weekend list!' }], liked: true, saved: false, tags: ['Photography'],
  },
  {
    id: 'p3', user: people[2], time: '3 hrs ago',
    text: 'We shipped our first community project today! Huge thanks to everyone who shared an idea, tested a prototype, or just showed up with encouragement. This is what building together feels like. 🚀',
    image: '', likes: 374, comments: [], liked: false, saved: true, tags: ['Community'],
  },
]

export const communities = [
  { id: 'c-design', name: 'Design-minded', category: 'Design', description: 'A corner of the internet for people who care about making useful, beautiful things.', members: '12.8k', icon: '✳', color: 'lavender' },
  { id: 'c-makers', name: 'The Makers Club', category: 'Technology', description: 'Share what you’re building, find collaborators, and learn by making.', members: '8.4k', icon: '⚡', color: 'peach' },
  { id: 'c-outdoors', name: 'Outside, Together', category: 'Lifestyle', description: 'For early morning walks, long trails, fresh air, and the stories in between.', members: '6.2k', icon: '☀', color: 'mint' },
  { id: 'c-reading', name: 'Slow Reads', category: 'Culture', description: 'Good books, thoughtful notes, and conversations that stay with you.', members: '4.9k', icon: '⌁', color: 'blue' },
]

export const notifications = [
  { id: 'n1', type: 'like', user: people[0], text: 'liked your post', detail: 'A little reminder for your next creative block…', time: '12 min ago', read: false },
  { id: 'n2', type: 'comment', user: people[1], text: 'commented on your post', detail: '“This is exactly what I needed to hear today.”', time: '1 hr ago', read: false },
  { id: 'n3', type: 'follow', user: people[2], text: 'started following you', detail: '', time: '3 hrs ago', read: true },
]

export const topics = [
  { label: 'Design systems', posts: '2.4k posts', color: 'lavender' },
  { label: 'Slow living', posts: '1.8k posts', color: 'mint' },
  { label: 'Creative process', posts: '986 posts', color: 'peach' },
]
