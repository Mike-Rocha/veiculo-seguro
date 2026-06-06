function recuperar() {
      const email = document.getElementById('email').value.trim();
      const successMsg = document.getElementById('successMsg');
      
      if (!email) {
        alert('Digite um e-mail válido.');
        return;
      }

      successMsg.style.display = 'block';
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2500);
    }