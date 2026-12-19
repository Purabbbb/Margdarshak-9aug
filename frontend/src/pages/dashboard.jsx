import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UploadPage from './UploadPage.jsx'
import DashboardPage from './DashboardPage.jsx'
import styles from '../components/AuthStyles.module.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const [analysis, setAnalysis] = useState(null)
  const [resumeFile, setResumeFile] = useState(null)
  const [activeTab, setActiveTab] = useState('profile')

  function handleLogout() {
    navigate('/', { replace: true })
  }

  function handleAnalysisComplete(data, file = null) {
    if (data && data.analysis) {
      setAnalysis(data.analysis)
      setResumeFile(data.file || file)
    } else {
      setAnalysis(data)
      setResumeFile(file)
    }
    setActiveTab('profile')
  }

  function handleResetAnalysis() {
    setAnalysis(null)
    setResumeFile(null)
    setActiveTab('profile')
  }

  if (analysis) {
    return (
      <DashboardPage
        analysis={analysis}
        resumeFile={resumeFile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onReset={handleResetAnalysis}
      />
    )
  }

  return (
    <div className={styles.dashboardShell}>
      <header className={styles.dashboardTopBar}>
        <div className={styles.dashboardBrand}>
          <img src="/margdarshak_logo.png" alt="MargDarshak" className={styles.dashboardLogo} />
          <div>
            <div className={styles.dashboardTitle}>MargDarshak</div>
            <div className={styles.dashboardSubtitle}>Resume Analysis Platform</div>
          </div>
        </div>

        <div className={styles.dashboardUserBlock}>
          <span className={styles.dashboardUserLabel}>Portal</span>
          <span className={styles.dashboardUserValue}>Student</span>
        </div>

        <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
          Home
        </button>
      </header>

      <div className={styles.dashboardWorkspace}>
        <UploadPage compact onAnalysisComplete={handleAnalysisComplete} />
      </div>
    </div>
  )
}
