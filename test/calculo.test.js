/***********************************************************************************
 * Objetivo: Arquivo responsável pelo Teste Unitário (Unit Test) do arquivo de cal
 * culos matemáticos. Aqui iremos validar todas as funções criadas no arquivo
 * 
 * Data: 24/02/2026
 * Autor Teste: Kauan Lopes Pereira
 * Autor Dev: Marcel
 * Versão: 1.0 
 * *********************************************************************************/
// Import do arquivo a ser realizando os testes unitários
const calculosMatematicos = require("../modulo/calculo.js")

// CENÁRIO DE TESTE 01: Teste de validação de dados
test("Validação das entradas de dados para um número válido:", function(){
    expect(calculosMatematicos.validarDados(null)).toBe(false)
    expect(calculosMatematicos.validarDados(undefined)).toBe(false)
    expect(calculosMatematicos.validarDados('a')).toBe(false)
    expect(calculosMatematicos.validarDados('2a')).toBe(false)
    expect(calculosMatematicos.validarDados("4,5")).toBe(false)
    expect(calculosMatematicos.validarDados(5)).toBe(true)
    expect(calculosMatematicos.validarDados(5.6)).toBe(true)
    expect(calculosMatematicos.validarDados('5')).toBe(true)
    expect(calculosMatematicos.validarDados('5.6')).toBe(true)
})

// CENÁRIO DE TESTE 02: Teste de validação para SOMAR dois números
test("Validação de SOMAR dois números:", function(){
    expect(calculosMatematicos.calcular(10, 30, "somar")).toBe(40)
    expect(calculosMatematicos.calcular('10', '30', "somar")).toBe(40)
    expect(calculosMatematicos.calcular(5.6, 4.2, "somar")).toBe(9.8)
    expect(calculosMatematicos.calcular(10, 30, "soma")).toBe(false)
    expect(calculosMatematicos.calcular(10, 30, "SoMaR")).toBe(40)
})

// CENÁRIO DE TESTE 03: Teste de validação para SUBTRAIR dois números
test("Validação de SUBTRAIR dois números:", function(){
    expect(calculosMatematicos.calcular(10, 30, "subtrair")).toBe(-20)
    expect(calculosMatematicos.calcular("10", "30", "subtrair")).toBe(-20)
    expect(calculosMatematicos.calcular(5.6, 4.2, "subtrair")).toBe(1.4)
    expect(calculosMatematicos.calcular(10, 30, "subtrai")).toBe(false)
    expect(calculosMatematicos.calcular(10, 30, "SuBtRaIr")).toBe(-20)
})

// CENÁRIO DE TESTE 03: Teste de validação para MULTIPLICAR dois números
test("Validação de MULTIPLICAR dois números:", function(){
    expect(calculosMatematicos.calcular(10, 30, "multiplicar")).toBe(300)
    expect(calculosMatematicos.calcular("40", "30", "multiplicar")).toBe(1200)
    expect(calculosMatematicos.calcular(5.6, 4.2, "multiplicar")).toBe(23.5)
    expect(calculosMatematicos.calcular(10, 30, "multiplica")).toBe(false)
    expect(calculosMatematicos.calcular(10, 30, "mUlTiPlIcAr")).toBe(300)
})

// CENÁRIO DE TESTE 03: Teste de validação para DIVIDIR dois números
test("Validação de DIVIDIR dois números:", function(){
    expect(calculosMatematicos.calcular(10, 30, "dividir")).toBe(0.3)
    expect(calculosMatematicos.calcular("40", "30", "dividir")).toBe(1.3)
    expect(calculosMatematicos.calcular(5.6, 4.2, "dividir")).toBe(1.3)
    expect(calculosMatematicos.calcular(10, 30, "dividi")).toBe(false)
    expect(calculosMatematicos.calcular(10, 30, "DiViDiR")).toBe(0.3)
})