import './index.css'

const SkillsDetails = props => {
  const {skillsItemDetails} = props
  const {name, imageUrl} = skillsItemDetails

  return (
    <li className="skill-item">
      <img src={imageUrl} alt="name" className="skill-image" />
      <p className="skill-name">{name}</p>
    </li>
  )
}

export default SkillsDetails
