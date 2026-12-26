<p align="center">
  <img src="docs/img/logo.svg" width="96" alt="Logo do MedPrumo">
</p>

<h1 align="center">MedPrumo</h1>

<p align="center">
  Calculadoras, escores, dosagem, medicamentos, CID-10 e cronômetros para consulta rápida no plantão.<br>
  Gratuito, sem anúncios e offline, no celular e no computador.
</p>

<h3 align="center"><a href="https://rictav27.github.io/medprumo/">Abrir o app</a></h3>

<p align="center">
  <img src="docs/img/telas.webp" width="900" alt="Quatro telas do app: início, Gasometria com resultado, busca por losartana e cronômetro de RCP no tema escuro">
</p>

> **Aviso:** não substitui o julgamento clínico, confira antes de usar. O app está em beta e pode ter erros.

## Recursos

| Área | Conteúdo |
|---|---|
| **Ferramentas** | 238 escores, calculadoras, condutas, regras de decisão e classificações, em 29 especialidades |
| **Dosagem** | Dose por peso, gotas, diluição, eletrólitos e infusão |
| **Medicamentos** | Busca por princípio ativo, marca ou classe, com apresentações, fabricantes e tipo de receita |
| **CID-10** | Busca por código ou termo e navegação por capítulos |
| **Cronômetros** | Simples, RCP e dinâmica uterina |

Tem favoritos, tema claro e escuro e funciona sem internet depois da primeira abertura.

## Fontes

- Cada ferramenta mostra a própria fonte no rodapé da tela.
- Diretrizes brasileiras vêm primeiro. A internacional é citada quando diverge.
- Medicamentos: lista CMED/ANVISA. Receita: Portaria 344/1998 e normas da ANVISA.
- CID-10: tabela oficial do DATASUS.

## Privacidade

- Sem cadastro. O que você digita não sai do aparelho.
- O app conta acessos pelo GoatCounter, sem cookies: envia só a tela aberta.

## Instalar

Abra **[rictav27.github.io/medprumo](https://rictav27.github.io/medprumo/)** e siga o passo do seu aparelho. Também funciona direto no navegador, sem instalar.

<details>
<summary><b>iPhone</b></summary>

1. Abra o link no Safari ou no Chrome
2. Toque em Compartilhar e em Adicionar à Tela de Início
3. Confirme em Adicionar

</details>

<details>
<summary><b>Android</b></summary>

1. Abra o link no Chrome
2. Abra o menu (três pontos) e toque em Adicionar à tela inicial, depois em Instalar app
3. Confirme em Instalar

</details>

<details>
<summary><b>Computador</b></summary>

- Chrome ou Edge: clique no ícone de instalar, no fim da barra de endereço
- Safari (Mac): Arquivo, Adicionar ao Dock

</details>

As atualizações chegam sozinhas quando o app é aberto com internet. O que mudou em cada versão está em [CHANGELOG.md](CHANGELOG.md).

## Erros e sugestões

[Relatar um erro ou sugerir uma melhoria](https://github.com/RicTav27/medprumo/issues/new/choose), ou escrever para ricardotaveira123@gmail.com. Não envie dados de pacientes.

## Código

Site estático, sem etapa de compilação: HTML, CSS e JavaScript puros, com service worker para o uso offline.

| Pasta | Conteúdo |
|---|---|
| [`assets/`](assets) | O app: código, estilos, dados, fontes e ícones |
| [`docs/`](docs) | Referência técnica: [código](docs/codigo.md), [fontes médicas](docs/fontes.md), [testes](docs/testes.md) e [cronômetros](docs/cronometros.md) |
| [`testes/`](testes) | Testes automáticos dos cálculos, das telas, da segurança e do uso offline |
| [`tools/`](tools) | Scripts que atualizam a versão e a base de medicamentos |

Para rodar no computador: `python3 -m http.server` na raiz e abrir `http://localhost:8000`.

## Licença

Código-fonte disponível para uso **sem fins lucrativos**, sob a [PolyForm Noncommercial 1.0.0](LICENSE.md).

- **Pode:** usar no atendimento e no trabalho clínico, inclusive em consultório, clínica ou hospital privado, sem cobrar pelo acesso ao app.
- **Pode:** ver, estudar, modificar e compartilhar para uso pessoal, ensino, pesquisa ou em instituições sem fins lucrativos, mantendo o aviso de autoria.
- **Não pode:** vender, cobrar acesso, colocar anúncios ou usar em produto comercial sem autorização do autor.

Os dados públicos (lista CMED/ANVISA, CID-10 do DATASUS, tabelas da OMS) seguem os termos das fontes originais. O nome MedPrumo e a logo não estão incluídos na licença.

## Autor

Ricardo Jardim T. Privado, médico, CRM-GO 42094.

Agradecimentos ao **MedKit**, de Pedro H. Affonso e Rodolfo A. Xavier, pela inspiração.
