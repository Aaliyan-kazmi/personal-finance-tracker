import "./App.css"
import "./Login.css"
import { Routes, Route, Navigate } from "react-router-dom"
import Signup from "./Page/Signup"
import ErrorPage from "./Page/ErrorPage"
import Login from "./Page/Login"
import FinanceTracker from "./Page/FinanceTracker"
import { useEffect, useState } from "react"
import { auth } from "./firebase/firebase"
import { useMainHooks } from "./Context/ContextApi"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null)
  const { setUserName, setAuthUid } = useMainHooks()

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserName(user.displayName)
        setIsAuthenticated(true)
        setAuthUid(user.uid)
      } else {
        setUserName("")
        setIsAuthenticated(false)
      }
      // console.log(user.displayName)
    })
    return () => unsubscribe()
  }, [])
  // console.log(isAuthenticated)

  if (isAuthenticated === null) {
    return null
  }

  return (
    <div className="App">
      <Routes>
        <Route
          path="/signup"
          element={isAuthenticated ? <Navigate to="/" /> : <Signup />}
        />
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" /> : <Login />}
        />

        <Route
          path="/"
          element={
            isAuthenticated ? <FinanceTracker /> : <Navigate to="/login" />
          }
        />

        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<Navigate to="/error" />} />
      </Routes>
    </div>
  )
}

export default App
