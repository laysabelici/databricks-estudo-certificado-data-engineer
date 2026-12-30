# Lakehouse Lab — Databricks Data Engineer Associate

Material de preparação independente, interativo e em português para a certificação **Databricks Certified Data Engineer Associate**.

O projeto possui **135 questões autorais**, organizadas em três simulados de 45 questões diferentes, com 90 minutos por simulado. Também permite treinar por domínio, revisar erros e acompanhar o desempenho.

> Não é um material oficial da Databricks e não contém questões reais, vazadas ou reproduzidas do exame. Os conteúdos e pesos da certificação podem mudar. Consulte o guia correspondente à data da sua prova.

## Como usar

Abra `index.html` em um navegador moderno. Não é necessário instalar dependências, executar servidor, criar conta ou configurar banco de dados.

- **Modo prova:** selecione as respostas, marque questões para revisar, navegue pelo mapa e finalize para receber o gabarito comentado.
- **Modo treino:** escolha o domínio e a quantidade de questões, confirme cada resposta e veja imediatamente a explicação.
- **Desempenho:** acompanhe resultados anteriores, acertos por domínio, assuntos prioritários e questões não acertadas.
- **Exportação:** baixe o resultado da sessão em CSV.

As alternativas e a ordem das perguntas são embaralhadas a cada nova sessão. Os três simulados contêm questões distintas. Ao sair de uma sessão, o progresso permanece salvo neste navegador, desde que o armazenamento local esteja disponível. O cronômetro do modo prova continua durante a interrupção; ao atingir zero, a sessão é finalizada automaticamente quando a aplicação estiver aberta ou for acessada novamente.

## Publicar gratuitamente no GitHub Pages

1. Crie um repositório público no GitHub, por exemplo, `databricks-associate-simulados`.
2. Extraia o ZIP e faça upload do conteúdo deste projeto **na raiz** do repositório. O arquivo `index.html` precisa estar na raiz da branch publicada.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`; clique em **Save**.
6. Aguarde a publicação. O GitHub mostrará a URL do site, normalmente no formato:
   `https://SEU-USUARIO.github.io/databricks-associate-simulados/`

O site permanecerá interativo na URL do GitHub Pages. Uma visualização do arquivo dentro do repositório (aba Code) não executa o JavaScript: compartilhe a URL do Pages.

### Estrutura do projeto

```text
.
├── index.html            # página pronta para publicação (autocontida)
├── .nojekyll             # permite servir o HTML sem processamento Jekyll
├── README.md
├── build.py              # gera a página a partir dos fontes
├── src/
│   ├── template.html
│   ├── style.css
│   ├── app.js
│   └── questions.json    # banco de questões
└── tests/
    └── smoke-test.cjs     # testes de lógica com DOM simulado
```

## Distribuição das questões

Referência: página oficial da certificação e guia de 4 de maio de 2026.

| Domínio | Peso oficial | Por simulado | Banco de questões |
|---|---:|---:|---:|
| Databricks Intelligence Platform | 6% | 3 | 9 |
| Data Ingestion and Loading | 21% | 9 | 27 |
| Data Transformation and Modeling | 22% | 10 | 30 |
| Working with Lakeflow Jobs | 16% | 7 | 21 |
| Implementing CI/CD | 10% | 4 | 12 |
| Troubleshooting, Monitoring, and Optimization | 10% | 5 | 15 |
| Governance and Security | 15% | 7 | 21 |
| **Total** | **100%** | **45** | **135** |

A distribuição por simulado aproxima os pesos oficiais com quantidades inteiras. O resultado é a porcentagem de acertos sobre todas as questões, inclusive as deixadas em branco. A referência de 80% exibida na correção é uma meta educacional, não uma nota de aprovação oficial.

## Manutenção

1. Edite `src/questions.json` para alterar/adicionar perguntas.
2. Em cada objeto, `id` deve ser único; `domain` deve ser uma das chaves P, I, T, J, C, O ou G; `level` representa o nível; `options` precisa conter quatro alternativas distintas **com a correta na primeira posição** (a aplicação embaralha a exibição); `explanation` contém a justificativa. Preserve IDs para manter a correspondência com o progresso armazenado.
3. Execute `python3 build.py` para recriar o `index.html`. Não é necessário executar o build no GitHub Pages: publique o HTML já gerado.
4. Execute `node tests/smoke-test.cjs` para validar a lógica principal, caso tenha Node.js instalado.
5. Faça commit e push do arquivo `index.html` atualizado e dos fontes.
6. Revise periodicamente o guia oficial. Se alterar pesos ou quantidades, ajuste também os domínios em `src/app.js`.

## Privacidade e limitações

O aplicativo é estático e usa `localStorage` para manter sessão, histórico e revisão de erros no dispositivo do estudante. Não coleta dados pessoais, não usa backend e não envia respostas para um servidor. Em alguns navegadores (principalmente em modo privado ou ao abrir um arquivo local) o armazenamento pode estar restrito; na URL do GitHub Pages o progresso fica associado à origem do site e ao navegador/dispositivo. O histórico não é compartilhado entre alunos nem sincronizado entre dispositivos. Não é uma ferramenta de fiscalização de provas: as respostas ficam no código-fonte e podem ser inspecionadas.

## Referências

- [Databricks Certified Data Engineer Associate (página oficial)](https://www.databricks.com/learn/certification/data-engineer-associate)
- [Databricks Certified Data Engineer Associate Exam Guide — May 4, 2026 (PDF)](https://www.databricks.com/sites/default/files/2026-03/databricks-certified-data-engineer-associate-exam-guide-may-4-2026.pdf)
- [Documentação oficial Databricks](https://docs.databricks.com/)

A denominação da certificação é usada para identificar o objetivo de estudo. Escolha uma licença adequada ao criar um repositório público, caso deseje autorizar explicitamente reutilização e contribuições.
