# Imagens das lojas

As capturas foram geradas a partir do próprio app com os **dados de exemplo** (nenhum dado real) e estão na pasta do projeto `resignifica/lojas/capturas/`. Para regerar depois de mudar a interface: `lojas/capturas/gerar.js` (instruções no topo do arquivo).

## Checklist

| Loja | Item | Tamanho | Obrigatório | Arquivo |
|---|---|---|---|---|
| Play | Ícone | 512×512 PNG | Sim | `play-icone-512.png` (= `icons/icon-512.png`) |
| Play | Gráfico de destaque | 1024×500 PNG/JPG | Sim | `play-feature-graphic-1024x500.png` |
| Play | Capturas de celular | 2 a 8, proporção até 2:1 | Sim (mín. 2; 4+ para aparecer em destaques) | `android-0*.png` (1080×1920) |
| Play | Tablet 7"/10" | — | Não | — |
| Apple | Capturas iPhone 6,9" | 1320×2868 | Sim (1 a 10) | `iphone-6.9-0*.png` |
| Apple | iPad 13" | 2064×2752 | Não: o app foi marcado só para iPhone | — |
| Apple | Ícone | 1024×1024 | Vem dentro do build (Assets do Xcode) | — |

## Ordem sugerida (a primeira é a que mais aparece)

| # | Tela | Legenda sugerida (se quiser pôr texto por cima) |
|---|---|---|
| 1 | `02-inicio` | Um pensamento de cada vez |
| 2 | `03-registro` | Registro guiado em 9 etapas |
| 3 | `05-jornada` | Acompanhe sua jornada |
| 4 | `06-terapeuta` | Compartilhe com seu terapeuta, se quiser |
| 5 | `07-aprender` | Aprenda sobre emoções e pensamentos |
| 6 | `08-apoio-crise` | Apoio em crises sempre à mão |
| 7 | `04-pensamentos` | Encontre seus registros |
| 8 | `01-boas-vindas` | Feito por uma psicóloga |

## Cuidados

- Não use dados reais de pacientes em nenhuma captura.
- As capturas mostram a data de hoje e o nome "Ana" (fictício). Se a interface mudar antes do envio, regere.
- A Apple recusa capturas que não mostram o app de verdade. Estas são a mesma interface do app (o app nativo é o PWA dentro da casca nativa), só sem a barra de status do celular. Se o revisor reclamar, tire prints no iPhone pelo TestFlight.
