import React, { useState } from "react"
import { useMainHooks } from "../../../Context/ContextApi"
import { RxCross2 } from "react-icons/rx"
import { FaRegImage } from "react-icons/fa6"
import EmojiPicker from "emoji-picker-react"
import { DatePicker } from "antd"
import { toast } from "react-toastify"
import { db } from "../../../firebase/firebase"
import { addDoc, collection } from "firebase/firestore"
import moment from "moment"

export default function AddAmount() {
  const { popupShow, setPopupShow } = useMainHooks()
  // console.log(setPopupShow)
  const [showPicker, setShowPicker] = useState(false)
  const [selectdEmojy, setSelectdEmojy] = useState("")
  // const [expenseToggle, setExpenseToggle] = useState("ActiveIncome")
  const { expenseToggle, setExpenseToggle } = useMainHooks()

  const [source, setSource] = useState("")
  const [amount, setAmount] = useState("")
  const [selectDate, setSelectDate] = useState("")
  const { loading, setLoading, authUid } = useMainHooks()

  const HandleChangeFrom = async (e) => {
    e.preventDefault()

    if (amount === "" || source === "" || selectDate === "") {
      toast.error("Invalid Input! Please fill all fields.")
      return
    }

    const financialRecords = {
      type: expenseToggle === "ActiveIncome" ? "income" : "expense",
      icon: selectdEmojy,
      source: source,
      amount: Number(amount),
      date: selectDate,
      createdAt: new Date(),
    }
    // console.log(financialRecords)
    // firebase work start
    setLoading(true)
    try {
      const transactionsCollection = collection(
        db,
        "users",
        authUid,
        "transactions",
      )
      await addDoc(transactionsCollection, financialRecords)
      toast.success("success")
      setLoading(false)
      setPopupShow(false)
      setSelectDate("")
      setSelectdEmojy("")
      setAmount("")
      setSource("")
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }
  // console.log(authUid)

  return (
    <div className="OverLay">
      <div className="OverLayPopup">
        <div className="AddM0neyArea">
          <div className=" flex items-center justify-between">
            <h1 className="text-lg font-semibold">
              Add
              {expenseToggle === "ActiveExpense" ? " Expense" : " Income"}
            </h1>
            <button
              className="cursor-pointer"
              onClick={() => setPopupShow(!popupShow)}>
              <RxCross2 size={20} />
            </button>
          </div>
          {/* form Area */}
          <form action="" onSubmit={HandleChangeFrom}>
            <div className="relative mt-3">
              <div className="flex flex-wrap items-center justify-between">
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

                {/* "Income Btn": "Expense Btn" Field */}

                <div className="Two-btn">
                  <div onClick={() => setExpenseToggle("ActiveExpense")}>
                    <button
                      type="button"
                      className={
                        expenseToggle === "ActiveExpense" ? "btnExpense" : ""
                      }>
                      Expense
                    </button>
                  </div>
                  <div onClick={() => setExpenseToggle("ActiveIncome")}>
                    <button
                      type="button"
                      className={
                        expenseToggle === "ActiveIncome" ? "btnIncome" : ""
                      }>
                      Income
                    </button>
                  </div>
                </div>
              </div>

              {/* "Income Source": "Expense Source" Field */}

              <div className="Income-Source-field">
                <label htmlFor="Income01">
                  {expenseToggle === "ActiveIncome"
                    ? "Income Source"
                    : "Expense Source"}
                </label>
                <input
                  type="text"
                  id="Income01"
                  placeholder={
                    expenseToggle === "ActiveIncome"
                      ? "Freelance, Salary... "
                      : "Rent, Food..."
                  }
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                />
              </div>

              {/* Amount Field */}
              <div className="Income-Source-field">
                <label htmlFor="">Amount</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              {/* Date Field */}
              <div className="Income-Source-field">
                <label htmlFor="">Date</label>

                <DatePicker
                  placeholder="select date"
                  value={selectDate ? moment(selectDate, "DD-MM-YYYY") : null}
                  onChange={(e) => {
                    if (e) {
                      const dateFrom = e.format("DD-MM-YYYY")
                      // console.log(dateFrom)
                      setSelectDate(dateFrom)
                    } else {
                      setSelectDate("")
                    }
                  }}
                />
              </div>

              <div className="BtnAmmount items-center  mt-2 flex justify-end ">
                <button
                  type="submit"
                  disabled={loading}
                  className="addmonerBtn p-1.5 bg-blue-800 rounded cursor-pointer text-white">
                  {loading ? " upload..." : "Add Amount"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
