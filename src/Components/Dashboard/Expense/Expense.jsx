import React, { useState } from "react"
import Barchart from "../Apexcharts/Barchart"
import { MdEdit } from "react-icons/md"
import { deleteDoc, doc } from "firebase/firestore"
import { AiOutlineFall } from "react-icons/ai"
import { db } from "../../../firebase/firebase"
import { MdDelete } from "react-icons/md"
import { useMainHooks } from "../../../Context/ContextApi"
import UpdateMoney from "../UpdateMoney/UpdateMoney"
import { FiPlusCircle } from "react-icons/fi"
import { toast } from "react-toastify"

export default function Expense({ expenses, DeleteRow }) {
  // console.log(expenses)
  // console.log("delete", DeleteRow)

  const { authUid, popupShow, setPopupShow, expenseToggle } = useMainHooks()
  const [editData, setEditData] = useState(null)
  // console.log("taha Work fail", expenseToggle)

  const Edit_btn = (data) => {
    setEditData(data)
  }

  const Delete_btn = async (id) => {
    const isConfirm = window.confirm("Delete this record?")
    if (!isConfirm) return

    try {
      await deleteDoc(doc(db, "users", authUid, "transactions", id))
      DeleteRow()
      toast.success("Successfully deleted!")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="mt-3">
      <div className="Expense p-2">
        <div className="Expense_Top p-2 flex justify-between items-center">
          <div className="deshboard_Heading">
            <h3 className="text-2xl font-semibold text-[#495057]">
              Expense Overview
            </h3>
            <p className="text-[#878a99] mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
            </p>
          </div>
          <div className="AddBtnMoney">
            <button
              className="cursor-pointer"
              onClick={() => setPopupShow(!popupShow)}>
              <FiPlusCircle className="" />
              Add Amount
            </button>
          </div>
        </div>

        <div className="customer_impression_charts">
          <div className="">
            <Barchart Expense={expenses} />
          </div>
        </div>

        <div className="Report_Expense">
          <div className="">
            <h1 className="text-2xl font-semibold mb-3 pl-3 pt-2">
              All Expense
            </h1>
          </div>
          <div className="All_Expenses">
            {expenses.map((inData, i) => {
              return (
                <div className="expenseArea" id={inData.id} key={i}>
                  <div className="flex gap-4">
                    <div className="logoImageExpenses">
                      {inData.icon === "" ? (
                        <img src={inData.icon} alt="" />
                      ) : (
                        <p className="text-xl">{inData.icon}</p>
                      )}
                    </div>
                    <div className="expensesData">
                      <h1 className="text-lg font-semibold">{inData.source}</h1>
                      <p className="text-sm font-semibold text-[#495057]">
                        {inData.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-center ResSetTable">
                    <div className="amuontExpense  flex gap-1 items-center">
                      <h3>+ {inData.amount}</h3>
                      <AiOutlineFall size={18} className="mt-1" />
                    </div>
                    <div className="flex gap-3 items-center">
                      <button
                        className="cursor-pointer"
                        onClick={() => Edit_btn(inData)}>
                        <MdEdit color="blue" size={20} />
                      </button>

                      <button
                        className="cursor-pointer"
                        onClick={() => Delete_btn(inData.id)}>
                        <MdDelete color="red" size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      {editData && (
        <UpdateMoney
          editData={editData}
          setEditData={setEditData}
          DeleteRow={DeleteRow}
        />
      )}
    </div>
  )
}
// btn btn-soft-info btn-sm
