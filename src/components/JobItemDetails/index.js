import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import {FaStar, FaExternalLinkAlt} from 'react-icons/fa'
import {MdWork, MdLocationOn} from 'react-icons/md'

import Header from '../Header'
import SkillItem from '../SkillItem'
import SimilarItem from '../SimilarItem'

import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class JobItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstant.initial,
    jobDetails: {},
    similarJobs: [],
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiStatusConstant.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const token = Cookies.get('jwt_token')

    const jobDataUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(jobDataUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const jobDetails = data.job_details
      const similarJobsData = data.similar_jobs

      const formattedJobDetails = {
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        id: jobDetails.id,
        jobDescription: jobDetails.job_description,
        skills: jobDetails.skills.map(each => ({
          imageUrl: each.image_url,
          name: each.name,
        })),
        lifeAtCompany: {
          description: jobDetails.life_at_company.description,
          imageUrl: jobDetails.life_at_company.image_url,
        },
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        title: jobDetails.title,
      }
      const formattedSimilarJobs = similarJobsData.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      }))
      this.setState({
        apiStatus: apiStatusConstant.success,
        jobDetails: formattedJobDetails,
        similarJobs: formattedSimilarJobs,
      })
    } else {
      this.setState({apiStatus: apiStatusConstant.failure})
    }
  }

  renderSkills = () => {
    const {jobDetails} = this.state
    const {skills} = jobDetails

    return (
      <div>
        <h1>Skills</h1>
        <ul className="skills-container">
          {skills.map(each => (
            <SkillItem key={each.name} skillDetails={each} />
          ))}
        </ul>
      </div>
    )
  }

  renderLAC = () => {
    const {jobDetails} = this.state
    const {lifeAtCompany} = jobDetails
    const {description, imageUrl} = lifeAtCompany

    return (
      <div>
        <h1>Life At Company</h1>
        <div className="lac-content">
          <p>{description}</p>
          <img className="lac-image" src={imageUrl} alt="life at company" />
        </div>
      </div>
    )
  }

  renderSimilarJobs = () => {
    const {similarJobs} = this.state

    return (
      <div className="similar-jobs">
        <h1>Similar Jobs</h1>
        <ul className="skills-container">
          {similarJobs.map(each => (
            <SimilarItem key={each.id} similarDetails={each} />
          ))}
        </ul>
      </div>
    )
  }

  failureView = () => (
    <div>
      <Header />
      <div className="zero-products">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
        />
        <h1>Oops! Something Went Wrong</h1>
        <p>We cannot seem to find the page you are looking for.</p>
        <button type="button" className="same-btn" onClick={this.getJobDetails}>
          Retry
        </button>
      </div>
    </div>
  )

  loaderView = () => (
    <div className="including-header">
      <Header />
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </div>
  )

  render() {
    const {jobDetails, apiStatus} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
    } = jobDetails

    switch (apiStatus) {
      case apiStatusConstant.success:
        return (
          <div className="job-details-bg">
            <Header />
            <div className="job-details-content">
              <div>
                <div className="first-line">
                  <img
                    className="company-logo"
                    src={companyLogoUrl}
                    alt="job details company logo"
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
                  <div className="title-and-anchor">
                    <h1 className="title">Description</h1>
                    <div className="d-flex">
                      <a className="anchor-item" href={companyWebsiteUrl}>
                        Visit
                      </a>
                      <FaExternalLinkAlt className="jd-icon" />
                    </div>
                  </div>
                  <p>{jobDescription}</p>
                </div>
              </div>
              {this.renderSkills()}
              {this.renderLAC()}
            </div>
            {this.renderSimilarJobs()}
          </div>
        )
      case apiStatusConstant.failure:
        return this.failureView()
      case apiStatusConstant.inProgress:
        return this.loaderView()
      default:
        return null
    }
  }
}
export default JobItemDetails
