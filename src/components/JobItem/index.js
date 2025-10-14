import {Link} from 'react-router-dom'

import {FaStar} from 'react-icons/fa'
import {MdWork, MdLocationOn} from 'react-icons/md'

import './index.css'

const JobItem = props => {
  const {jobDesc} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    id,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDesc

  return (
    <Link to={`/jobs/${id}`} className="item-link">
      <li className="each-job">
        <div className="first-line">
          <img
            className="company-logo"
            src={companyLogoUrl}
            alt="company logo"
          />
          <div>
            <h1 className="title">{title}</h1>
            <div className="d-flex">
              <FaStar className="star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>
        <div className="second-line">
          <div className="location-and-employment">
            <div className="d-flex">
              <MdLocationOn className="icon" />
              <p>{location}</p>
            </div>
            <div className="d-flex">
              <MdWork className="icon" />
              <p>{employmentType}</p>
            </div>
          </div>
          <p>{packagePerAnnum}</p>
        </div>
        <hr className="line" />
        <div>
          <h1 className="title">Description</h1>
          <p>{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobItem
