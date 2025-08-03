import { useState } from "react";
import axios from "axios";

export default function Calculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("+");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculate = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/calculate", {
        a: parseFloat(a),
        b: parseFloat(b),
        operation,
      });
      if (res.data.result !== undefined) {
        setResult(res.data.result);
        setError("");
      } else {
        setError(res.data.error || "Ошибка");
        setResult(null);
      }
    } catch (err) {
      setError("Сервер недоступен");
      setResult(null);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl shadow-lg text-white">
      <h2 className="text-2xl font-bold mb-4 text-center">Калькулятор</h2>
      <input
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
        placeholder="Число A"
        className="p-3 mb-3 rounded-lg w-full text-gray-900"
      />
      <input
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
        placeholder="Число B"
        className="p-3 mb-3 rounded-lg w-full text-gray-900"
      />
      <select
        value={operation}
        onChange={(e) => setOperation(e.target.value)}
        className="p-3 mb-4 rounded-lg w-full text-gray-900"
      >
        <option value="+">Сложение (+)</option>
        <option value="-">Вычитание (-)</option>
        <option value="*">Умножение (*)</option>
        <option value="/">Деление (/)</option>
      </select>
      <button
        onClick={calculate}
        className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg w-full hover:bg-blue-100 transition"
      >
        Посчитать
      </button>
      {result !== null && (
        <p className="mt-4 text-lg text-center text-white font-semibold">Результат: {result}</p>
      )}
      {error && (
        <p className="mt-4 text-center text-red-200 font-semibold">Ошибка: {error}</p>
      )}
    </div>
  );
}
