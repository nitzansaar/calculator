'use client';

import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    if (previousValue !== null && operation) {
      const inputValue = parseFloat(display);
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handleOperation = (op: string) => {
    if (op === '=') {
      handleEquals();
    } else {
      performOperation(op);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm">
      {/* Display */}
      <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-6 mb-4">
        <div className="text-right text-white text-4xl font-mono overflow-hidden">
          {display}
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <button
          onClick={clear}
          className="col-span-2 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          Clear
        </button>
        <button
          onClick={() => handleOperation('/')}
          className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          ÷
        </button>
        <button
          onClick={() => handleOperation('*')}
          className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          ×
        </button>

        {/* Row 2 */}
        <button
          onClick={() => inputNumber('7')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          7
        </button>
        <button
          onClick={() => inputNumber('8')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          8
        </button>
        <button
          onClick={() => inputNumber('9')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          9
        </button>
        <button
          onClick={() => handleOperation('-')}
          className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          −
        </button>

        {/* Row 3 */}
        <button
          onClick={() => inputNumber('4')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          4
        </button>
        <button
          onClick={() => inputNumber('5')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          5
        </button>
        <button
          onClick={() => inputNumber('6')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          6
        </button>
        <button
          onClick={() => handleOperation('+')}
          className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          +
        </button>

        {/* Row 4 */}
        <button
          onClick={() => inputNumber('1')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          1
        </button>
        <button
          onClick={() => inputNumber('2')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          2
        </button>
        <button
          onClick={() => inputNumber('3')}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          3
        </button>
        <button
          onClick={handleEquals}
          className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md row-span-2"
        >
          =
        </button>

        {/* Row 5 */}
        <button
          onClick={() => inputNumber('0')}
          className="col-span-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          0
        </button>
        <button
          onClick={inputDecimal}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 active:bg-gray-400 dark:active:bg-gray-500 text-gray-900 dark:text-white font-semibold py-4 px-4 rounded-lg transition-all duration-150 shadow-md"
        >
          .
        </button>
      </div>
    </div>
  );
}

