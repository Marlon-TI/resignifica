# ReSignifica · Testes de aceite v0.3.2

> Resposta às **Orientações finais v0.3.1** (01/12/2026). Os itens abaixo seguem o §11 do documento.
> **Data:** 01/12/2026 · **Responsável técnico:** Marlon (desenvolvimento) · **Como foi testado:** teste automatizado ponta a ponta (Playwright + Chromium, celular 390×844 e 360×640), com servidor local, sem erros de console.
> **Resultado:** 48 de 48 verificações automatizadas passaram, mais a conferência do conteúdo dos PDFs.

---

## Mapa do checklist (§11)

```
 Item do §11                                            Situação
 ─────────────────────────────────────────────────────  ─────────────────────────────────
 [x] Cadastro, nome opcional, acesso e bloqueio          automatizado ✅
 [x] Check-in, 9 etapas, rascunhos, retomada             automatizado ✅
 [x] Reavaliação sem redução e campos vazios             automatizado ✅
 [x] Jornada, filtros, separação/remoção de exemplos     automatizado ✅
 [x] PDF completo e resumido, prévia, seleção, privac.   automatizado ✅ + conferência do PDF
 [x] Backup, restauração, troca de aparelho, exclusões   automatizado ✅
 [~] Ajuda sem login, emergência, acessibilidade móvel   automatizado ✅ · falta teste manual em aparelhos reais
 [ ] Revisão psicológica, referências, termos, privac.   NÃO É CÓDIGO: Rosália + revisão ético-jurídica
```

## Evidências

| Área | Verificação | Resultado | Evidência |
|---|---|---|---|
| Ajuda | Apoio em crises acessível sem login, com 192, 190 e 188 clicáveis | ✅ Passou | tel:192 tel:190 tel:188 |
| Ajuda | Menciona pronto-socorro/UPA e CAPS/UBS | ✅ Passou |  |
| Ajuda | Link do CVV (cvv.org.br) presente | ✅ Passou |  |
| Cadastro | Sem nome: saudação neutra | ✅ Passou | Boa tarde. |
| Cadastro | Bloqueio por inatividade configurável | ✅ Passou |  |
| Cadastro | Nome editável no perfil e usado na saudação | ✅ Passou |  |
| Cadastro | Bloquear fecha a sessão e exige senha | ✅ Passou |  |
| Cadastro | Senha errada recusada | ✅ Passou |  |
| Cadastro | Login com senha correta | ✅ Passou |  |
| Check-in | Emoção personalizada e intensidade salvas | ✅ Passou | Saudade 80 |
| Check-in | Data e hora escolhidas salvas | ✅ Passou |  |
| Check-in | Check-in sem emoção não vira intensidade zero | ✅ Passou |  |
| Registro | Interrompido vira rascunho e aparece no Início | ✅ Passou |  |
| Outras perspectivas | "Refletir quando quiser" retoma o registro | ✅ Passou | #/registro/b5bf5de1-3cba-489d-b9f0-a4451604ba5b/5 |
| Registro | Retomada mantém o texto digitado antes de recarregar | ✅ Passou |  |
| Reavaliação | Intensidade maior após a reflexão é salva (50 → 70) | ✅ Passou |  |
| Reavaliação | Campos opcionais vazios e crença sem reavaliação não geram valores falsos | ✅ Passou |  |
| Jornada | Título do resumo acompanha o período (30 dias) | ✅ Passou |  |
| Jornada | Título do resumo acompanha o período (7 dias) | ✅ Passou |  |
| Jornada | Título do resumo acompanha o período (histórico) | ✅ Passou |  |
| Jornada | Limiar de 3 registros: reavaliações insuficientes não geram gráfico | ✅ Passou |  |
| Jornada | Sem NaN/undefined | ✅ Passou |  |
| Jornada | Com registros reais, exemplos ficam fora por padrão | ✅ Passou | via API |
| Relatório | Exemplos desmarcados por padrão | ✅ Passou |  |
| Jornada | Remover exemplos não afeta registros reais | ✅ Passou | {"r":1,"c":2,"d":false} |
| Relatório | Abre no formato Completo com check-ins incluídos | ✅ Passou |  |
| Relatório | Aviso de arquivo sensível e anonimato na prévia | ✅ Passou |  |
| Relatório | "Voltar e ajustar" cancela sem gerar arquivo | ✅ Passou |  |
| Relatório | Seleção vazia é tratada (aviso ou relatório sem registros) | ✅ Passou | Selecione ao menos um registro ou escreva o que gostaria de conversar. |
| Backup | Aviso de perda ao limpar o navegador | ✅ Passou |  |
| Backup | Antes de criar, explica guardar senha e arquivo e que não há recuperação | ✅ Passou |  |
| Backup | Arquivo sem texto legível dos registros | ✅ Passou |  |
| Backup | Dados de exemplo não entram no backup | ✅ Passou | {"records":1,"checkins":2} |
| Backup | Versões conflitantes: fica a mais recente, sem duplicar | ✅ Passou | R_SITUACAO_NOVA |
| Backup | Troca de senha mantém acesso aos registros | ✅ Passou |  |
| Backup | Arquivo inválido recusado | ✅ Passou |  |
| Backup | Senha do backup incorreta recusada | ✅ Passou |  |
| Backup | Restauração em outro aparelho traz registros, check-ins e nome | ✅ Passou | Backup restaurado: 3 item(ns) adicionado(s), 0 atualizado(s), 0 já estava(m) neste aparelho. |
| Backup | Restaurar duas vezes não duplica | ✅ Passou | [1,2] |
| Exclusões | Excluir registros pede confirmação e informa que arquivos externos não são apagados | ✅ Passou |  |
| Exclusões | Cancelar não apaga | ✅ Passou |  |
| Exclusões | Excluir registros mantém a conta | ✅ Passou |  |
| Exclusões | Excluir conta exige digitar EXCLUIR | ✅ Passou |  |
| Exclusões | Conta excluída não entra mais | ✅ Passou |  |
| Acessibilidade | Sem rolagem horizontal a 360 px | ✅ Passou |  |
| Acessibilidade | Botões com área de toque ≥ 40 px de altura | ✅ Passou |  |
| Acessibilidade | Campos do perfil com rótulo para leitor de tela | ✅ Passou | 0 sem rótulo |
| Geral | Nenhum erro de console ou de página | ✅ Passou |  |

### Conteúdo dos PDFs (conferido com `pdftotext` e `pdfinfo`)

| Verificação | Completo | Resumido |
|---|---|---|
| E-mail ausente no texto e nos bytes do arquivo | ✅ | ✅ |
| Metadados neutros (título "Relatório de autorregistro", sem autor/assunto) | ✅ | ✅ |
| Identificado como autorregistro, "não é laudo" | ✅ | ✅ |
| Campo desmarcado (sensações) não aparece | ✅ | ✅ |
| Textos do usuário presentes | ✅ | ausentes por definição ✅ |
| Exemplos: desmarcados por padrão; quando incluídos, aviso "DADOS DE EXEMPLO" e cada item marcado "exemplo" | ✅ | ✅ |

## O que mudou na v0.3.2 em resposta ao documento

| § | Orientação | O que foi feito |
|---|---|---|
| 3 | Título do resumo alinhado ao período | "Resumo dos últimos 7 dias", "dos últimos 30 dias", "de todo o histórico" |
| 6 | Blocos longos de ajuda | Ajuda: apoio em crises continua aberto; demais blocos em seções expansíveis |
| 7 | Exemplos desmarcados por padrão e identificados no PDF | Sempre desmarcados; aviso no topo e marca "exemplo" em cada item |
| 7 | PDF como relatório de autorregistro, não laudo | Título e nota do PDF alterados; metadado de título também |
| 7 | Alerta de arquivo sensível e anonimato | Aviso na prévia e no PDF pronto |
| 8 | Explicar antes de criar o backup | Modal reforça: anotar a senha, guardar o arquivo, sem recuperação |
| 8 | Limpeza do navegador | **Sim, limpar dados de navegação apaga os registros.** Aviso no Perfil, na Política e na Ajuda |
| 9 | Documentar a proteção | Política ganhou "Como a proteção funciona"; README ganhou seção técnica |
| 9 | Exclusões distintas; arquivos externos | Os dois diálogos explicam a diferença e que PDFs, exportações e backups fora do app não são apagados |
| 10 | Referências completas | Beck (3. ed., Artmed, 2022) e Greenberger/Padesky (2. ed., Artmed, 2016), **a confirmar com a edição usada**; aviso de lista provisória mantido |

## Pendências que não são código

| Item | Responsável |
|---|---|
| Revisão integral dos 6 textos de "Aprender" (sugestão: conceito, exemplo, pergunta de reflexão) e dos exemplos de padrões e perguntas socráticas | Rosália |
| Confirmar edição e ano das referências; depois retirar "lista provisória" | Rosália |
| Termos, Política de Privacidade, dados sensíveis, LGPD | Revisão ético-jurídica |
| Teste manual em iPhone e Android (lembretes, instalação, fonte ampliada, leitor de tela VoiceOver/TalkBack) | Marlon + testadores do piloto |
| Piloto controlado e coleta de feedback de usabilidade | Equipe |

## Como repetir os testes

O script ponta a ponta fica fora do repositório. Para repetir à mão, use o [COMO-TESTAR.md](COMO-TESTAR.md) seguindo a ordem da tabela acima.
