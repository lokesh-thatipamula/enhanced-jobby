const CheckBoxItem = props => {
  const {checkboxDetails, addToTypes} = props
  const {employmentTypeId, label} = checkboxDetails

  const onClickCheckbox = () => {
    addToTypes(employmentTypeId)
  }

  return (
    <li>
      <input type="checkbox" id={employmentTypeId} onChange={onClickCheckbox} />
      <label htmlFor={employmentTypeId}>{label}</label>
    </li>
  )
}

export default CheckBoxItem
