import React from "react"
import { FaBarsStaggered } from "react-icons/fa6"
import LogOutBtn from "../LogoutBtn/LogOutBtn"
import { useMainHooks } from "../../Context/ContextApi"
import { FaLongArrowAltRight } from "react-icons/fa"

export default function Navbar() {
  const { showsideBars, setShowsideBars } = useMainHooks()
  const { resSideBar, setResSideBar } = useMainHooks()

  return (
    <div className="">
      <div className="NavbarTop flex items-center justify-between p-2">
        <div className="SideBar sideBarIcons flex items-center gap-5">
          {showsideBars === "hideBars001" ? (
            <button
              className="cursor-pointer"
              onClick={() => setShowsideBars("showBars001")}>
              <FaLongArrowAltRight size={21} />
            </button>
          ) : (
            <button
              className=" cursor-pointer"
              onClick={() => setShowsideBars("hideBars001")}>
              <FaBarsStaggered size={19} />
            </button>
          )}

          <span
            className="ResSideBar"
            onClick={() => setResSideBar(!resSideBar)}>
            <FaBarsStaggered  />
          </span>

          <h1 className="font-semibold text-xl">Dashboard</h1>
        </div>

        <div className="mr-3">
          <LogOutBtn />
        </div>
      </div>
    </div>
  )
}
