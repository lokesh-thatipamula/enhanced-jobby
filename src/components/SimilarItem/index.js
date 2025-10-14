import {FaStar} from 'react-icons/fa'
import {MdWork, MdLocationOn} from 'react-icons/md'

import './index.css'

const SimilarItem = props => {
  const {similarDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarDetails

  return (
    <li className="each-similar">
      <div className="first-line">
        <img
          className="company-logo"
          src={companyLogoUrl}
          alt="similar job company logo"
        />
        <div>
          <h1 className="title">{title}</h1>
          <div className="d-flex">
            <FaStar className="star-icon" />
            <p>{rating}</p>
          </div>
        </div>
      </div>
      <h1>Description</h1>
      <p>{jobDescription}</p>
      <div className="location-and-employment j-c-sb">
        <div className="d-flex">
          <MdLocationOn className="icon" />
          <p>{location}</p>
        </div>
        <div className="d-flex">
          <MdWork className="icon" />
          <p>{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarItem
