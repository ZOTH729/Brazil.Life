# Brazil.Life

Um simulador de vida ambientado no Brasil, construído como projeto independente.

## Direção

- Apresentação híbrida: texto e elementos visuais.
- Progressão aberta, com decisões não lineares.
- Tom equilibrado.
- HTML, CSS e JavaScript modular, sem dependências externas na base inicial.

## Executar localmente

Como o projeto usa módulos JavaScript, abra a pasta por um servidor HTTP local:

```bash
python3 -m http.server 8000
```

Depois acesse http://localhost:8000.

## Estrutura

- `css/`: estilos da interface.
- `js/core/`: estado, ciclo principal, tempo e salvamento.
- `js/systems/`: sistemas de personagem, relações, economia e eventos.
- `js/data/`: dados do jogo em JSON.
- `assets/`: imagens, ícones e retratos.
- `docs/ROADMAP.md`: planejamento e ordem de implementação.

Consulte o roadmap antes de iniciar uma nova etapa.
