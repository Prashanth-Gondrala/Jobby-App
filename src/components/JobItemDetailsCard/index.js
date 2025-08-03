import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'

import './index.css'

import SkillsDetails from '../SkillsDetails'
import SimilarJobs from '../SimilarJobs'

const JobItemDetailsCard = props => {
  const {jobItemDetails, skillDetails, lifeAtCompany, similarJobDetails} = props
  const {
    companyLogoUrl,
    companyWebsiteUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobItemDetails

  const {description, imageUrl} = lifeAtCompany

  return (
    <div className="jobs-details-container">
      <div className="job-item-details-card">
        <div className="company-logo-title-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-and-rating-container">
            <h1 className="company-title">{title}</h1>
            <div className="rating-container">
              <FaStar className="star-icon" />
              <p className="rating" key="rating">
                {rating}
              </p>
            </div>
          </div>
        </div>
        <div className="location-and-salary-package-container">
          <div className="location-employmentType-container">
            <MdLocationOn className="location-icon" />
            <p className="location" key="location">
              {location}
            </p>
            <BsBriefcaseFill className="employment-type-icon" />
            <p className="employment-type" key="employment_type">
              {employmentType}
            </p>
          </div>
          <p className="salary-package">{packagePerAnnum}</p>
        </div>
        <hr className="separator-line" />
        <div className="description-and-visit-link-container">
          <h1 className="heading">Description</h1>
          <a href={companyWebsiteUrl} className="visit-link">
            Visit
          </a>
        </div>
        <p className="description">{jobDescription}</p>
        <h1 className="heading">Skills</h1>
        <ul className="skill-list-items">
          {skillDetails.map(eachSkill => (
            <SkillsDetails skillsItemDetails={eachSkill} key={eachSkill.name} />
          ))}
        </ul>
        <h1 className="heading">Life at Company</h1>
        <div className="description-image-container">
          <p className="description" key="job_description">
            {description}
          </p>
          <img
            src={imageUrl}
            alt="life at company"
            className="life-at-company-image"
          />
        </div>
      </div>
      <h1 className="similar-jobs-heading">Similar Jobs</h1>
      <ul className="similar-jobs">
        {similarJobDetails.map(eachSimilarJob => (
          <SimilarJobs
            similarJobDetails={eachSimilarJob}
            key={eachSimilarJob.id}
          />
        ))}
      </ul>
      <Link to="/jobs" className="back-button-link-item">
        <button className="back-button" type="button">
          Back
        </button>
      </Link>
    </div>
  )
}

export default JobItemDetailsCard
