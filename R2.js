class Telefone{
    constructor(ddd, numero){
        this.ddd = ddd
        this.numero = numero
    }

    get pegarDDD(){
        return this.ddd
    }

    get pegarNumero(){
        return this.numero
    }

    set definirDDD(ddd){
        this.ddd = ddd
    }

    set definirNumero(numero){
        this.numero = numero
    }

    get mostrarDados(){
        return "-----------------------------"+ "\n"+
        "DDD: " + this.ddd + "\n"+
        "Número: " + this.numero + "\n"+
        "-----------------------------"
    }
}

class Endereco {
    constructor(rua, numero, cidade, estado) {
        this.rua = rua
        this.numero = numero
        this.cidade = cidade
        this.estado = estado
    }

    get pegarRua() {
        return this.rua
    }

    get pegarNumero() {
        return this.numero
    }

    get pegarCidade() {
        return this.cidade
    }

    get pegarEstado() {
        return this.estado
    }

    get pegarRuaMaiusculo() {
        return this.rua.toUpperCase()
    }

    get pegarCidadeMaiusculo() {
        return this.cidade.toUpperCase()
    }

    get pegarEstadoMaiusculo() {
        return this.estado.toUpperCase()
    }

    get pegarRuaMinusculo() {
        return this.rua.toLowerCase()
    }

    get pegarCidadeMinusculo() {
        return this.cidade.toLowerCase()
    }

    get pegarEstadoMinusculo() {
        return this.estado.toLowerCase()
    }

    set definirRua(rua) {
        this.rua = rua
    }

    set definirNumero(numero) {
        this.numero = numero
    }

    set definirCidade(cidade) {
        this.cidade = cidade
    }

    set definirEstado(estado) {
        this.estado = estado
    }

    get mostrarDados(){
        return "-----------------------------"+ "\n"+
        "Rua: " + this.rua + "\n"+
        "Número: " + this.numero + "\n"+
        "Cidade: " + this.cidade + "\n"+
        "Estado: " + this.estado + "\n"+
        "-----------------------------" 
    }
}

class Cliente{
    #cpf
    constructor(nome, cpf, email, telefoneCelular, endereco){
        this.nome = nome
        this.#cpf = cpf
        this.email = email
        this.telefoneCelular = telefoneCelular
        this.endereco = endereco
    }

    get pegarNome(){
        return this.nome
    }

    get pegarCpf(){
        return this.#cpf
    }

    get pegarEmail(){
        return this.email
    }

    get pegarNomeMaiusculo(){
        return this.nome.toUpperCase()
    }

    get pegarNomeMinusculo(){
        return this.nome.toLowerCase()
    }

    get pegarEmailMaiusculo(){
        return this.email.toUpperCase()
    }

    get pegarEmailMinusculo(){
        return this.email.toLowerCase()
    }

    get mostrarDados(){
        return "-----------------------------"+ "\n"+
        "Informações do cliente: " + "\n"+
        "Nome do cliente: " + this.nome + "\n"+
        "CPF do clitente: " + this.#cpf + "\n"+
        "E-mail do cliente: " + this.email + "\n"+
        "-----------------------------" + "\n" +
        "-----------------------------"+ "\n"+
        "Telefone: " + "\n" +
        "DDD: " + this.telefoneCelular.ddd + "\n"+
        "Número: " + this.telefoneCelular.numero + "\n"+
        "-----------------------------" + "\n" +
        "-----------------------------"+ "\n"+
        "Endereço:" + "\n" +
        "Rua: " + this.endereco.rua + "\n"+
        "Número: " + this.endereco.numero + "\n"+
        "Cidade: " + this.endereco.cidade + "\n"+
        "Estado: " + this.endereco.estado + "\n"+
        "-----------------------------"
    }

    set definirNome(nome){
        this.nome = nome
    }

    set definirCpf(cpf){
        this.#cpf = cpf
    }

    set definirEmail(email){
        this.email = email
    }
}


let telefone = new Telefone('12', '997750587')
let endereco = new Endereco('Rua das Flores', '280', 'SJC', 'SP')
let cliente = new Cliente('Caua', '617276721627', 'caua@gmai.com', telefone, endereco)

console.log(cliente.mostrarDados)