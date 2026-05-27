import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import Cookies from 'js-cookie'
import { PulseLoader } from 'react-spinners'
import { BsFillStarFill } from 'react-icons/bs'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const BookItemDetails = () => {
  const [bookDetails, setBookDetails] = useState({})
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  
  const { id } = useParams()

  const getBookDetails = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/book-hub/books/${id}`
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
        const updatedData = {
          id: fetchedData.book_details.id,
          authorName: fetchedData.book_details.author_name,
          coverPic: fetchedData.book_details.cover_pic,
          aboutBook: fetchedData.book_details.about_book,
          rating: fetchedData.book_details.rating,
          readStatus: fetchedData.book_details.read_status,
          title: fetchedData.book_details.title,
          aboutAuthor: fetchedData.book_details.about_author,
        }
        setBookDetails(updatedData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [id])

  useEffect(() => {
    const fetchBookDetails = async () => {
      await getBookDetails()
    }
    fetchBookDetails()
  }, [getBookDetails])

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#0284c7" size={15} />
    </div>
  )

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickRetry={getBookDetails} />
  )

  const renderBookDetailsView = () => {
    const {
      coverPic,
      title,
      authorName,
      rating,
      readStatus,
      aboutBook,
      aboutAuthor,
    } = bookDetails

    return (
      <div className="book-details-card">
        {/* Book Header Section */}
        <div className="book-details-header">
          <img
            src={coverPic}
            alt={title}
            className="book-details-cover-image"
          />
          <div className="book-details-text-container">
            <h1 className="book-details-title">{title}</h1>
            <p className="book-details-author">{authorName}</p>
            <div className="book-details-rating-container">
              <span className="rating-label">Avg Rating</span>
              <BsFillStarFill className="star-icon" />
              <span className="rating-value">{rating}</span>
            </div>
            <p className="book-details-status">
              Status: <span className="status-highlight">{readStatus}</span>
            </p>
          </div>
        </div>
        
        <hr className="divider-line" />

        {/* About Book Section */}
        <div className="book-description-section">
          <h1 className="section-title">About Book</h1>
          <p className="section-description">{aboutBook}</p>
        </div>

        {/* About Author Section */}
        <div className="book-description-section">
          <h1 className="section-title">About Author</h1>
          <p className="section-description">{aboutAuthor}</p>
        </div>
      </div>
    )
  }

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderBookDetailsView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="book-details-route-container">
      <HeaderComponent />
      <div className="book-details-content-container">
        {renderContent()}
      </div>
      <Footer />
    </div>
  )
}

export default BookItemDetails
