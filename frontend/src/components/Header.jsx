import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <nav>
      <h1>Ethiotrip</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/destination">Destination</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><button>Book Now</button></li>
      </ul>
    </nav>
  )
}
