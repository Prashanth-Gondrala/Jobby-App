import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {Link} from 'react-router-dom'

import './index.css'

const JobsCard = props => {
  const {jobsCardDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
    id,
  } = jobsCardDetails

  return (
    <Link to={`/jobs/${id}`} className="link-item">
      <li className="job-card-container">
        <div className="company-logo-and-title-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-and-rating-container">
            <h1 className="company-title">{title}</h1>
            <div className="rating-container">
              <FaStar className="star-icon" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="location-and-salary-package-container">
          <div className="location-employmentType-container">
            <MdLocationOn className="location-icon" />
            <p className="location">{location}</p>
            <BsBriefcaseFill className="employment-type-icon" />
            <p className="employment-type">{employmentType}</p>
          </div>
          <p className="salary-package">{packagePerAnnum}</p>
        </div>
        <hr className="separator-line" />
        <h1 className="description-heading">Description</h1>
        <p className="job-description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobsCard
