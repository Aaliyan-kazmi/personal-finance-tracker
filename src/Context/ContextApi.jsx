import { createContext, useContext, useState } from "react"

export const BioContext = createContext()

export const BioProvider = ({ children }) => {
  const [popupShow, setPopupShow] = useState(false)
  const [authUid, setAuthUid] = useState(null)
  const [loading, setLoading] = useState(false)
  const [menuAccordion, setMenuAccordion] = useState("DashboardArea001")
  const [expenseToggle, setExpenseToggle] = useState("ActiveIncome")
  const [showsideBars, setShowsideBars] = useState("showBars001")
  const [userName, setUserName] = useState("")
  const [resSideBar, setResSideBar] = useState(false)
  // console.log(resSideBar)

  return (
    <BioContext.Provider
      value={{
        userName,
        setUserName,
        authUid,
        setAuthUid,
        popupShow,
        setPopupShow,
        loading,
        setLoading,
        menuAccordion,
        setMenuAccordion,
        expenseToggle,
        setExpenseToggle,
        showsideBars,
        setShowsideBars,
        resSideBar,
        setResSideBar,
      }}>
      {children}
    </BioContext.Provider>
  )
}

export const useMainHooks = () => {
  return useContext(BioContext)
}
