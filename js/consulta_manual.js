function consultar() {
      const placaInput = document.getElementById('placa');
      const resultado = document.getElementById('resultado');
      const placa = placaInput.value.trim().toUpperCase();

      resultado.style.display = 'none';

      if (!placa || placa.length < 7) {
        alert('Digite uma placa válida (ex: ABC1234).');
        return;
      }

      // Simulação de resultado
      const temRestricao = Math.random() < 0.4; // 40% de chance de dar restrição

      resultado.style.display = 'block';
      if (temRestricao) {
        resultado.className = 'resultado restrito';
        resultado.textContent = `🚨 O veículo ${placa} possui registro de roubo/furto!`;
      } else {
        resultado.className = 'resultado ok';
        resultado.textContent = `✅ O veículo ${placa} não possui restrições.`;
      }
    }

    function voltar() {
      window.location.href = 'painel_admin.html';
    }

function consultar() {
    const placaInput = document.getElementById('placa');
    const resultado = document.getElementById('resultado');
    const placa = placaInput.value.trim().toUpperCase();

    if (resultado) resultado.style.display = 'none';

    if (!placa || placa.length < 7) {
      alert('Digite uma placa válida (ex: ABC1234).');
      return;
    }

    const temRestricao = Math.random() < 0.4;

    if (resultado) {
      resultado.style.display = 'block';

      if (temRestricao) {
        resultado.className = 'resultado restrito';
        resultado.textContent = `🚨 O veículo ${placa} possui registro de roubo/furto!`;
      } else {
        resultado.className = 'resultado ok';
        resultado.textContent = `✅ O veículo ${placa} não possui restrições.`;
      }
    }

    setTimeout(() => {
      if (temRestricao) {
        window.location.href = 'com_restricao.html';
      } else {
        window.location.href = 'sem_restricao.html';
      }
    }, 2000);
  }

  function voltar() {
    window.location.href = 'painel_administrador.html';
  }