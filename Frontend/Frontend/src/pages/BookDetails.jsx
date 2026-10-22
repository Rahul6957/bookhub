import { useParams } from 'react-router-dom'

function BookDetails() {
  const { bookId } = useParams()

  return (
    <section className="page-shell">
      <h1>Book details</h1>
      <p>Details for book {bookId} will appear here.</p>
    </section>
  )
}

export default BookDetails
