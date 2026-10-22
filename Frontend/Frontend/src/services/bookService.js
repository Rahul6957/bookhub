import axios from 'axios'

const BOOKS_API_URL = '/api/books'

export async function getBooks() {
  const response = await axios.get(BOOKS_API_URL)
  return response.data
}
