import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="page-shell home-hero">
      <h1>Find your next favorite book.</h1>
      <p>Browse the BookHub catalog and discover a new story to take home.</p>
      <Link className="primary-link" to="/books">
        Browse books
      </Link>
    </section>
  )
}

export default Home
