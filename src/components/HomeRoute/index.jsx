import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import { PulseLoader } from 'react-spinners'

import HeaderComponent from '../HeaderComponent'
import Footer from '../Footer'
import TopRatedBookItem from '../TopRatedBookItem'
import SomethingWentWrongComponent from '../SomethingWentWrongComponent'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const HomeRoute = () => {
  const [topRatedBooks, setTopRatedBooks] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  
  const navigate = useNavigate()

  const getTopRatedBooks = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/book-hub/top-rated-books'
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
          authorName: eachBook.author_name,
          coverPic: eachBook.cover_pic,
          title: eachBook.title,
        }))
        setTopRatedBooks(updatedData)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [])

  useEffect(() => {
    const fetchTopRatedBooks = async () => {
      await getTopRatedBooks()
    }
    fetchTopRatedBooks()
  }, [getTopRatedBooks])

  const onClickFindBooks = () => {
    navigate('/shelf')
  }

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <PulseLoader color="#0284c7" size={15} />
    </div>
  )

  const renderFailureView = () => (
    <SomethingWentWrongComponent onClickRetry={getTopRatedBooks} />
  )

  const renderSuccessView = () => {
    const settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 4,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    }

    const SliderComponent = typeof Slider === 'function' ? Slider : Slider.default

    return (
      <div className="top-rated-carousel-container">
        <SliderComponent {...settings}>
          {topRatedBooks.map(eachBook => (
            <TopRatedBookItem key={eachBook.id} bookDetails={eachBook} />
          ))}
        </SliderComponent>
      </div>
    )
  }

  const renderHomeContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="home-route-container">
      <HeaderComponent />
      <div className="home-content-container">
        <h1 className="home-heading">Find Your Next Great Read</h1>
        <p className="home-description">
          You are in the right place. Tell us what titles or genres you have enjoyed in
          the past, and we will give you the perfect recommendation.
        </p>
        <button
          type="button"
          className="find-books-mobile-btn"
          onClick={onClickFindBooks}
        >
          Find Books
        </button>

        <div className="top-rated-books-section">
          <div className="top-rated-header">
            <h2 className="top-rated-heading">Top Rated Books</h2>
            <button
              type="button"
              className="find-books-desktop-btn"
              onClick={onClickFindBooks}
            >
              Find Books
            </button>
          </div>
          {renderHomeContent()}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default HomeRoute
