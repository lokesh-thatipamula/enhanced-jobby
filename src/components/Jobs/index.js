import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {BsSearch} from 'react-icons/bs'

import Header from '../Header'
import CheckboxItem from '../CheckboxItem'
import JobItem from '../JobItem'
import RadioItem from '../RadioItem'
import LocationItem from '../LocationItem'

import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const locationsList = [
  {
    label: 'Hyderabad',
    locationId: 'HYDERABAD',
  },
  {
    label: 'Bangalore',
    locationId: 'BANGALORE',
  },
  {
    label: 'Chennai',
    locationId: 'CHENNAI',
  },
  {
    label: 'Delhi',
    locationId: 'DELHI',
  },
  {
    label: 'Mumbai',
    locationId: 'MUMBAI',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    profile: {},
    jobsData: [],
    searchInput: '',
    jobType: [],
    packageRange: '',
    jobLocations: [],
    apiStatus: apiStatusConstant.initial,
    profileApiStatus: apiStatusConstant.initial,
  }

  componentDidMount() {
    this.getProfile()
    this.getRelatedJobs()
  }

  onSearchingJob = evt => {
    this.setState({searchInput: evt.target.value})
  }

  onClickingSearch = () => {
    this.getRelatedJobs()
  }

  addToTypes = id => {
    const {jobType} = this.state
    if (jobType.includes(id)) {
      this.setState(
        {jobType: jobType.filter(each => each !== id)},
        this.getRelatedJobs,
      )
    } else {
      jobType.push(id)
      this.setState({jobType}, this.getRelatedJobs)
    }
  }

  addTheLocation = id => {
    const {jobLocations} = this.state
    if (jobLocations.includes(id)) {
      this.setState(
        {jobLocations: jobLocations.filter(each => each !== id)},
        this.getRelatedJobs,
      )
    } else {
      jobLocations.push(id)
      this.setState({jobLocations}, this.getRelatedJobs)
    }
  }

  changeRadio = id => {
    this.setState({packageRange: id}, this.getRelatedJobs)
  }

  getProfile = async () => {
    this.setState({profileApiStatus: apiStatusConstant.inProgress})
    const token = Cookies.get('jwt_token')
    const profileUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(profileUrl, options)

    if (response.ok === true) {
      const data = await response.json()
      const profileDetails = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        profileApiStatus: apiStatusConstant.success,
        profile: profileDetails,
      })
    } else {
      this.setState({profileApiStatus: apiStatusConstant.failure})
    }
  }

  getProfileCard = () => {
    const {profile} = this.state
    const {name, profileImageUrl, shortBio} = profile

    return (
      <div className="profile-card-bg">
        <img src={profileImageUrl} alt="profile" />
        <h1 className="name">{name}</h1>
        <p className="bio">{shortBio}</p>
      </div>
    )
  }

  getRelatedJobs = async () => {
    this.setState({apiStatus: apiStatusConstant.inProgress})
    const {searchInput, packageRange, jobType, jobLocations} = this.state

    const token = Cookies.get('jwt_token')
    const jobsApiUrl = `https://apis.ccbp.in/jobs?employment_type=${jobType.join(
      ',',
    )}&minimum_package=${packageRange}&search=${searchInput}&location=${jobLocations.join(
      ',',
    )}`

    console.log(jobsApiUrl)
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }
    const response = await fetch(jobsApiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      const formattedData = data.jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
        id: each.id,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        title: each.title,
      }))
      this.setState({
        apiStatus: apiStatusConstant.success,
        jobsData: formattedData,
      })
    } else {
      this.setState({apiStatus: apiStatusConstant.failure})
    }
  }

  getZeroProductPage = () => (
    <div className="zero-products">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
    </div>
  )

  renderFailureView = () => (
    <div className="zero-products">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" className="same-btn" onClick={this.getRelatedJobs}>
        Retry
      </button>
    </div>
  )

  renderRetryButton = () => (
    <button className="same-btn" type="button" onClick={this.getProfile}>
      Retry
    </button>
  )

  renderLoaderView = () => (
    <div className="loader-view" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  render() {
    const {jobsData, searchInput, apiStatus, profileApiStatus} = this.state

    return (
      <div>
        <Header />
        <div className="jobs-content">
          <div className="filters">
            {profileApiStatus === apiStatusConstant.success &&
              this.getProfileCard()}
            {profileApiStatus === apiStatusConstant.failure &&
              this.renderRetryButton()}
            {profileApiStatus === apiStatusConstant.inProgress &&
              this.renderLoaderView()}
            <hr className="line" />
            <h1 className="filter-heading">Type of Employment</h1>
            <ul>
              {employmentTypesList.map(each => (
                <CheckboxItem
                  key={each.employmentTypeId}
                  checkboxDetails={each}
                  addToTypes={this.addToTypes}
                />
              ))}
            </ul>
            <hr className="line" />
            <h1 className="filter-heading">Salary Range</h1>
            <ul>
              {salaryRangesList.map(each => (
                <RadioItem
                  key={each.salaryRangeId}
                  radioDetails={each}
                  changeRadio={this.changeRadio}
                />
              ))}
            </ul>
            <hr className="line" />
            <h1 className="filter-heading">Location</h1>
            <ul>
              {locationsList.map(each => (
                <LocationItem
                  key={each.locationId}
                  locationDetails={each}
                  addTheLocation={this.addTheLocation}
                />
              ))}
            </ul>
          </div>
          <div className="jobs-container">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                className="search-input"
                onChange={this.onSearchingJob}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={this.onClickingSearch}
              >
                <BsSearch />
              </button>
            </div>
            {apiStatus === apiStatusConstant.success && (
              <ul>
                {jobsData.length === 0
                  ? this.getZeroProductPage()
                  : jobsData.map(each => (
                      <JobItem key={each.id} jobDesc={each} />
                    ))}
              </ul>
            )}
            {apiStatus === apiStatusConstant.failure &&
              this.renderFailureView()}
            {apiStatus === apiStatusConstant.inProgress &&
              this.renderLoaderView()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
