import { Link } from 'react-router-dom'
import './index.css'

const TopRatedBookItem = ({ bookDetails }) => {
  const { id, authorName, coverPic, title } = bookDetails

  return (
    <Link to={`/books/${id}`} className="top-rated-book-link-item">
      <div className="top-rated-book-card">
        <div className="top-rated-book-image-container">
          <img
            src={coverPic}
            alt={title}
            className="top-rated-book-cover-image"
          />
        </div>
        <h1 className="top-rated-book-title">{title}</h1>
        <p className="top-rated-book-author">{authorName}</p>
      </div>
    </Link>
  )
}

export default TopRatedBookItem
