import './index.css'

const SomethingWentWrongComponent = ({ onClickRetry }) => {
  return (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="failure-image"
      />
      <p className="failure-description">
        Something went wrong. Please try again
      </p>
      <button type="button" className="retry-button" onClick={onClickRetry}>
        Try Again
      </button>
    </div>
  )
}

export default SomethingWentWrongComponent
