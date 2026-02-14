import React from "react"
import { FaUser } from "react-icons/fa"
import { signOut } from "firebase/auth"
import { useNavigate } from "react-router-dom"
import { auth } from "../../firebase/firebase"
import { toast } from "react-toastify"

export default function LogOutBtn() {
  const navigate = useNavigate("")

  const Logout = async () => {
    await signOut(auth)
    toast.success("LogOut successful!")
    navigate("/login")
  }
  return (
    <button
      onClick={Logout}
      className="flex items-center gap-3 font-semibold  cursor-pointer">
      <FaUser size={16} />
      Logout
    </button>
  )
}
