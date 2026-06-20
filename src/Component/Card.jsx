import "../App.css";

import { useState } from "react";

function Card() {
  const [UserName, setUserName] = useState("");
  const [UserAge, setAge] = useState("");
  const [UserCibil, setCibil] = useState("");
  const [UserCardDigit, setCardDigit] = useState("");
  const [UserIncome, setIncome] = useState("");
  const [Result, setResult] = useState("");
  const [Card, setCard] = useState(false);

  function Validaition() {
    const NameValue = UserName;
    const AgeValue = parseInt(UserAge);
    const CibilValue = parseInt(UserCibil);
    const DigitValue = parseInt(UserCardDigit);
    const IncomeValue = parseInt(UserIncome);

    if (
      NameValue === "" ||
      isNaN(AgeValue) ||
      isNaN(CibilValue) ||
      isNaN(DigitValue) ||
      isNaN(IncomeValue)
    ) {
      setResult("Please fill all fields");
    } else if (AgeValue < 18 || AgeValue > 55) {
      setResult("Not Eligible. Age must be 18 or above and less than 55");
    } else if (CibilValue < 700 || CibilValue > 900) {
      setResult("Not Eligible. Cibil must be greater than 700 and lower than 900");
    } else if (IncomeValue < 25000) {
      setResult("Not Eligible. Monthly Income must be greater than 25000rs");
    } else if (UserCardDigit.length !== 4) {
      setResult("Not Eligible. Card last four digit must be 4 digits");
    } else {
      setCard(true);
    }
  }

  function Reset() {
    setCard(false);
    setUserName("");
    setAge("");
    setIncome("");
    setCibil("")
    setCardDigit("")
    setResult("")
    
  }

  return (
    <>
      {!Card && (
        <div className="h-screen flex justify-center items-center bg-slate-100 p-5">
          <div className="w-[480px] bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-5">
            <h1 className="text-2xl font-bold text-center text-slate-700">
              User Details
            </h1>

            <input
              value={UserName}
              onChange={(e) => setUserName(e.target.value)}
              type="text"
              placeholder="Enter Your Name"
              className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              value={UserAge}
              onChange={(e) => setAge(e.target.value)}
              type="number"
              placeholder="Enter Your Age"
              className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              value={UserIncome}
              onChange={(e) => setIncome(e.target.value)}
              type="number"
              placeholder="Enter Your Monthly Income"
              className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              value={UserCibil}
              onChange={(e) => setCibil(e.target.value)}
              type="number"
              placeholder="Enter Your Cibil Score"
              className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              value={UserCardDigit}
              onChange={(e) => setCardDigit(e.target.value)}
              type="number"
              maxLength={4}
              placeholder="Enter Your Card Last Four Digit"
              className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={Validaition}
              className="bg-blue-600 text-white font-bold text-lg py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Genrate
            </button>

            <div className="text">
              <h4 className="Result-text">{Result}</h4>
            </div>
          </div>
        </div>
      )}

      {Card && (
        <>
          <div className="w-full flex justify-center">
            <a href="#" className="hover-3d my-12 mx-2 cursor-pointer">
              <div className="card w-96 bg-black text-white bg-[radial-gradient(circle_at_bottom_left,#ffffff04_35%,transparent_36%),radial-gradient(circle_at_top_right,#ffffff04_35%,transparent_36%)] bg-size-[4.95em_4.95em]">
                <div className="card-body">
                  <div className="flex justify-between mb-10">
                    <div className="font-bold">BANK OF INDIA</div>
                    <div className="text-5xl opacity-10">❁</div>
                  </div>

                  <div className="text-lg mb-4 opacity-40">
                    0210 8820 1150 {UserCardDigit}
                  </div>

                  <div className="flex justify-between">
                    <div>
                      <div className="text-xs opacity-20">CARD HOLDER</div>
                      <div>{UserName}</div>
                    </div>

                    <div>
                      <div className="text-xs opacity-20">EXPIRES</div>
                      <div>29/08</div>
                    </div>
                  </div>
                </div>
              </div>

              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </a>
          </div>

          <div className="block flex items-center justify-center">
            <button
              onClick={Reset}
              className="px-4 py-3 mb-4 rounded-full bg-white text-black font-bold text-lg shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:from-pink-600 hover:to-purple-600 active:scale-95"
            >
              Regenerate
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default Card;
