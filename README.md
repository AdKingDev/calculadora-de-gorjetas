# 💰 Calculadora de Gorjetas

Uma aplicação web desenvolvida com **HTML, CSS e JavaScript** para calcular rapidamente o valor de uma gorjeta a partir do total da conta e da porcentagem escolhida.

O projeto foi criado para praticar cálculos com JavaScript, validação de dados, manipulação do DOM e formatação de valores monetários.

## 🔗 Demonstração

[Acessar a Calculadora de Gorjetas](https://calculadora-de-gorjetas-sigma.vercel.app/)

## 💡 Sobre o projeto

A **Calculadora de Gorjetas** permite informar o valor de uma conta e a porcentagem desejada de gorjeta.

A aplicação realiza o cálculo e apresenta o resultado diretamente na interface, facilitando situações em que é necessário descobrir rapidamente quanto deve ser acrescentado ao valor da conta.

O usuário informa:

* Valor da fatura;
* Percentual da gorjeta.

Após o processamento, o resultado é apresentado formatado em **Real brasileiro (R$)**.

## 🧮 Como funciona

O cálculo da gorjeta segue a relação:

```text
gorjeta = valor da conta × percentual / 100
```

Por exemplo:

```text
Conta: R$ 200,00
Gorjeta: 10%

Gorjeta = R$ 20,00
```

O JavaScript captura os valores informados, realiza as validações necessárias, executa o cálculo e atualiza o resultado exibido na página.

## 💵 Formatação monetária

Para apresentar os valores no padrão brasileiro, o projeto utiliza `toLocaleString()`.

Isso permite transformar valores numéricos em uma representação mais adequada para o usuário, como:

```text
R$ 25,50
```

em vez de simplesmente:

```text
25.5
```

## ⌨️ Interação pelo teclado

Além do botão **Calcular**, a aplicação permite executar o cálculo utilizando a tecla `Enter`.

Essa funcionalidade melhora a experiência de uso, permitindo preencher os campos e obter o resultado sem precisar retornar ao mouse.

## ✅ Validação dos dados

Antes de realizar o cálculo, a aplicação verifica os valores informados para evitar operações com campos inválidos ou incompletos.

Essa etapa impede que resultados incorretos sejam exibidos e oferece um comportamento mais previsível para o usuário.

## 📱 Interface

A aplicação possui uma interface centralizada e responsiva, desenvolvida para funcionar tanto em computadores quanto em dispositivos menores.

O visual utiliza efeitos de transparência e profundidade inspirados em **glassmorphism**, combinados com fundos em gradiente e imagem.

## 🛠️ Tecnologias

* **HTML5** — estrutura da aplicação;
* **CSS3** — estilização, efeitos visuais e responsividade;
* **JavaScript** — validações, cálculos e interação;
* **Vercel** — deploy da aplicação.

## 🧠 Conceitos praticados

Durante o desenvolvimento deste projeto, foram aplicados conceitos como:

* Variáveis;
* Funções;
* Operadores aritméticos;
* Conversão de valores;
* Manipulação do DOM;
* Eventos;
* Eventos de teclado;
* Validação de dados;
* Template literals;
* `toLocaleString()`;
* Formatação monetária;
* Flexbox;
* Media queries;
* Responsividade;
* Transparências e efeitos visuais com CSS.

## 📄 Licença

Este projeto está sob a licença MIT.

---

Desenvolvido por **Adriano Júnio**.
