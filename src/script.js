class ValidaForm {
    constructor(nome, sobrenome, email, cpf) {
        this.formulario = document.querySelector('.form')
        this.eventos();
    }
    eventos() {
        this.formulario.addEventListener('submit', (e) => {
            this.handleSubmit(e);
        })
    }
    handleSubmit(e) {
        e.preventDefault()
        const validos = this.isValid()
        this.showForm()
    }
    isValid() {
        let valid = true;

        for(let error of this.formulario.querySelectorAll('.error-text')) {
            error.remove()
        }

        for(let campo of this.formulario.querySelectorAll('.validar')) {
            const label = campo.previousElementSibling.innerText;
            if(!campo.value) {
                this.criaErro(campo, `Campo "${label}" não pode estar em branco.`)
                valid = false
            }
            if(campo.classList.contains('cpf')) {
                if(!this.validaCPF(campo)) valid = false
            }
        }
        return valid
    }

    validaCPF(campo) {
        const cpf = new ValidaCPF(campo.value)
        if(!cpf.valida()) {
            this.criaErro(campo, 'CPF inválido.')
            return false;
        }
        return true
    }

    criaErro(campo, msg) {
        const div = document.createElement('div')
        div.innerHTML = msg
        div.classList.add('error-text')
        campo.insertAdjacentElement('afterend', div)
    }

    showForm() {
        if(!this.isValid()) return false
        const user = {
            nome: document.getElementById('nome').value,
            sobrenome: document.getElementById('sobrenome').value,
            email: document.getElementById('email').value,
            cpf: document.getElementById('cpf').value
        }
        console.log(user)
    }
}

const valida = new ValidaForm();