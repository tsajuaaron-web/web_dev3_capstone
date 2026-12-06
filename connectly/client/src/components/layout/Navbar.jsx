import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand, Button } from '../common/UI'

export function Navbar() {
  return <nav className="landing-nav" aria-label="Main navigation">
    <Brand />
    <div className="landing-links"><a href="#about">Our community</a><a href="#features">Why Connectly</a></div>
    <div className="landing-actions"><Link to="/login" className="login-link">Log in</Link><Link to="/register"><Button>Create account <ArrowRight size={16} /></Button></Link></div>
  </nav>
}
