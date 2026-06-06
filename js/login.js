function entrar() {
      const user = document.getElementById('usuario').value.trim();
      const pass = document.getElementById('senha').value.trim();
      const errorMsg = document.getElementById('errorMsg');
      const successMsg = document.getElementById('successMsg');

      errorMsg.style.display = 'none';
      successMsg.style.display = 'none';

      if (user === 'admin' && pass === '123456') {
        successMsg.style.display = 'block';
        setTimeout(() => {
          window.location.href = 'painel_admin.html';
        }, 1500);
      } else {
        errorMsg.style.display = 'block';
      }
    }

function entrar() {
    const user = document.getElementById('usuario').value.trim();
    const pass = document.getElementById('senha').value.trim();
    const errorMsg = document.getElementById('errorMsg');
    const successMsg = document.getElementById('successMsg');

    if (errorMsg) errorMsg.style.display = 'none';
    if (successMsg) successMsg.style.display = 'none';

    if (user === 'admin' && pass === '123456') {
      if (successMsg) successMsg.style.display = 'block';
      setTimeout(() => {
        window.location.href = 'painel_administrador.html';
      }, 1000);
    } else if (user === 'operador' && pass === '123456') {
      if (successMsg) successMsg.style.display = 'block';
      setTimeout(() => {
        window.location.href = 'usuario_operador.html';
      }, 1000);
    } else {
      if (errorMsg) errorMsg.style.display = 'block';
    }
  }