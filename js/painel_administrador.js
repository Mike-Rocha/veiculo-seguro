function abrirConsultaAutomatica() {
            alert("Abrindo módulo de consulta automática...");
            // window.location.href = "consulta_automatica.html";
        }

        function abrirConsultaManual() {
            alert("Abrindo consulta manual...");
            // window.location.href = "consulta_manual.html";
        }

        function abrirGerenciarUsuarios() {
            alert("Abrindo gerenciamento de usuários...");
            // window.location.href = "usuarios.html";
        }

        function abrirRelatorio() {
            alert("Gerando relatório...");
            // window.location.href = "relatorio.html";
        }

        function sair() {
            if (confirm("Deseja realmente sair do sistema?")) {
                window.location.href = "login_recuperar.html";
            }
        }

function abrirConsultaAutomatica() {
    window.location.href = 'consulta_automatica.html';
  }

  function abrirConsultaManual() {
    window.location.href = 'consulta_manual.html';
  }

  function abrirGerenciarUsuarios() {
    window.location.href = 'gerenciar_usuarios.html';
  }

  function abrirRelatorio() {
    window.location.href = 'relatorios.html';
  }

  function sair() {
    if (confirm("Deseja realmente sair do sistema?")) {
      window.location.href = 'logout.html';
    }
  }