function Validar() {
    let n1 = Number(document.getElementById("valor1").value);
    let n2 = Number(document.getElementById("valor2").value);
    let result;

    if (n1 == n2) {
        result = "Os números são iguais";
    } else if (n1 > n2) {
        result = "O primeiro valor é o maior";
    } else {
        result = "O segundo valor é o maior";
    }

    document.getElementById("result").innerHTML = "Resultado: " + result;
}

function Verificar() {
    let num = Number(document.getElementById("num").value);
    let resul;

    if (num > 100 && num < 200) {
        resul = "Está dentro do intervalo de 100 a 200";
    } else {
        resul = "Número fora do intervalo";
    }

    document.getElementById("resul").innerHTML = "Resultado: " + resul;
}

function Media() {
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let resultado;

    let soma = (nota1 + nota2) / 2;

    if (soma >= 7) {
        resultado = "Você foi Aprovado!";
    } else {
        resultado = "Você foi Reprovado!";
    }

    document.getElementById("resultado").innerHTML = "Resultado: " + resultado;
}

function Verifc() {
    let X = Number(document.getElementById("X").value);
    let Y = Number(document.getElementById("Y").value);
    let Z = Number(document.getElementById("Z").value);
    let resu;

    let soma = X + Y;

    if (soma > Z) {
        resu = "A soma é maior que ";
    } else if (soma < Z) {
        resu = "A soma é menor que ";
    } else {
        resu = "A soma é igual a ";
    }

    document.getElementById("resu").innerHTML = "Resultado: " + resu + Z;
}

function Valid() {
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    let resultados;

    if (a == b) {
        resultados = "A soma dos números é: " + (a + b);
    } else {
        resultados = "A multiplicação dos números é: " + (a * b);
    }

    document.getElementById("resultados").innerHTML = "Resultado: " + resultados;
}

function Calc() {
    let nome = document.getElementById("nome").value;
    let not1 = Number(document.getElementById("not1").value);
    let not2 = Number(document.getElementById("not2").value);
    let not3 = Number(document.getElementById("not3").value);
    let final;

    let media = (not1 + not2 + not3) / 3;

    if (media >= 8) {
        final = "Parabéns " + nome + ", sua média foi " + media + ", você está aprovado!";
    } else {
        final = "Que pena " + nome + ", sua média foi " + media + ", você está reprovado!";
    }

    document.getElementById("final").innerHTML = "Resultado: " + final;
}

function Prova() {
    let nt1 = Number(document.getElementById("nt1").value);
    let nt2 = Number(document.getElementById("nt2").value);
    let nt3 = Number(document.getElementById("nt3").value);
    let end;

    let media = (nt1 * 2 + nt2 * 3 + nt3 * 5) / 10;

    if (media >= 7) {
        end = "Sua média foi " + media + ", você está aprovado!";
    } else {
        end = "Sua média foi " + media + ", você está reprovado!";
    }

    document.getElementById("end").innerHTML = "Resultado: " + end;
}

function Menor() {
    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);
    let numero3 = Number(document.getElementById("numero3").value);
    let ler = numero1;

    if (numero2 < ler) {
        ler = numero2;
        men = "O menor número é " + ler;
    } if (numero3 < ler) {
        ler = numero3;
        men = "O menor número é " + ler;
    } else {
        men = "O menor número é " + ler;
    }

    document.getElementById("men").innerHTML = "Resultado: " + men;
}

function Categ() {
    let name = document.getElementById("name").value;
    let salario = Number(document.getElementById("salario").value);
    let categoria = document.getElementById("categoria").value;
    let resolucao;
    let calculo;

    if (categoria == "A") {
        calculo = salario + (salario * 0.10);
        resolucao = "Olá " + name + ", seu salário atual é de R$" + calculo;
    } else if (categoria == "B") {
        calculo = salario + (salario * 0.15);
        resolucao = "Olá " + name + ", seu salário atual é de R$" + calculo;
    } else if (categoria == "C") {
        calculo = salario + (salario * 0.20);
        resolucao = "Olá " + name + ", seu salário atual é de R$" + calculo;
    } else {
        resolucao = "Categoria inválida";
    }

    document.getElementById("resolucao").innerHTML = "Resultado: " + resolucao;
}

function Ex10() {
    let num = Number(document.getElementById("ex10_num").value);
    let ex10resolucao;

    b = num % 2;

    if (b == 0) {
        ex10resolucao = "Par!";
    }
    else {
        ex10resolucao = "Ímpar!";
    }

    document.getElementById("ex10resolucao").innerHTML = "Resultado: " + ex10resolucao;
}

function Ex11() {
    let ex11a = Number(document.getElementById("ex11a").value);
    let ex11b = Number(document.getElementById("ex11b").value);
    let ex11resolucao;

    if (ex11a % ex11b == 0 || ex11b % ex11a == 0) {
        ex11resolucao = "São múltiplos";
    } else {
        ex11resolucao = "Não são múltiplos";
    }

    document.getElementById("ex11resolucao").innerHTML = "Resultado: " + ex11resolucao;
}

function Ex12() {
    let ex12a = Number(document.getElementById("ex12a").value);
    let ex12resolucao;

    if (ex12a > 0) {
        ex12resolucao = "Positivo!";
    } else if (ex12a == 0) {
        ex12resolucao = "Neutro!";
    } else {
        ex12resolucao = "Negativo!";
    }

    document.getElementById("ex12resolucao").innerHTML = "Resultado: " + ex12resolucao;
}

function Ex13() {
    let val1 = Number(document.getElementById("val1").value);
    let val2 = Number(document.getElementById("val2").value);
    let val3 = Number(document.getElementById("val3").value);
    let x, y, z;

    x = val1;
    y = val1;

    if (val2 > x) {
        x = val2;
    }

    if (val3 > x) {
        x = val3;
    }

    if (val2 < y) {
        y = val2;
    }

    if (val3 < y) {
        y = val3;
    }

    z = (val1 + val2 + val3) - x - y;

    document.getElementById("result13").innerHTML = "A ordem crescente é: " + y + ", " + z + ", " + x;
}

function Ex14() {
    let sex = document.getElementById("sex").value;
    let alt = Number(document.getElementById("alt").value);
    let result14, x;

    if (sex == 'Masculino') {
        x = (72.7 * alt) - 58;
        result14 = x.toFixed(2);
    } else if (sex == 'Feminino') {
        x = (62.1 * alt) - 44.7;
        result14 = x.toFixed(2);
    } else {

    }

    document.getElementById("result14").innerHTML = "Resultado: " + result14;
}

function Ex15() {
    let user = document.getElementById("user").value;
    let sen = document.getElementById("sen").value;
    let result15, x;

    if (user == '1234') {
        if (sen == '9999') {
            result15 = "Usuário válido, bem-vindo";
        } else {
            result15 = "Senha inválida";
        }
    } else {
        result15 = "Usuário inválido";
    }

    document.getElementById("result15").innerHTML = "Resultado: " + result15;
}

function Ex16() {
    let ex16_num1 = Number(document.getElementById("ex16_num1").value);
    let ex16_num2 = Number(document.getElementById("ex16_num2").value);
    let result16;

    if (ex16_num1 == ex16_num2) {
        result16 = "Os números são iguais"
    } else if (ex16_num1 > ex16_num2) {
        result16 = "O primeiro número é maior"
    } else {
        result16 = "O segundo número é maior"
    }

    document.getElementById("result16").innerHTML = "Resultado: " + result16;
}

function Ex17() {
    let comb = document.getElementById("comb").value
    let litro = Number(document.getElementById("Litro").value);
    let result17, x;

    if (comb == "A") {
        if (litro <= 20) {
            x = litro * 2.90;
            result17 = x - (x * 0.03);
        } else {
            x = litro * 2.90;
            result17 = x - (x * 0.05);
        }
    } else if (comb == "G") {
        if (litro <= 20) {
            x = litro * 3.30;
            result17 = x - (x * 0.04);
        } else {
            x = litro * 3.30;
            result17 = x - (x * 0.06);
        }
    } else {
        result17 = "Valor inválido"
    }

    document.getElementById("result17").innerHTML = "Resultado: " + result17;
}

function Ex18() {
    let lad1 = Number(document.getElementById("lad1").value);
    let lad2 = Number(document.getElementById("lad2").value);
    let lad3 = Number(document.getElementById("lad3").value);
    let result18, x, y, z;

    x = lad1 + lad2;
    y = lad3 + lad2;
    z = lad1 + lad3;

    if (x > lad3 && y > lad1 && z > lad2) {
        result18 = "Forma um triângulo";
    } else {
        result18 = "Não forma um triângulo";
    }

    document.getElementById("result18").innerHTML = "Resultado: " + result18;
}

function Ex19() {
    let time1 = document.getElementById("time1").value;
    let time2 = document.getElementById("time2").value;
    let gol1 = Number(document.getElementById("gol1").value);
    let gol2 = Number(document.getElementById("gol2").value);
    let result19;

    if (gol1 == gol2) {
        result19 = "Empate"
    } else if (gol1 > gol2) {
        result19 = "O time " + time1 + " é o vencedor"
    } else {
        result19 = "O time " + time2 + " é o vencedor"
    }

    document.getElementById("result19").innerHTML = "Resultado: " + result19;
}

function Ex20() {
    let desc = document.getElementById("desc").value;
    let quant = Number(document.getElementById("quant").value);
    let prec = Number(document.getElementById("prec").value);
    let result20, total, descont, pag;

    total = quant * prec;

    if (quant <= 5) {
        descont = total * 0.02;
        pag = total - descont;
        result20 = "O total era de R$" + total + ", seu desconto foi de 2% (R$" + descont + ") e saiu por R$" + pag;
    } else if (quant > 5 && quant <= 10) {
        descont = total * 0.03;
        pag = total - descont;
        result20 = "O total era de R$" + total + ", seu desconto foi de 3% (R$" + descont + ") e saiu por R$" + pag;
    } else {
        descont = total * 0.05;
        pag = total - descont;
        result20 = "O total era de R$" + total + ", seu desconto foi de 5% (R$" + descont + ") e saiu por R$" + pag;
    }

    document.getElementById("result20").innerHTML = "Resultado: " + result20;
}

function Ex21() {
    let sal = Number(document.getElementById("sal").value);
    let vend = Number(document.getElementById("vend").value);
    let result21, tot;

    if (vend <= 1500) {
        tot = sal + (vend * 0.03);
        result21 = "Seu salário total é de R$" + tot;
    } else {
        tot = sal + (1500 * 0.03) + ((vend - 1500) * 0.05);
        result21 = "Seu salário total é de R$" + tot;
    }

    document.getElementById("result21").innerHTML = "Resultado: " + result21;
}

function Ex22() {
    let corret1 = document.getElementById("corret1").value;
    let corret2 = document.getElementById("corret2").value;
    let corret3 = document.getElementById("corret3").value;
    let vend1 = Number(document.getElementById("vend1").value);
    let vend2 = Number(document.getElementById("vend2").value);
    let vend3 = Number(document.getElementById("vend3").value);
    let result22, relat, comissao1, comissao2, comissao3;

    if (vend1 > 50000) {
        comissao1 = vend1 * 0.12;
    } else if (vend1 >= 30000 && vend1 <= 50000) {
        comissao1 = vend1 * 0.095;
    } else {
        comissao1 = vend1 * 0.07;
    }

    if (vend2 > 50000) {
        comissao2 = vend2 * 0.12;
    } else if (vend2 >= 30000 && vend2 <= 50000) {
        comissao2 = vend2 * 0.095;
    } else {
        comissao2 = vend2 * 0.07;
    }

    if (vend3 > 50000) {
        comissao3 = vend3 * 0.12;
    } else if (vend3 >= 30000 && vend3 <= 50000) {
        comissao3 = vend3 * 0.095;
    } else {
        comissao3 = vend3 * 0.07;
    }

    relat = vend1 + vend2 + vend3;

    result22 = "<br>" + "Nome do Corretor: " + corret1 + "<br>" + "Valor da Venda: R$" + vend1 + "<br>" + "Comissão: R$" + comissao1.toFixed(2) + "<br>" +
        "Nome do Corretor: " + corret2 + "<br>" + "Valor da Venda: R$" + vend2 + "<br>" + "Comissão: R$" + comissao2.toFixed(2) + "<br>" +
        "Nome do Corretor: " + corret3 + "<br>" + "Valor da Venda: R$" + vend3 + "<br>" + "Comissão: R$" + comissao3.toFixed(2) + "<br>" +
        "O total das vendas da empresa foi de: " + relat;

    document.getElementById("result22").innerHTML = "Relatório: " + result22;
}

function Ex23() {
    let client23 = document.getElementById("client23").value;
    let diaria = Number(document.getElementById("diaria").value);
    let result23, totaldia;

    if (diaria > 15) {
        totaldia = 60 + (diaria * 5.5);
        result23 = "Cliente: " + client23 + " Total da conta: " + totaldia.toFixed(2);
    } else if (diaria == 15) {
        totaldia = 60 + (diaria * 6);
        result23 = "Cliente: " + client23 + " Total da conta: " + totaldia.toFixed(2);
    } else {
        totaldia = 60 + (diaria * 8);
        result23 = "Cliente: " + client23 + " Total da conta: " + totaldia.toFixed(2);
    }

    document.getElementById("result23").innerHTML = "Resultado: " + result23;
}

function Ex24() {
    let ta = Number(document.getElementById("ta").value);
    let tb = Number(document.getElementById("tb").value);
    let tc = Number(document.getElementById("tc").value);
    let result24, x, y, z;

    x = ta + tb;
    y = tc + tb;
    z = ta + tc;

    if (x <= tc || z <= tb || y <= ta) {
        result24 = "Não forma um triângulo";
    } else {
        // Classificação
        if (ta == tb && tb == tc) {
            result24 = "Triângulo equilátero";
        } else if (ta != tb && ta != tc && tb != tc) {
            result24 = "Triângulo escaleno";
        } else {
            result24 = "Triângulo isósceles";
        }
    }

    document.getElementById("result24").innerHTML = "Resultado: " + result24;
}