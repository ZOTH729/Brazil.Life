# Brazil.Life — Guia de construção

> Roadmap oficial de desenvolvimento. Este documento será usado como referência durante a implementação. Marque cada item somente quando estiver implementado e testado.

## Direção do projeto

- **Referência de gênero:** simulador de vida inspirado na estrutura de progressão de BitLife, sem copiar sua identidade, textos ou conteúdo.
- **Apresentação:** híbrida, combinando texto e elementos visuais.
- **Liberdade:** aberta, com decisões não lineares.
- **Tom:** equilibrado, misturando situações cotidianas, leves e dramáticas.
- **Ambientação:** Brasil, com cidades, estados, instituições, profissões e situações adequadas ao contexto brasileiro.
- **Tecnologia inicial:** HTML, CSS e JavaScript modular, priorizando leveza e compatibilidade.

## Ordem de desenvolvimento

### Fase 1 — Fundação do jogo

- [x] 1. Estrutura do projeto: HTML, CSS, JavaScript e diretórios de recursos.
- [ ] 2. Controlador principal e inicialização do jogo.
- [ ] 3. Estado central da vida e gerenciamento dos dados.
- [ ] 4. Sistema de vidas: iniciar, criar, continuar e encerrar uma vida.
- [ ] 5. Sistema inicial de salvamento e carregamento.
- [ ] 6. Criação de personagem: nome, nascimento, gênero, cidade e estado.
- [ ] 7. Características iniciais e condição socioeconômica.
- [ ] 8. Sistema de idade e passagem do tempo.
- [ ] 9. Atributos: saúde, felicidade, inteligência, aparência e reputação.

### Fase 2 — Família e infância

- [ ] 10. Estrutura familiar: responsáveis, irmãos e parentes.
- [ ] 11. Relações familiares com afinidade, confiança e conflitos.
- [ ] 12. Eventos da infância e interações familiares.
- [ ] 13. Amizades e primeiros vínculos sociais.

### Fase 3 — Educação e desenvolvimento

- [ ] 14. Educação infantil, ensino fundamental e ensino médio.
- [ ] 15. Notas, desempenho, colegas e professores.
- [ ] 16. Habilidades, interesses, hobbies e cursos.
- [ ] 17. Escolhas escolares e consequências.
- [ ] 18. Sistema geral de decisões e consequências de curto e longo prazo.

### Fase 4 — Vida adulta

- [ ] 19. Profissões, procura de emprego e entrevistas.
- [ ] 20. Contratação, salário, promoções, demissões e mudança de carreira.
- [ ] 21. Finanças: renda, despesas, contas, dívidas e economias.
- [ ] 22. Moradia: residência familiar, aluguel, compra e mudança.
- [ ] 23. Patrimônio, bens e heranças.
- [ ] 24. Relacionamentos amorosos, namoro, casamento e separação.
- [ ] 25. Filhos, criação, relações entre gerações e descendência.

### Fase 5 — Mundo e atividades

- [ ] 26. Cidades, estados e regiões brasileiras.
- [ ] 27. Mudança de cidade e diferenças de oportunidades locais.
- [ ] 28. Atividades: esportes, cultura, lazer, viagens e eventos sociais.
- [ ] 29. Saúde e bem-estar: consultas, tratamentos, hábitos e envelhecimento.
- [ ] 30. Animais de estimação: adoção, cuidados e acompanhamento.

### Fase 6 — Sistemas avançados

- [ ] 31. Fama, popularidade, reputação e influência.
- [ ] 32. Eventos aleatórios, condicionais e contextuais.
- [ ] 33. Consequências acumuladas que alteram possibilidades futuras.
- [ ] 34. Histórico de vida e linha do tempo.
- [ ] 35. Conquistas, objetivos e desafios.
- [ ] 36. Gerações, árvore genealógica e continuidade por descendentes.

### Fase 7 — Interface e experiência

- [ ] 37. Dashboard com personagem, idade, atributos, família e situação financeira.
- [ ] 38. Navegação entre personagem, família, relações, educação, carreira e demais sistemas.
- [ ] 39. Cartões de eventos, escolhas, notificações e indicadores de consequência.
- [ ] 40. Interface responsiva, acessível e consistente.
- [ ] 41. Salvamento automático, múltiplas vidas e gerenciamento de progresso.
- [ ] 42. Exportação e importação de dados de uma vida.

### Fase 8 — Expansão e refinamento

- [ ] 43. Ampliação do catálogo de profissões e atividades.
- [ ] 44. Ampliação dos eventos e situações regionais.
- [ ] 45. Expansão das interações familiares e sociais.
- [ ] 46. Balanceamento de atributos, economia e progressão.
- [ ] 47. Testes de sistemas, progressão e persistência.
- [ ] 48. Otimização de desempenho e uso de memória.
- [ ] 49. Polimento visual, animações e áudio.

## Primeiro protótipo jogável — MVP

O primeiro protótipo deve ser pequeno, mas representar o ciclo central do jogo:

1. Criar um personagem.
2. Exibir sua ficha e seus atributos.
3. Apresentar um acontecimento adequado à idade.
4. Permitir que o jogador escolha uma resposta.
5. Aplicar consequências no estado do personagem.
6. Avançar um ano.
7. Atualizar idade, atributos e acontecimentos.
8. Salvar e carregar a vida.

### Critérios para considerar o MVP funcional

- [ ] Uma vida pode ser criada do início ao fim do fluxo inicial.
- [ ] As decisões realmente alteram o estado do personagem.
- [ ] O avanço de ano atualiza a idade e processa os sistemas previstos.
- [ ] O histórico registra acontecimentos e decisões.
- [ ] O progresso continua correto depois de salvar e carregar.
- [ ] Não há erros críticos no console durante o ciclo principal.

## Arquitetura inicial sugerida

```text
Brazil.Life/
├── index.html
├── assets/
│   ├── images/
│   ├── icons/
│   └── portraits/
├── css/
│   ├── main.css
│   ├── dashboard.css
│   └── events.css
├── js/
│   ├── main.js
│   ├── core/
│   │   ├── game.js
│   │   ├── state.js
│   │   ├── time.js
│   │   └── save.js
│   ├── systems/
│   │   ├── character.js
│   │   ├── relationships.js
│   │   ├── economy.js
│   │   └── events.js
│   └── data/
│       ├── events.json
│       └── occupations.json
├── docs/
│   └── ROADMAP.md
└── README.md
```

## Regras de desenvolvimento

1. Seguir a ordem do roadmap, salvo quando uma dependência técnica exigir outra sequência.
2. Implementar um sistema por vez.
3. Não marcar uma tarefa como concluída sem testar seu funcionamento.
4. Evitar arquivos monolíticos: manter interface, regras e dados separados.
5. Manter o projeto leve e evitar dependências desnecessárias.
6. Atualizar este roadmap quando o escopo ou a ordem forem alterados.
7. Preservar a identidade própria do Brazil.Life.

## Próxima tarefa

**Fase 1, item 1:** criar a estrutura inicial do projeto e os arquivos-base.
