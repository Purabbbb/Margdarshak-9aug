import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './AuthStyles.module.css'

export default function SignupForm({ role = 'student' }) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  function handleSignup(event) {
    event.preventDefault()
    navigate(role === 'teacher' ? '/teacher/dashboard' : '/dashboard')
  }

  return (
    <form className={styles.formArea} onSubmit={handleSignup}>
      <h1 className={styles.formTitle}>{role === 'teacher' ? 'TEACHER SIGN UP' : 'SIGN UP'}</h1>

      <div className={styles.fieldRow}>
        <span className={`${styles.fieldLabel} ${styles.darkLabel}`}>Username</span>
        <input
          className={styles.input}
          type="text"
          placeholder="Optional"
          value={username}
          onChange={event => setUsername(event.target.value)}
        />
      </div>

      <div className={styles.fieldRow}>
        <span className={`${styles.fieldLabel} ${styles.darkLabel}`}>Password</span>
        <input
          className={styles.input}
          type="password"
          placeholder="Optional"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
      </div>

      <div className={styles.fieldRow}>
        <span className={`${styles.fieldLabel} ${styles.darkLabel}`}>Confirm Pass</span>
        <input
          className={styles.input}
          type="password"
          placeholder="Optional"
          value={confirmPassword}
          onChange={event => setConfirmPassword(event.target.value)}
        />
      </div>

      <button type="submit" className={`${styles.submitBtn} ${styles.darkSubmit}`}>
        {role === 'teacher' ? 'Open Teacher Dashboard' : 'Open Student Dashboard'}
      </button>
    </form>
  )
}