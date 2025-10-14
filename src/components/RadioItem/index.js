const RadioItem = props => {
  const {radioDetails, changeRadio} = props
  const {salaryRangeId, label} = radioDetails

  const onClickRadio = () => {
    changeRadio(salaryRangeId)
  }

  return (
    <li>
      <input
        type="radio"
        id={salaryRangeId}
        name="salary_range"
        onClick={onClickRadio}
      />
      <label htmlFor={salaryRangeId}>{label}</label>
    </li>
  )
}

export default RadioItem
