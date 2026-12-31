const Notification = ({ success, error }) => {
  if (success) {
    return <div className="msg success">{success}</div>
  }
  if (error) {
    return <div className="msg error">{error}</div>
  }
  return null
}

export default Notification
