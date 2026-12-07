# Mudanças no cadastro de CNPJ do Brasil

Dados abertos, mês a mês, sobre empresas que mudaram no cadastro público de CNPJ da Receita Federal: quantas ficaram inaptas, foram baixadas, saíram do Simples Nacional, mudaram de porte ou ganharam sócio novo, por estado.

Mantido pela [Reveno](https://reveno.com.br) a partir do motor de mudanças do [LeadIA](https://leadia.reveno.com.br), que compara as bases mensais da Receita empresa a empresa.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `dados/mudancas-AAAA-MM.csv` | Comparação entre a base do mês e a anterior, por estado e tipo de mudança |
| `dados/indice-de-aberturas-AAAA-MM.csv` e `.json` | [Índice LeadIA de Aberturas](https://leadia.reveno.com.br/indice-de-aberturas): empresas por mês de abertura (12 meses até o mês do arquivo), por estado, 100 cidades e atividade, sem MEI |
| `dados/indice-de-aberturas-cidade-atividade-AAAA-MM.csv` | Aberturas do mês por cidade e atividade (CNAE) nas 100 cidades que mais abriram, só cruzamentos com 5 ou mais, sem MEI |
| `dados/densidade-empresas-AAAA.csv` | [Ranking de cidades](https://leadia.reveno.com.br/ranking-de-cidades): empresas ativas por mil habitantes em todos os municípios, com a população estimada do IBGE do ano. Só naturezas empresariais: sem MEI, produtor rural pessoa física, condomínio, associação ou órgão público |

Colunas: `referencia` (mês da base), `uf`, `tipo` (`inaptas`, `baixadas`, `saiu-do-simples`, `mudou-de-porte`, `socio-novo`) e `empresas` (contagem).

O boletim de cada mês, com tabelas e método, fica em https://leadia.reveno.com.br/research/boletim-receita e o CSV mais recente em https://leadia.reveno.com.br/dados/mudancas-AAAA-MM.csv

O arquivo do índice mais recente fica sempre em https://leadia.reveno.com.br/dados/indice-de-aberturas.csv e `.json`. O mês mais novo pode crescer na edição seguinte, quando a Receita completa os registros, e empresas que abriram e já saíram do cadastro ativo podem não aparecer nos meses antigos: não use para calcular variação de um mês para o outro.

Quantas empresas há por segmento, estado e cidade, com resposta pronta para citar: https://leadia.reveno.com.br/respostas

## Como citar

> LeadIA by Reveno, Índice de Aberturas, edição AAAA-MM, com dados do cadastro público de CNPJ da Receita Federal. https://leadia.reveno.com.br/indice-de-aberturas

O arquivo `CITATION.cff` gera a citação no botão "Cite this repository" do GitHub. Cada mês vira uma release (`vAAAA-MM`) com os arquivos da edição.

## Usar na sua IA

Servidor MCP sem conta, só leitura: `https://leadia.reveno.com.br/mcp/publico` ([como conectar](https://leadia.reveno.com.br/mcp-cnpj), [código da ponte](https://github.com/thiagoholtz/leadia-mcp-cnpj)).

## Consultar uma empresa

Cada sociedade tem uma ficha em JSON, grátis e sem chave:

```
GET https://leadia.reveno.com.br/cnpj/{cnpj}.json
```

Veja `exemplos/` (Python e JavaScript) e a documentação em https://leadia.reveno.com.br/api-cnpj

## Método e limites

- Fonte: cadastro público de CNPJ da Receita Federal (dados abertos), comparado mês a mês.
- Nas mudanças, as contagens incluem todas as naturezas jurídicas, MEI inclusive. No Índice de Aberturas, MEI fica de fora. Saída do Simples e mudança de porte contam só empresas que seguem ativas. Sócio novo conta empresas ativas com entrada de sócio nos 30 dias até a data mais recente publicada.
- A referência é mensal: a data exata de cada mudança não é informada.
- Situação cadastral não é regularidade fiscal.
- Sem dados de pessoas físicas.

## Licença

- Dados: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt_BR). Cite "LeadIA by Reveno, com dados da Receita Federal", com link para https://leadia.reveno.com.br
- Código dos exemplos: MIT.
