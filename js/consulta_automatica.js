let intervalo;
    const tabela = document.querySelector('#tabelaPlacas tbody');
    const cameraArea = document.getElementById('cameraArea');

    function gerarPlacaAleatoria() {
      const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const numeros = "0123456789";
      let placa = "";
      for (let i = 0; i < 3; i++) placa += letras.charAt(Math.floor(Math.random() * letras.length));
      placa += Math.floor(Math.random() * 10);
      placa += letras.charAt(Math.floor(Math.random() * letras.length));
      placa += numeros.charAt(Math.floor(Math.random() * 10));
      placa += numeros.charAt(Math.floor(Math.random() * 10));
      return placa;
    }

    function adicionarPlaca(placa) {
      const agora = new Date().toLocaleTimeString('pt-BR');
      const linha = `<tr><td>${placa}</td><td>${agora}</td></tr>`;
      tabela.insertAdjacentHTML('afterbegin', linha);
    }

    function iniciar() {
      cameraArea.textContent = "🔍 Câmera ativa... lendo placas em tempo real.";
      if (!intervalo) {
        intervalo = setInterval(() => {
          const novaPlaca = gerarPlacaAleatoria();
          adicionarPlaca(novaPlaca);
        }, 3000); // nova placa a cada 3 segundos
      }
    }

    function parar() {
      cameraArea.textContent = "⏸️ Consulta pausada.";
      clearInterval(intervalo);
      intervalo = null;
    }

    function voltar() {
      window.location.href = 'painel_admin.html';
    }

function voltar() {
    window.location.href = 'painel_administrador.html';
  }