import React, { useState } from "react";

const OPERATORS = ['+', '-', '*', '/'];

export default function Calculator() {
  const [input, setInput] = useState("0");
  const [evaluated, setEvaluated] = useState(false);

  // yordamchi funksiya oxirgi belgini olish uchun
  const lastChar = () => input[input.length - 1];

  // raqam tugmasi bosilganda
  function handleNumber(num) {
    if (evaluated) {
      // oldingi natijadan keyin yangi raqam bosilsa, yangi kirish boshlansin
      setInput(num);
      setEvaluated(false);
      return;
    }
    if (input === "0") {
      // boshida 0 bo‘lsa 0 dan boshqa raqam kelsa almashtir
      setInput(num);
      return;
    }
    // oddiy holat
    setInput(input + num);
  }

  // nuqta tugmasi bosilganda
  function handleDecimal() {
    if (evaluated) {
      setInput("0.");
      setEvaluated(false);
      return;
    }
    // Oxirgi raqam segmentida nuqta yo‘qligini tekshirish uchun:
    // inputni oxiridan boshlab to oxirgi operatorgacha kesamiz
    let lastOperatorIndex = -1;
    for (let i = input.length - 1; i >= 0; i--) {
      if (OPERATORS.includes(input[i])) {
        lastOperatorIndex = i;
        break;
      }
    }
    const lastNumber = input.slice(lastOperatorIndex + 1);
    if (lastNumber.includes(".")) return; // agar nuqta bo‘lsa qo‘shma

    setInput(input + ".");
  }

  // operator tugmasi bosilganda
  function handleOperator(op) {
    if (input === "" && op !== "-") return; // boshida faqat minus ruxsat

    if (evaluated) {
      setEvaluated(false);
      setInput(input + op);
      return;
    }

    // ketma-ket operatorlar uchun qoidalar
    const last = lastChar();

    if (OPERATORS.includes(last)) {
      if (op === "-") {
        // minusni ketma-ket qabul qilishga ruxsat beramiz (masalan 5 * - 5)
        if (last !== "-") {
          setInput(input + op);
        }
      } else {
        // agar oxirgi operator minus bo‘lsa, undan oldingisini ham almashtiramiz
        if (last === "-") {
          setInput(input.slice(0, -2) + op);
        } else {
          setInput(input.slice(0, -1) + op);
        }
      }
    } else {
      setInput(input + op);
    }
  }

  // clear tugmasi
  function handleClear() {
    setInput("0");
    setEvaluated(false);
  }

  // = tugmasi bosilganda
  function handleEvaluate() {
    try {
      // Oxirgi belgi operator bo‘lsa olib tashlaymiz
      let expression = input;
      while (OPERATORS.includes(expression[expression.length - 1])) {
        expression = expression.slice(0, -1);
      }
      // eslint-disable-next-line no-eval
      let result = eval(expression);

      // Natijani 10 xonali onlikda yaxlitlaymiz
      result = Math.round((result + Number.EPSILON) * 1e10) / 1e10;

      setInput(result.toString());
      setEvaluated(true);
    } catch (e) {
      setInput("Error");
      setEvaluated(true);
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <div
        id="display"
        style={{
          height: 60,
          backgroundColor: "#222",
          color: "#0f0",
          fontSize: 32,
          textAlign: "right",
          padding: "10px 20px",
          borderRadius: 6,
          userSelect: "none",
          overflowX: "auto",
          whiteSpace: "nowrap",
        }}
      >
        {input}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginTop: 20,
        }}
      >
        {/* Clear */}
        <button
          id="clear"
          onClick={handleClear}
          style={{ gridColumn: "span 2", padding: 15, fontSize: 20 }}
        >
          C
        </button>

        {/* Divide */}
        <button
          id="divide"
          onClick={() => handleOperator("/")}
          style={{ padding: 15, fontSize: 20 }}
        >
          /
        </button>

        {/* Multiply */}
        <button
          id="multiply"
          onClick={() => handleOperator("*")}
          style={{ padding: 15, fontSize: 20 }}
        >
          *
        </button>

        {/* Numbers 7 8 9 */}
        <button
          id="seven"
          onClick={() => handleNumber("7")}
          style={{ padding: 15, fontSize: 20 }}
        >
          7
        </button>
        <button
          id="eight"
          onClick={() => handleNumber("8")}
          style={{ padding: 15, fontSize: 20 }}
        >
          8
        </button>
        <button
          id="nine"
          onClick={() => handleNumber("9")}
          style={{ padding: 15, fontSize: 20 }}
        >
          9
        </button>

        {/* Subtract */}
        <button
          id="subtract"
          onClick={() => handleOperator("-")}
          style={{ padding: 15, fontSize: 20 }}
        >
          -
        </button>

        {/* Numbers 4 5 6 */}
        <button
          id="four"
          onClick={() => handleNumber("4")}
          style={{ padding: 15, fontSize: 20 }}
        >
          4
        </button>
        <button
          id="five"
          onClick={() => handleNumber("5")}
          style={{ padding: 15, fontSize: 20 }}
        >
          5
        </button>
        <button
          id="six"
          onClick={() => handleNumber("6")}
          style={{ padding: 15, fontSize: 20 }}
        >
          6
        </button>

        {/* Add */}
        <button
          id="add"
          onClick={() => handleOperator("+")}
          style={{ padding: 15, fontSize: 20 }}
        >
          +
        </button>

        {/* Numbers 1 2 3 */}
        <button
          id="one"
          onClick={() => handleNumber("1")}
          style={{ padding: 15, fontSize: 20 }}
        >
          1
        </button>
        <button
          id="two"
          onClick={() => handleNumber("2")}
          style={{ padding: 15, fontSize: 20 }}
        >
          2
        </button>
        <button
          id="three"
          onClick={() => handleNumber("3")}
          style={{ padding: 15, fontSize: 20 }}
        >
          3
        </button>

        {/* Zero */}
        <button
          id="zero"
          onClick={() => handleNumber("0")}
          style={{ gridColumn: "span 2", padding: 15, fontSize: 20 }}
        >
          0
        </button>

        {/* Decimal */}
        <button
          id="decimal"
          onClick={handleDecimal}
          style={{ padding: 15, fontSize: 20 }}
        >
          .
        </button>

        {/* Equals */}
        <button
          id="equals"
          onClick={handleEvaluate}
          style={{ padding: 15, fontSize: 20 }}
        >
          =
        </button>
      </div>
    </div>
  );
}
