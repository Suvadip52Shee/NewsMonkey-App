import React from 'react'
// export default NewsItem

const NewsItem = (props)=>{
    let { title, description, imageUrl, newsUrl, author, date, source } = props;
    return (
      <div className="my-3">
        <div className="card" style={{ position: 'relative' }}>

          {/* Badge in top-right corner */}
          <span
            className="badge rounded-pill bg-danger"
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              zIndex: '1'
            }}
          >
            {source}
          </span>

          {/* Image */}
          <img
            src={
              !imageUrl
                ? "https://image.cnbcfm.com/api/v1/image/107099147-NYSE-Trading-Floor-OB-Photo-220804-CC-PRESS-4.jpg?v=1730846839&w=1920&h=1080"
                : imageUrl
            }
            className="card-img-top"
            alt="News Thumbnail"
          />

          {/* Card Body */}
          <div className="card-body">
            <h5 className="card-title">{title ? title.slice(0, 45) : ""}...</h5>
            <p className="card-text">{description ? description.slice(0, 88) : ""}...</p>

            <p className="card-text">
              <small className="text-body-secondary">
                By {!author ? "Unknown" : author} on {new Date(date).toGMTString()}
              </small>
            </p>

            <a
              rel="noreferrer"
              href={newsUrl}
              target="_blank"
              className="btn btn-sm btn-primary"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    )
  }
export default NewsItem

