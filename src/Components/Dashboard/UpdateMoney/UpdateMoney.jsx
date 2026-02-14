import React, { useState } from "react"
import { useMainHooks } from "../../../Context/ContextApi"
import { RxCross2 } from "react-icons/rx"
import { FaRegImage } from "react-icons/fa6"
import EmojiPicker from "emoji-picker-react"
import { toast } from "react-toastify"
import { db } from "../../../firebase/firebase"
import { doc, updateDoc } from "firebase/firestore"
import moment from "moment"

export default function UpdateMoney({ setEditData, editData, DeleteRow }) {
  //   console.log("props drilling",selectDate )

  const [selectDate, setSelectDate] = useState(
    editData.date
      ? moment(editData.date, "DD-MM-YYYY").format("YYYY-MM-DD")
      : "",
  )

  // console.log(setPopupShow)
  const [showPicker, setShowPicker] = useState(false)
  const [selectdEmojy, setSelectdEmojy] = useState(editData.icon)
  const [source, setSource] = useState(editData.source)
  const [amount, setAmount] = useState(editData.amount)
  const { popupShow, setPopupShow, loading, setLoading, authUid } =
    useMainHooks()

  const HandleChangeFrom = async (e) => {
    e.preventDefault()

    const updatedData = {
      source,
      amount: Number(amount),
      date: selectDate,
      icon: selectdEmojy,
    }
    setLoading(true)
    try {
      await updateDoc(
        doc(db, "users", authUid, "transactions", editData.id),
        updatedData,
      )
      toast.success("Updated successfully")
      DeleteRow()
      setLoading(false)
      setEditData(null)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  return (
    <div className="OverLay">
      <div className="OverLayPopup">
        <div className="AddM0neyArea">
          <div className=" flex items-center justify-between">
            <h1 className="text-lg font-semibold capitalize">
              Add {editData.type}
            </h1>
            <button
              className="cursor-pointer"
              onClick={() => setEditData(false)}>
              <RxCross2 size={20} />
            </button>
          </div>
          {/* form Area */}
          <form action="" onSubmit={HandleChangeFrom}>
            <div className="relative mt-3">
              <div className="flex items-center justify-between">
                {/* EmojiPicker Field */}
                <div
                  className="Emojy_area  p-2 flex items-center gap-3 cursor-pointer"
                  onClick={() => setShowPicker(!showPicker)}>
                  <div className="bg-[#F3F3F9] p-2.5 rounded-3xl">
                    {selectdEmojy ? (
                      <p className="text-[20px]">{selectdEmojy}</p>
                    ) : (
                      <FaRegImage size={20} />
                    )}
                  </div>

                  {showPicker && (
                    <div
                      className="setEmojy"
                      onClick={(e) => e.stopPropagation()}>
                      <EmojiPicker
                        onEmojiClick={(e) => {
                          setSelectdEmojy(e.emoji)
                          setShowPicker(false)
                        }}
                      />
                    </div>
                  )}

                  <h4 className="font-semibold">Pick Icon </h4>
                </div>
              </div>

              <div className="Income-Source-field">
                <label htmlFor="Income01" className="capitalize">
                  {editData.type} Source
                </label>
                <input
                  type="text"
                  id="Income01"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                />
              </div>

              <div className="Income-Source-field">
                <label htmlFor="">Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              {/* Date Field */}
              <div className="Income-Source-field">
                <label htmlFor="">Date</label>
                <input
                  type="date"
                  value={selectDate}
                  onChange={(e) => setSelectDate(e.target.value)}
                />
              </div>

              <div className="BtnAmmount items-center  mt-2 flex justify-end ">
                <button
                  type="submit"
                  disabled={loading}
                  className="addmonerBtn p-1.5 bg-blue-800 rounded cursor-pointer text-white">
                  {loading ? " upload..." : "Update"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
