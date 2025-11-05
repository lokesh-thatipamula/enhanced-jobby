const LocationItem = props => {
  const {locationDetails, addTheLocation} = props
  const {locationId, label} = locationDetails

  const onClickLocation = () => {
    addTheLocation(locationId)
  }

  return (
    <li>
      <input type="checkbox" id={locationId} onChange={onClickLocation} />
      <label htmlFor={locationId}>{label}</label>
    </li>
  )
}

export default LocationItem
