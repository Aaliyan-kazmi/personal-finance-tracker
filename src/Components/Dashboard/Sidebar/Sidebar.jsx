import React from "react"
import avatar from "../../../assets/image/avatar-3.jpg"
import { IoIosSpeedometer } from "react-icons/io"
import { AiOutlineRise } from "react-icons/ai"
import { AiOutlineFall } from "react-icons/ai"
import LogOutBtn from "../../LogoutBtn/LogOutBtn"
import { useMainHooks } from "../../../Context/ContextApi"
import { GrTransaction } from "react-icons/gr"
import { RxCross2 } from "react-icons/rx"

export default function SideBar() {
  const {
    menuAccordion,
    setMenuAccordion,
    setExpenseToggle,
    showsideBars,
    resSideBar,
    setResSideBar,
    // setUserName,
    userName,
  } = useMainHooks()
  // console.log(userName)

  return (
    <div
      className={`Sidebar SidebarResActive ${showsideBars === "showBars001" ? "" : "Sidebaractive"}
        ${resSideBar ? "SidebarResActive_show" : ""}`}>
      <div className="sideBarheeder mt-5  flex flex-col justify-center">
        <div className="p-2 RXCross ">
          <RxCross2 size={20} onClick={() => setResSideBar(!resSideBar)} />
        </div>
        <div className="userprofile">
          <div
            className={`userLogo ${showsideBars === "showBars001" ? "" : "UserActiveSide"}`}>
            <img src={avatar} alt="" />
          </div>
          {showsideBars === "showBars001" ? (
            <h3 className="mt-2 font-semibold text-2xl">{userName}</h3>
          ) : (
            ""
          )}
        </div>
        <div className="mt-2">
          <ul className="deshboard-list mt-3">
            <li
              className={`listUnoder ${menuAccordion === "DashboardArea001" ? "listActive" : null}`}
              onClick={() => setMenuAccordion("DashboardArea001")}>
              <IoIosSpeedometer size={22} />
              <h3
                className={`font-semibold icons ${showsideBars === "showBars001" ? "" : "hidden"}`}>
                Dashboard
              </h3>
            </li>
            <li
              className={`listUnoder ${menuAccordion === "Income001" ? "listActive" : null}`}
              onClick={() => {
                setMenuAccordion("Income001")
                setExpenseToggle("ActiveIncome")
              }}>
              <AiOutlineRise size={22} />
              <h3
                className={`font-semibold icons ${showsideBars === "showBars001" ? "" : "hidden"}`}>
                Income
              </h3>
            </li>
            <li
              className={`listUnoder ${menuAccordion === "Expense001" ? "listActive" : null}`}
              onClick={() => {
                setMenuAccordion("Expense001")
                setExpenseToggle("ActiveExpense")
              }}>
              <AiOutlineFall size={22} />
              <h3
                className={`font-semibold icons ${showsideBars === "showBars001" ? "" : "hidden"}`}>
                Expense
              </h3>
            </li>

            <li
              className={`listUnoder ${menuAccordion === "TransactionHistory001" ? "listActive" : null}`}
              onClick={() => {
                setMenuAccordion("TransactionHistory001")
              }}>
              <GrTransaction size={17} />
              <h3
                className={`font-semibold icons ${showsideBars === "showBars001" ? "" : "hidden"}`}>
                Transaction
              </h3>
            </li>

            {/* <li
              className={`listUnoder ${menuAccordion === "Profile001" ? "listActive" : null}`}
              onClick={() => setMenuAccordion("Profile001")}>
              <FaRegCircleUser size={20} className="" />
              <h3 className="font-semibold">Profile</h3>
            </li> */}
            {showsideBars === "showBars001" ? (
              <li className="listUnoder logOutByn">
                <LogOutBtn />
              </li>
            ) : (
              ""
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
