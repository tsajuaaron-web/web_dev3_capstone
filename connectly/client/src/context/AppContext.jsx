import { useEffect, useState } from 'react'
import api from '../services/api'
import { AppContext } from './AppContext.js'

export default function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [posts, setPosts] = useState([])
  const [people, setPeople] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Load the logged-in user and posts from MongoDB.
  useEffect(() => {
    const token = localStorage.getItem('connectly-token')
    if (!token) return

    async function loadData() {
      setLoading(true)
      try {
        const meResponse = await api.get('/auth/me')
        const postResponse = await api.get('/posts')
        const userResponse = await api.get('/auth/users')

        setCurrentUser(meResponse.data.user)
        setProfile(meResponse.data.user)
        setPeople(userResponse.data.users.map((user) => ({
          id: user._id,
          name: user.name,
          username: user.username,
          avatar: user.profilePicture,
          bio: user.bio || ''
        })))
        setPosts(postResponse.data.posts.map((post) => ({
          id: post._id,
          user: {
            id: post.user?._id,
            name: post.user?.name,
            username: post.user?.username,
            avatar: post.user?.profilePicture
          },
          time: 'Recently',
          text: post.text,
          image: '',
          likes: post.likes?.length || 0,
          liked: post.likes?.some((id) => id === meResponse.data.user.id),
          comments: (post.comments || []).map((comment) => ({
            id: comment._id,
            user: {
              id: comment.user?._id,
              name: comment.user?.name,
              username: comment.user?.username,
              avatar: comment.user?.profilePicture
            },
            text: comment.text
          })),
          tags: []
        })))
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const setSession = (user) => {
    setCurrentUser(user)
    setProfile(user)
    Promise.all([api.get('/posts'), api.get('/auth/users')]).then(([postResponse, userResponse]) => {
      setPeople(userResponse.data.users.map((item) => ({
        id: item._id,
        name: item.name,
        username: item.username,
        avatar: item.profilePicture,
        bio: item.bio || ''
      })))
      setPosts(postResponse.data.posts.map((post) => ({
        id: post._id,
        user: { id: post.user?._id, name: post.user?.name, username: post.user?.username, avatar: post.user?.profilePicture },
        time: 'Recently',
        text: post.text,
        image: '',
        likes: post.likes?.length || 0,
        liked: post.likes?.some((id) => id === user.id),
        comments: (post.comments || []).map((comment) => ({
          id: comment._id,
          user: { id: comment.user?._id, name: comment.user?.name, username: comment.user?.username, avatar: comment.user?.profilePicture },
          text: comment.text
        })),
        tags: []
      })))
    }).catch((requestError) => setError(requestError.message))
  }

  const logout = () => {
    localStorage.removeItem('connectly-token')
    localStorage.removeItem('connectly-user')
    setCurrentUser(null)
    setProfile(null)
  }

  const addPost = async (text) => {
    try {
      const response = await api.post('/posts', { text })
      const post = response.data.post
      setPosts((oldPosts) => [{
        id: post._id,
        user: { id: post.user?._id, name: post.user?.name, username: post.user?.username, avatar: post.user?.profilePicture },
        time: 'Just now',
        text: post.text,
        image: '',
        likes: 0,
        liked: false,
        comments: [],
        tags: []
      }, ...oldPosts])
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const removePost = async (id) => {
    if (!window.confirm('Delete this post?')) return
    try {
      await api.delete(`/posts/${id}`)
      setPosts((oldPosts) => oldPosts.filter((post) => post.id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const toggleLike = async (id) => {
    try {
      const response = await api.post(`/posts/${id}/like`)
      setPosts((oldPosts) => oldPosts.map((post) => post.id === id
        ? { ...post, liked: response.data.liked, likes: response.data.likes }
        : post))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const addComment = async (postId, text) => {
    try {
      const response = await api.post(`/posts/${postId}/comment`, { text })
      const comment = response.data.comment
      setPosts((oldPosts) => oldPosts.map((post) => post.id === postId
        ? {
          ...post,
          comments: [...post.comments, {
            id: comment._id,
            user: { id: comment.user?._id, name: profile?.name, username: profile?.username, avatar: profile?.avatar },
            text: comment.text
          }]
        }
        : post))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const deleteComment = () => window.alert('Comment deletion is not included in this simple project.')
  const toggleSaved = () => window.alert('Bookmarks are not included in this simple project.')
  const toggleFollow = () => {}
  const toggleCommunity = () => {}
  const markRead = () => {}
  const saveProfile = (nextProfile) => {
    setProfile(nextProfile)
    setCurrentUser(nextProfile)
  }

  const value = {
    currentUser,
    profile,
    posts,
    people,
    communities: [],
    followedUsers: [],
    joinedCommunities: [],
    savedIds: [],
    notices: [],
    query,
    loading,
    error,
    setQuery,
    setSession,
    logout,
    addPost,
    removePost,
    toggleLike,
    toggleSaved,
    addComment,
    deleteComment,
    toggleFollow,
    toggleCommunity,
    markRead,
    saveProfile
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
