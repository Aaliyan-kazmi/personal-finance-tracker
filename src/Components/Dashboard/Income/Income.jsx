import React, { useState } from "react"
import Barchart from "../Apexcharts/Barchart"
import { MdEdit } from "react-icons/md"
import { AiOutlineFall } from "react-icons/ai"
import { AiOutlineRise } from "react-icons/ai"

import { MdDelete } from "react-icons/md"
import MixedColumnCharts from "../Apexcharts/MixedColumnCharts "
import { deleteDoc, doc } from "firebase/firestore"
import { db } from "../../../firebase/firebase"
import { useMainHooks } from "../../../Context/ContextApi"
import { toast } from "react-toastify"
import UpdateMoney from "../UpdateMoney/UpdateMoney"
import { FiPlusCircle } from "react-icons/fi"

export default function Income({ incomes, DeleteRow }) {
  // console.log("incomes:-----", incomes)
  // console.log(DeleteRow)

  const { authUid, popupShow, setPopupShow } = useMainHooks()
  const [editData, setEditData] = useState(null)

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
      <div className="Expense">
        <div className="Expense_Top p-2 flex justify-between items-center">
          <div className="deshboard_Heading">
            <h3 className="text-2xl font-semibold text-[#495057]">
              Income Overview
            </h3>
            <p className="text-[#878a99] mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
            </p>
          </div>
          <div className="AddBtnMoney">
            <button
              className="cursor-pointer"
              onClick={() => setPopupShow(!popupShow)}>
              <FiPlusCircle className="FiPlusCircle" />
              Add Amount
            </button>
          </div>
        </div>

        <div className="customer_impression_charts">
          <div className="">
            <MixedColumnCharts incomes={incomes} />
          </div>
        </div>

        <div className="Report_Expense">
          <div className="">
            <h1 className="text-2xl font-semibold mb-3 pl-3 pt-2">
              All Income
            </h1>
          </div>
          <div className="All_Expenses">
            {incomes.map((inData, i) => {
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
                    <div className="amuontExpense amuontIncome flex gap-1 items-center">
                      <h3>+ {inData.amount}</h3>
                      <AiOutlineRise size={18} className="mt-1" />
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
