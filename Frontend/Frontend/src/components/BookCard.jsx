import { Link } from 'react-router-dom'

function BookCard({ book }) {
  const bookId = book.id ?? book._id
  const price =
    typeof book.price === 'number'
      ? new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: 'USD',
        }).format(book.price)
      : 'Price unavailable'

  return (
    <article className="book-card">
      <h2>{book.title}</h2>
      {book.author && <p>By {book.author}</p>}
      <p>{price}</p>
      {bookId != null && <Link to={`/books/${bookId}`}>View details</Link>}
    </article>
  )
}

export default BookCard
