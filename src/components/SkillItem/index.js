import './index.css'

const SkillItem = props => {
  const {skillDetails} = props
  const {imageUrl, name} = skillDetails

  return (
    <li className="each-skill">
      <img src={imageUrl} alt={name} />
      <p className="skill-name">{name}</p>
    </li>
  )
}

export default SkillItem
