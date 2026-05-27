import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import { PulseLoader } from 'react-spinners'
import { BsSearch, BsFillStarFill } from 'react-icons/bs'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'
import NoBooksComponent from '../NoBooksComponent'

import './index.css'

const bookshelvesList = [
  {
    id: '22526c8e-680e-4419-a0e9-b0b5c47c7c11',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '37fa3db3-43f2-4c3e-82d2-d26f2f2d6931',
    value: 'READ',
    label: 'Read',
  },
  {
    id: '561d0af9-3cec-426d-9721-35ed8d7e9c3c',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: '907edca1-9274-471e-b7f1-215f187a4096',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookShelvesRoute = () => {
  const [booksList, setBooksList] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [activeShelf, setActiveShelf] = useState('ALL')
  const [activeShelfLabel, setActiveShelfLabel] = useState('All')
  const [searchInput, setSearchInput] = useState('')
  const [searchText, setSearchText] = useState('')

  const getBooks = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf}&search=${searchText}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      if (response.ok === true) {
        const fetchedData = await response.json()
        const updatedData = fetchedData.books.map(eachBook => ({
          id: eachBook.id,
          title: eachBook.title,
          readStatus: eachBook.read_status,
          rating: eachBook.rating,
          authorName: eachBook.author_name,
          coverPic: eachBook.cover_pic,
        }))
        setBooksList(updatedData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [activeShelf, searchText])

  useEffect(() => {
    const fetchBooks = async () => {
      await getBooks()
    }
    fetchBooks()
  }, [getBooks])

  const onChangeSearchInput = (event) => {
    setSearchInput(event.target.value)
  }

  const onSearchSubmit = (event) => {
    event.preventDefault()
    setSearchText(searchInput)
  }

  const onKeyDownSearch = (event) => {
    if (event.key === 'Enter') {
      setSearchText(searchInput)
    }
  }

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#0284c7" size={15} />
    </div>
  )

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickRetry={getBooks} />
  )

  const renderBooksView = () => {
    if (booksList.length === 0) {
      return <NoBooksComponent searchText={searchText} />
    }

    return (
      <ul className="books-list-grid">
        {booksList.map(eachBook => {
          const { id, title, readStatus, rating, authorName, coverPic } = eachBook
          return (
            <li className="book-list-item" key={id} data-testid="bookItem">
              <Link to={`/books/${id}`} className="book-item-link">
                <img
                  src={coverPic}
                  alt={title}
                  className="book-item-image"
                />
                <div className="book-item-details">
                  <h1 className="book-item-title">{title}</h1>
                  <p className="book-item-author">{authorName}</p>
                  <div className="book-item-rating-container">
                    <span className="rating-label">Avg Rating</span>
                    <BsFillStarFill className="star-icon" />
                    <span className="rating-value">{rating}</span>
                  </div>
                  <p className="book-item-status">
                    Status: <span className="status-highlight">{readStatus}</span>
                  </p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  const renderShelfContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderBooksView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="bookshelves-route-container">
      <HeaderComponent />
      <div className="bookshelves-content-container">
        {/* Desktop Sidebar */}
        <div className="bookshelves-sidebar">
          <h1 className="sidebar-heading">Bookshelves</h1>
          <ul className="sidebar-shelves-list">
            {bookshelvesList.map(eachShelf => {
              const isActive = activeShelf === eachShelf.value
              const onClickShelf = () => {
                setActiveShelf(eachShelf.value)
                setActiveShelfLabel(eachShelf.label)
              }
              return (
                <li className="sidebar-shelf-item" key={eachShelf.id}>
                  <button
                    type="button"
                    className={`shelf-button ${isActive ? 'active-shelf-button' : ''}`}
                    onClick={onClickShelf}
                  >
                    {eachShelf.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Main Section */}
        <div className="bookshelves-main-section">
          {/* Header Row */}
          <div className="bookshelves-header-row">
            <h1 className="shelf-books-heading">{activeShelfLabel} Books</h1>
            <form className="search-input-container" onSubmit={onSearchSubmit}>
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={onChangeSearchInput}
                onKeyDown={onKeyDownSearch}
              />
              <button
                type="submit"
                className="search-icon-btn"
                data-testid="searchButton"
              >
                <BsSearch className="search-icon" />
              </button>
            </form>
          </div>

          {/* Mobile Shelves Bar */}
          <div className="mobile-shelves-bar">
            <h2 className="mobile-shelves-heading">Bookshelves</h2>
            <div className="mobile-shelves-buttons">
              {bookshelvesList.map(eachShelf => {
                const isActive = activeShelf === eachShelf.value
                const onClickShelf = () => {
                  setActiveShelf(eachShelf.value)
                  setActiveShelfLabel(eachShelf.label)
                }
                return (
                  <button
                    type="button"
                    key={eachShelf.id}
                    className={`mobile-shelf-btn ${isActive ? 'active-mobile-shelf-btn' : ''}`}
                    onClick={onClickShelf}
                  >
                    {eachShelf.label}
                  </button>
                )}
              )}
            </div>
          </div>

          {/* Books Display */}
          <div className="shelf-books-content">
            {renderShelfContent()}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default BookShelvesRoute
