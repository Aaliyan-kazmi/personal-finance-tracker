import React from "react"
import { FaWallet } from "react-icons/fa6"
import { AiOutlineRise, AiOutlineFall } from "react-icons/ai"
import PieChart from "../Apexcharts/PieChart"
import { FiPlusCircle } from "react-icons/fi"
import { CiImageOn } from "react-icons/ci"
import { IoIosArrowRoundForward } from "react-icons/io"
import { useMainHooks } from "../../../Context/ContextApi"

export default function DashboardContent({ transactionsdata }) {
  const { menuAccordion, setMenuAccordion } = useMainHooks()
  // console.log(transactionsdata)

  const TotalIncome = transactionsdata.reduce((sum, item) => {
    if (item.type === "income") {
      return sum + item.amount
    }
    return sum
  }, 0)

  const TotalExpense = transactionsdata.reduce((sum, item) => {
    if (item.type === "expense") {
      return sum + item.amount
    }
    return sum
  }, 0)
  // const Total = TotalExpense - TotalIncome
  // console.log("Expense", TotalExpense)
  // console.log("income", TotalIncome)
  // console.log("Total amount:--- ", Total)

  const Total = Math.max(TotalIncome - TotalExpense, 0)

  const { popupShow, setPopupShow } = useMainHooks()

  return (
    <div className="mt-3 bg-white">
      <div className="AnalyticsDashboard">
        <div className="Expense_Top p-2 mb-2 flex justify-between items-center">
          <div className="deshboard_Heading">
            <h3 className="text-xl font-bold text-[#495057]">Good Morning,</h3>
            <p className="text-[#878a99] font-semibold mt-1">
              Here's what's happening with your store today.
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

        <div className=" mt-3">
          <div className="TotalArea flex gap-3">
            <div className="TotalAreaBalance flex gap-3.5 items-center">
              <div className="Wallet_image">
                <FaWallet size={20} />
              </div>
              <div>
                <p className=" font-semibold text-[#878a99]">Total Balance</p>
                <h3 className="text-2xl font-semibold">${Total}</h3>
              </div>
            </div>
            <div className="TotalAreaBalance flex gap-3.5 items-center">
              <div className="Wallet_image bg-[#fc5e02]!">
                <FaWallet size={20} />
              </div>
              <div>
                <p className=" font-semibold text-[#878a99]">Total Income</p>
                <h3 className="text-2xl font-semibold">${TotalIncome}</h3>
              </div>
            </div>
            <div className="TotalAreaBalance flex gap-3.5 items-center">
              <div className="Wallet_image bg-[#f22833]!">
                <FaWallet size={20} />
              </div>
              <div>
                <p className=" font-semibold text-[#878a99]">Total Expense</p>
                <h3 className="text-2xl font-semibold">${TotalExpense}</h3>
              </div>
            </div>
          </div>

          <div className="Recently_area">
            <div className="Recently">
              <div className="flex mb-2 justify-between pl-2 pr-2">
                <h1 className="mt-1 Recently-Transition  text-xl font-semibold mb-1">
                  Recently Transition
                </h1>
                <div
                  className="SeeAllBtn"
                  onClick={() => setMenuAccordion("TransactionHistory001")}>
                  See All
                  <IoIosArrowRoundForward
                    size={20}
                    className="mt-0.5 SeeAllBtnres"
                  />
                </div>
              </div>
              <div className="SyedKazmi">
                <div className="All_Expenses Recently-data">
                  {transactionsdata.slice(0, 3).map((Recently_data, i) => {
                    return (
                      <div
                        className="expenseArea"
                        id={Recently_data.id}
                        key={i}>
                        <div className="flex gap-4">
                          <div className="logoImageExpenses">
                            {Recently_data.icon === "" ? (
                              <p>
                                <CiImageOn size={20} />
                              </p>
                            ) : (
                              <p className="text-xl">{Recently_data.icon}</p>
                            )}
                          </div>
                          <div className="expensesData">
                            <h1 className="text-lg font-semibold">
                              {Recently_data.source}
                            </h1>
                            <p className="text-sm font-semibold text-[#495057]">
                              {Recently_data.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-6 items-center">
                          {Recently_data.type === "income" ? (
                            <div
                              className={`amuontExpense  flex gap-1 items-center ${Recently_data.type === "income" ? "amuontIncome" : null}`}>
                              <h3>+ {Recently_data.amount}</h3>
                              <AiOutlineRise size={18} className="mt-1" />
                            </div>
                          ) : (
                            <div
                              className={`amuontExpense  flex gap-1 items-center`}>
                              <h3>- {Recently_data.amount}</h3>
                              <AiOutlineFall size={18} className="mt-1" />
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="Recently RecentlyPipChart">
              <h1 className="text-xl mb-2 font-semibold">Financial Overview</h1>
              <div className=" p-2 flex ">
                <PieChart
                  TotalExpense={TotalExpense}
                  TotalIncome={TotalIncome}
                  Total={Total}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
