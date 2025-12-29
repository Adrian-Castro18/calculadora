  
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');
    const historyDiv = document.getElementById('history');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    const toggleModeBtn = document.getElementById('toggleModeBtn');
    let currentInput = '';

    // Cargar historial desde localStorage
    function loadHistory() {
      const savedHistory = JSON.parse(localStorage.getItem('calcHistory')) || [];
      savedHistory.forEach(entry => {
        const div = document.createElement('div');
        div.classList.add('history-entry');
        div.textContent = entry;
        historyDiv.appendChild(div);
      });
    }

    function updateDisplay() {
      display.textContent = currentInput || '0';
    }

    function addToHistory(expression, result) {
      const entryText = `${expression} = ${result}`;
      const entry = document.createElement('div');
      entry.classList.add('history-entry');
      entry.textContent = entryText;
      historyDiv.appendChild(entry);
      historyDiv.scrollTop = historyDiv.scrollHeight;

      const savedHistory = JSON.parse(localStorage.getItem('calcHistory')) || [];
      savedHistory.push(entryText);
      localStorage.setItem('calcHistory', JSON.stringify(savedHistory));
    }

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
          currentInput = '';
        } else if (value === '=') {
          try {
            const result = eval(currentInput).toString();
            addToHistory(currentInput, result);
            currentInput = result;
          } catch {
            currentInput = 'Error';
          }
        } else {
          currentInput += value;
        }
        updateDisplay();
      });
    });

    document.addEventListener('keydown', (event) => {
      const key = event.key;
      if (/[0-9+\-*/().]/.test(key)) {
        currentInput += key;
      } else if (key === 'Enter') {
        try {
          const result = eval(currentInput).toString();
          addToHistory(currentInput, result);
          currentInput = result;
        } catch {
          currentInput = 'Error';
        }
      } else if (key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
      } else if (key.toLowerCase() === 'c') {
        currentInput = '';
      }
      updateDisplay();
    });

    clearHistoryBtn.addEventListener('click', () => {
      const entries = historyDiv.querySelectorAll('.history-entry');
      entries.forEach(entry => entry.remove());
      localStorage.removeItem('calcHistory');
    });

    // Guardar y cargar modo oscuro/claro
    function loadMode() {
      const savedMode = localStorage.getItem('calcMode');
      if (savedMode === 'light') {
        document.body.classList.add('light-mode');
        toggleModeBtn.textContent = 'Cambiar a modo oscuro';
      }
    }

    toggleModeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      if (document.body.classList.contains('light-mode')) {
        toggleModeBtn.textContent = 'Cambiar a modo oscuro';
        localStorage.setItem('calcMode', 'light');
      } else {
        toggleModeBtn.textContent = 'Cambiar a modo claro';
        localStorage.setItem('calcMode', 'dark');
      }
    });

    loadHistory();
    loadMode();