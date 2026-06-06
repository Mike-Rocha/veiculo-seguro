const usuarios = [];

        function adicionarUsuario() {
            const nome = document.getElementById('nome').value.trim();
            const usuario = document.getElementById('usuario').value.trim();
            const email = document.getElementById('email').value.trim();
            const senha = document.getElementById('senha').value.trim();
            const tipo = document.getElementById('tipo').value;

            if (!nome || !usuario || !email || !senha) {
                alert('Preencha todos os campos.');
                return;
            }

            usuarios.push({ nome, usuario, email, tipo });
            atualizarTabela();

            document.getElementById('nome').value = '';
            document.getElementById('usuario').value = '';
            document.getElementById('email').value = '';
            document.getElementById('senha').value = '';
            document.getElementById('tipo').value = 'Comum';
        }

        function excluirUsuario(index) {
            if (confirm('Deseja realmente excluir este usuário?')) {
                usuarios.splice(index, 1);
                atualizarTabela();
            }
        }

        function atualizarTabela() {
            const tbody = document.querySelector('#tabelaUsuarios tbody');
            tbody.innerHTML = '';
            usuarios.forEach((u, i) => {
                tbody.innerHTML += `
                    <tr>
                        <td>${u.nome}</td>
                        <td>${u.usuario}</td>
                        <td>${u.email}</td>
                        <td>${u.tipo}</td>
                        <td><button onclick="excluirUsuario(${i})">Excluir</button></td>
                    </tr>
                `;
            });
        }

        function voltar() {
            window.location.href = 'painel_admin.html';
        }

function voltar() {
    window.location.href = 'painel_administrador.html';
  }