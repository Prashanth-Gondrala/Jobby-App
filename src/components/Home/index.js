import {Component} from 'react'
import {Link} from 'react-router-dom'

import './index.css'

import Header from '../Header'

class Home extends Component {
  render() {
    return (
      <div className="home-app-container">
        <Header />
        <div className="home-page-container">
          <h1 className="home-page-heading">
            Find The Job That Fits Your Life
          </h1>
          <p className="home-page-description">
            Millions of people are searching for jobs, salary information,
            company reviews. Find the job that fits your abilities and
            potential.
          </p>
          <Link to="/jobs" className="find-job-button">
            <button className="find-jobs-button" type="button">
              Find Jobs
            </button>
          </Link>
        </div>
      </div>
    )
  }
}

export default Home
