import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import './index.css'

import Header from '../Header'
import JobItemDetailsCard from '../JobItemDetailsCard'

const apiStatusConstants = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
  initial: 'INITIAL',
}

class JobItemDetails extends Component {
  state = {
    jobItemDetailsApiUrlStatus: apiStatusConstants.initial,
    jobDetails: {},
    lifeAtCompany: {},
    skills: {},
    similarJobs: {},
  }

  componentDidMount() {
    this.getJobItemDetails()
  }

  getJobItemDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')

    this.setState({jobItemDetailsApiUrlStatus: apiStatusConstants.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jobItemUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(jobItemUrl, options)
    const fetchedData = await response.json()

    if (response.ok === true) {
      const updatedJobDetailsData = {
        companyLogoUrl: fetchedData.job_details.company_logo_url,
        companyWebsiteUrl: fetchedData.job_details.company_website_url,
        employmentType: fetchedData.job_details.employment_type,
        id: fetchedData.job_details.id,
        jobDescription: fetchedData.job_details.job_description,
        location: fetchedData.job_details.location,
        packagePerAnnum: fetchedData.job_details.package_per_annum,
        rating: fetchedData.job_details.rating,
        title: fetchedData.job_details.title,
      }

      const updatedLifeAtCompanyData = {
        description: fetchedData.job_details.life_at_company.description,
        imageUrl: fetchedData.job_details.life_at_company.image_url,
      }

      const updatedSkillsData = fetchedData.job_details.skills.map(
        eachSKill => ({
          name: eachSKill.name,
          imageUrl: eachSKill.image_url,
        }),
      )

      const updatedSimilarJobsData = fetchedData.similar_jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        rating: eachJob.rating,
        title: eachJob.title,
      }))

      this.setState({
        jobDetails: updatedJobDetailsData,
        lifeAtCompany: updatedLifeAtCompanyData,
        skills: updatedSkillsData,
        similarJobs: updatedSimilarJobsData,
        jobItemDetailsApiUrlStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({jobItemDetailsApiUrlStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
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
      <button className="retry-button" type="button">
        Retry
      </button>
    </div>
  )

  renderJobItemDetailsView = () => {
    const {jobDetails, skills, lifeAtCompany, similarJobs} = this.state
    return (
      <JobItemDetailsCard
        jobItemDetails={jobDetails}
        key={jobDetails.id}
        skillDetails={skills}
        lifeAtCompany={lifeAtCompany}
        similarJobDetails={similarJobs}
      />
    )
  }

  renderViewOnAPiStatus = () => {
    const {jobItemDetailsApiUrlStatus} = this.state

    switch (jobItemDetailsApiUrlStatus) {
      case apiStatusConstants.success:
        return this.renderJobItemDetailsView()
      case apiStatusConstants.failure:
        return this.renderJobsFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderViewOnAPiStatus()}
      </>
    )
  }
}

export default JobItemDetails
