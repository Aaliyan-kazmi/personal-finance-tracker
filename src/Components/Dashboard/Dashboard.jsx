import React, { useEffect, useState } from "react"
import Navbar from "../Navbar/Navbar"
import SideBar from "./Sidebar/Sidebar"
import Income from "./Income/Income"
import DashboardContent from "./DashboardContent/DashboardContent"
import { useMainHooks } from "../../Context/ContextApi"
import Expense from "./Expense/Expense"
// import Profile from "./Profile/Profile"
import { collection, getDocs } from "@firebase/firestore"
import { db } from "../../firebase/firebase"
import AddAmount from "./AddMoney/AddAmount"
import RecentlyTransition from "./RecentlyTransition/RecentlyTransition"

export default function Dashboard() {
  const { menuAccordion, authUid, popupShow, setExpenseToggle, showsideBars } =
    useMainHooks()
  const [transactionsdata, setTransactionsData] = useState([])

  useEffect(() => {
    if (authUid && !popupShow) {
      FirebaseDataGet()
    }
    // if (authUid) {
    //   FirebaseDataGet()
    // }
  }, [authUid, popupShow])

  useEffect(() => {
    // console.log(transactionsdata)
  }, [transactionsdata])

  const FirebaseDataGet = async () => {
    try {
      // const transactionsCollection = collection(
      //   db,
      //   "users",
      //   authUid,
      //   "transactions",
      // )
      const querySnapshot = await getDocs(
        collection(db, "users", authUid, "transactions"),
      )
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))

      // console.log("Firebase Data-:", data)
      setTransactionsData(data)
    } catch (error) {
      console.log(error)
    }
  }

  const incomes = transactionsdata.filter((item) => item.type === "income")
  const expenses = transactionsdata.filter((item) => item.type === "expense")

  // console.log("Checked Data", transactionsdata)

  return (
    <div className="bg-[#F3F3F9]">
      <SideBar />

      <div
        className={`Dashboard  ${showsideBars === "showBars001" ? "" : "DashboardSetting"}`}>
        <Navbar />
        <div className="Dashboard-Inner">
          {menuAccordion === "DashboardArea001" && (
            <DashboardContent transactionsdata={transactionsdata} />
          )}
          {menuAccordion === "Income001" && (
            <Income incomes={incomes} DeleteRow={FirebaseDataGet} />
          )}
          {menuAccordion === "Expense001" && (
            <Expense expenses={expenses} DeleteRow={FirebaseDataGet} />
          )}
          {menuAccordion === "TransactionHistory001" && (
            <RecentlyTransition
              transactionsdata={transactionsdata}
              DeleteRow={FirebaseDataGet}
            />
          )}
          {/* {menuAccordion === "Profile001" && <Profile />} */}
        </div>
      </div>
      {popupShow && <AddAmount />}
    </div>
  )
}
