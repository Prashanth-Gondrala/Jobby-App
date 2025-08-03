import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'

import './index.css'

import Header from '../Header'
import JobsCard from '../JobsCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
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
    searchInput: '',
    profileApiStatus: apiStatusConstants.initial,
    jobsApiUrlStatus: apiStatusConstants.initial,
    profileData: {},
    jobsData: {},
    employmentType: [],
    salaryRange: '',
  }

  componentDidMount() {
    this.getProfileData()
    this.getJobs()
  }

  getProfileData = async () => {
    this.setState({profileApiStatus: apiStatusConstants.inProgress})
    const profileApiUrl = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(profileApiUrl, options)
    const fetchedData = await response.json()

    if (response.ok === true) {
      const updatedData = {
        name: fetchedData.profile_details.name,
        profileImageUrl: fetchedData.profile_details.profile_image_url,
        shortBio: fetchedData.profile_details.short_bio,
      }
      this.setState({
        profileData: updatedData,
        profileApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({profileApiStatus: apiStatusConstants.failure})
    }
  }

  getJobs = async () => {
    const {employmentType, salaryRange, searchInput} = this.state

    this.setState({jobsApiUrlStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const jobsApiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentType.join(
      ',',
    )}&minimum_package=${salaryRange}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(jobsApiUrl, options)
    const fetchedData = await response.json()

    if (response.ok === true) {
      const updatedData = fetchedData.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobsData: updatedData,
        jobsApiUrlStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({jobsApiUrlStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onChangeEmploymentId = event => {
    const {checked} = event.target

    this.setState(prevState => {
      const updatedEmploymentType = checked
        ? [...prevState.employmentType, event.target.id]
        : prevState.employmentType.filter(each => each !== event.target.id)
      return {employmentType: updatedEmploymentType}
    }, this.getJobs)
  }

  onChangeSalaryRangeId = event => {
    this.setState({salaryRange: event.target.id}, this.getJobs)
  }

  onChangeEnter = event => {
    if (event.key === 'Enter') {
      this.getJobs()
    }
  }

  renderSerachInputContainer = () => {
    const {searchInput} = this.state
    return (
      <div className="search-input-container">
        <input
          className="search-input"
          type="search"
          placeholder="Search"
          onChange={this.onChangeSearchInput}
          onKeyDown={this.onChangeEnter}
          value={searchInput}
        />
        <button
          className="searchButton"
          type="button"
          data-testid="searchButton"
          onClick={this.getJobs}
        >
          <BsSearch className="search-icon" />
        </button>
      </div>
    )
  }

  renderProfileCard = () => {
    const {profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData

    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-image" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderEmploymentType = () => {
    const {employmentType} = this.state
    return (
      <ul className="employment-type-container">
        <h1 className="employment-type-heading">Type of Employment</h1>
        <ul className="employment-type-list-items">
          {employmentTypesList.map(eachEmploymentType => (
            <li
              className="employment-type"
              key={eachEmploymentType.employmentTypeId}
            >
              <input
                className="checkbox-input"
                type="checkbox"
                name="employmentType"
                id={eachEmploymentType.employmentTypeId}
                checked={employmentType.includes(
                  eachEmploymentType.employmentTypeId,
                )}
                onChange={this.onChangeEmploymentId}
              />
              <label
                className="employment"
                htmlFor={eachEmploymentType.employmentTypeId}
              >
                {eachEmploymentType.label}
              </label>
            </li>
          ))}
        </ul>
      </ul>
    )
  }

  renderSalaryrange = () => {
    const {salaryRange} = this.state
    return (
      <ul className="salary-range-container">
        <h1 className="salary-range-heading">Salary Range</h1>
        <ul className="salary-range-list-items">
          {salaryRangesList.map(eachSalaryRange => (
            <li
              className="salary-range-item"
              key={eachSalaryRange.salaryRangeId}
            >
              <input
                className="radio-input"
                type="radio"
                name="salaryRange"
                id={eachSalaryRange.salaryRangeId}
                onChange={this.onChangeSalaryRangeId}
                checked={salaryRange === eachSalaryRange.salaryRangeId}
              />
              <label
                htmlFor={eachSalaryRange.salaryRangeId}
                className="salary-range"
              >
                {eachSalaryRange.label}
              </label>
            </li>
          ))}
        </ul>
      </ul>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderRetryView = () => (
    <button
      type="button"
      className="retry-button"
      onClick={this.getProfileData}
    >
      Retry
    </button>
  )

  renderJobsFailureView = () => (
    <div className="jobs-failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="jobs-failure-image"
      />
      <h1 className="jobs-failure-heading">Oops! Something Went Wrong</h1>
      <p className="jobs-failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button className="retry-button" type="button" onClick={this.getJobs}>
        Retry
      </button>
    </div>
  )

  renderAllJobs = () => {
    const {jobsData} = this.state

    return (
      <ul className="jobs-data-list-items">
        {jobsData.map(eachJob => (
          <JobsCard jobsCardDetails={eachJob} key={eachJob.id} />
        ))}
      </ul>
    )
  }

  renderNoJobsView = () => (
    <div className="no-jobs-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="No jobs"
        className="no-jobs-image"
      />
      <h1 className="no-jobs-heading">No Jobs Found</h1>
      <p className="no-jobs-description">
        We could not find any jobs. Try other filters.
      </p>
    </div>
  )

  renderJobsView = () => {
    const {jobsData} = this.state

    const jobsDataLength = jobsData.length === 0

    return jobsDataLength ? this.renderNoJobsView() : this.renderAllJobs()
  }

  renderViewOnProfileApiStatus = () => {
    const {profileApiStatus} = this.state

    switch (profileApiStatus) {
      case apiStatusConstants.success:
        return this.renderProfileCard()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderRetryView()
      default:
        return null
    }
  }

  renderViewOnJobsApiStatus = () => {
    const {jobsApiUrlStatus} = this.state

    switch (jobsApiUrlStatus) {
      case apiStatusConstants.success:
        return this.renderJobsView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="jobs-route-container">
          <div className="profile-checkbox-container">
            <div className="search-input-container-sm-view">
              {this.renderSerachInputContainer()}
            </div>
            {this.renderViewOnProfileApiStatus()}
            <hr className="separator" />
            {this.renderEmploymentType()}
            <hr className="separator" />
            {this.renderSalaryrange()}
          </div>
          <div className="jobs-cards-container">
            <div className="search-input-container-lg-view">
              {this.renderSerachInputContainer()}
            </div>
            {this.renderViewOnJobsApiStatus()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
