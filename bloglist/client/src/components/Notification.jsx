import { useNotification } from '../stores/notificationStore'

const Notification = () => {
  const notification = useNotification()

  if (!notification) {
    return null
  }

  return (
    <div className={`msg ${notification.type}`}>{notification.message}</div>
  )
}

export default Notification
