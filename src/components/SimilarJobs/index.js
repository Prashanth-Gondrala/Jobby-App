import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const SimilarJobs = props => {
  const {similarJobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = similarJobDetails

  return (
    <li className="similar-job-container">
      <div className="company-logo-and-title-container">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          key="company_logo_url"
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
      <h1 className="description-heading">Description</h1>
      <p className="job-description">{jobDescription}</p>
      <div className="location-employmentType-container">
        <MdLocationOn className="location-icon" />
        <p className="location">{location}</p>
        <BsBriefcaseFill className="employment-type-icon" />
        <p className="employment-type">{employmentType}</p>
      </div>
    </li>
  )
}

export default SimilarJobs
