import './index.css'

const NoBooksComponent = ({ searchText }) => {
  return (
    <div className="no-books-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-books-view.png"
        alt="no books"
        className="no-books-image"
      />
      <h1 className="no-books-heading">
        Your search for {searchText ? `"${searchText}"` : 'this'} did not match any books. Please try again.
      </h1>
    </div>
  )
}

export default NoBooksComponent
