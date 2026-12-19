import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './AuthStyles.module.css'

export default function LoginForm({ role = 'student' }) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(event) {
    event.preventDefault()
    navigate(role === 'teacher' ? '/teacher/dashboard' : '/dashboard')
  }

  return (
    <form className={styles.formArea} onSubmit={handleLogin}>
      <h1 className={styles.formTitle}>{role === 'teacher' ? 'TEACHER LOGIN' : 'LOGIN'}</h1>

      <div className={styles.fieldRow}>
        <span className={`${styles.fieldLabel} ${styles.lightLabel}`}>Username</span>
        <input
          className={styles.input}
          type="text"
          placeholder="Optional"
          value={username}
          onChange={event => setUsername(event.target.value)}
        />
      </div>

      <div className={styles.fieldRow}>
        <span className={`${styles.fieldLabel} ${styles.lightLabel}`}>Password</span>
        <input
          className={styles.input}
          type="password"
          placeholder="Optional"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
      </div>

      <button type="submit" className={`${styles.submitBtn} ${styles.lightSubmit}`}>
        {role === 'teacher' ? 'Open Teacher Dashboard' : 'Open Student Dashboard'}
      </button>
    </form>
  )
}