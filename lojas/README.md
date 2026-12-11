# Publicar o ReSignifica no Google Play e na App Store

O que já está pronto no repositório e o que só você (Marlon) pode fazer, porque depende das suas contas.

```
                     ┌──────────────────────────── VOCÊ ─────────────────────────────┐
                     │ contas, pagamento, chaves, segredos no GitHub, ficha, enviar   │
                     └───────────────┬───────────────────────────────┬───────────────┘
                                     │ segredos                      │ ficha + revisão
                                     ▼                               ▼
 push / tag loja-v*  ┌──────────────────────────────┐        ┌──────────────────────┐
 ou botão Run ─────▶ │ .github/workflows/lojas.yml  │ ─────▶ │ Play Console         │
                     │  android: .aab assinado      │  .aab  │ (teste → produção)   │
                     │  ios: .ipa assinado          │ ─────▶ │ App Store Connect    │
                     └──────────────────────────────┘  .ipa  │ (TestFlight → loja)  │
                                                             └──────────────────────┘
```

| Arquivo | Para quê |
|---|---|
| `.github/workflows/lojas.yml` | Gera os pacotes de loja. Sem segredos roda em **ensaio** (prova que compila, não gera nada enviável) |
| `privacidade.html`, `suporte.html` | URLs públicas exigidas pelas lojas (GitHub Pages) |
| `lojas/FICHAS.md` | Textos das fichas, Segurança dos dados, Privacidade do app, classificação etária, notas para o revisor |
| `lojas/CAPTURAS.md` | Imagens exigidas e como regerar as capturas |

O workflow de teste (`apps-nativos.yml`, APK do link fixo) continua igual. **Para a Play use só o `.aab` do workflow Lojas**: o número de versão dele (minutos desde 1970) é sempre maior, e a Play recusa um número menor que o último enviado.

---

## 0. Antes de tudo (bloqueia as duas lojas)

1. **Tirar "teste / piloto / provisório" do app.** As duas lojas recusam app que se apresenta como versão de teste, e a Apple é explícita nisso (diretriz 2.2). Hoje aparece em:
   - Termos de Uso (`js/content.js`, `TERMS`): "Versão provisória para o piloto", "Nesta versão de teste", seção "Versão de teste… dados fictícios".
   - Política no app (`js/views-auth.js`, `privacyText`): "Versão provisória para o piloto", "Nesta versão de teste".
   - Aprender (`js/views-main.js`): "Conteúdo provisório, pendente de revisão…".
   - Perfil (`js/views-profile.js`): "versão piloto 0.3.2".
   Isso depende da Rosália validar textos e da revisão jurídica/LGPD. Quando ela liberar, é troca de texto.
2. **Mandar a branch `app-nativo` para a `main`**, para as páginas de privacidade e suporte entrarem no ar.
3. **Definir o e-mail público de contato** e trocar `CONTATO-A-DEFINIR@exemplo.com` em `privacidade.html` e `suporte.html`.
4. **Conta pessoal ou de empresa?**

| | Pessoal (CPF) | Empresa (CNPJ) |
|---|---|---|
| Play | US$ 25. Exige teste fechado com **12 testadores por 14 dias** antes da produção. Seu nome aparece na loja | US$ 25. Sem o teste de 14 dias. Exige número **D-U-N-S** (grátis, leva dias) |
| Apple | US$ 99/ano. Seu nome aparece como vendedor | US$ 99/ano. D-U-N-S obrigatório |
| Risco | As duas lojas podem pedir que apps de **saúde** venham de organização. O ReSignifica é educativo e não presta atendimento, então pessoal deve passar, mas não é garantido | Nenhum nesse ponto |

---

## 1. Google Play

### 1.1 Conta
1. Crie a conta em <https://play.google.com/console/signup>, pague US$ 25 e conclua a verificação de identidade (documento + telefone + endereço).

### 1.2 Chave de upload e segredos no GitHub (uma vez)
A Play usa **Play App Signing**: o Google guarda a chave definitiva do app. Você só assina o envio com a **chave de upload**. Se perder essa chave, dá para pedir a troca ao suporte (não é o fim do mundo, mas guarde bem).

```bash
# Precisa do Java (keytool). Guarde o arquivo e as senhas num gerenciador de senhas, fora do repositório.
keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
# Converter para texto (Linux/Mac):
base64 -w0 upload.jks > upload.b64        # no Mac: base64 -i upload.jks -o upload.b64
# Windows (PowerShell):
# [Convert]::ToBase64String([IO.File]::ReadAllBytes("upload.jks")) | Out-File upload.b64 -Encoding ascii
```

Em **GitHub → Settings → Secrets and variables → Actions → New repository secret**:

| Segredo | Valor |
|---|---|
| `ANDROID_KEYSTORE_B64` | conteúdo de `upload.b64` |
| `ANDROID_KEYSTORE_PASSWORD` | senha do keystore |
| `ANDROID_KEY_ALIAS` | `upload` |
| `ANDROID_KEY_PASSWORD` | senha da chave (a mesma, se você deu Enter) |

### 1.3 Gerar o .aab
GitHub → **Actions → Lojas (Google Play e App Store) → Run workflow** → plataforma `android`.
Ao terminar, baixe `android-playstore` em *Artifacts*. O resumo da execução mostra o arquivo e o versionCode. Se aparecer `ENSAIO-nao-enviar`, faltou segredo.

### 1.4 Criar o app no Console
1. *Criar app*: nome **ReSignifica**, idioma pt-BR, **App**, **Gratuito**, aceite as declarações.
2. *Painel → Configurar seu app*: preencha cada item com `lojas/FICHAS.md` (privacidade, acesso ao app, anúncios, classificação, público-alvo 18+, Segurança dos dados, apps de saúde).
3. *Presença na loja → Ficha principal*: textos de `FICHAS.md`, ícone 512, gráfico de destaque 1024×500 e capturas (`CAPTURAS.md`).

### 1.5 Testes e produção
1. *Testar → Teste interno*: crie uma versão, envie o `.aab`, adicione seu e-mail como testador, instale pela Play e confira.
2. Conta pessoal: *Teste fechado* com **pelo menos 12 testadores inscritos por 14 dias seguidos** (amigos, pacientes do piloto). Depois o Console libera o pedido de acesso à produção.
3. *Produção → Criar versão* → mesmo `.aab` (ou um mais novo) → *Enviar para revisão*. Leva de horas a alguns dias.

### 1.6 Envio automático (opcional, depois do primeiro envio manual)
Crie uma conta de serviço no Google Cloud, dê acesso a ela em *Play Console → Usuários e permissões* (liberar versões em faixas de teste) e salve o JSON no segredo `PLAY_SERVICE_ACCOUNT_JSON`. A partir daí cada execução sobe o `.aab` para o **teste interno como rascunho**; a publicação continua sendo um clique seu.

### Atenção: verificação de desenvolvedor Android
Desde 30/09/2026, no Brasil, apps instalados em celulares Android certificados precisam ser de **desenvolvedor verificado**, inclusive fora da Play. Publicando na Play, o app fica coberto pela sua conta. O **APK do link fixo** (assinado com a chave de teste pública do repositório) pode passar a ser bloqueado na instalação. Depois que o app estiver na Play, o caminho seguro é mandar os testadores para a Play e aposentar o link. Fonte: [Android Developers Blog](https://android-developers.googleblog.com/2026/06/android-developer-verification.html).

---

## 2. App Store (iPhone)

O workflow assina e envia ao TestFlight **sem você precisar de Mac**. Precisa de 7 segredos.

### 2.1 Conta
1. Inscreva-se em <https://developer.apple.com/programs/enroll/> pelo app **Apple Developer** no iPhone (é o caminho mais rápido para pessoa física) e pague US$ 99/ano. Aprovação: de horas a 2 dias.
2. Anote o **Team ID** (10 caracteres) em *developer.apple.com → Account → Membership details*.

### 2.2 Registrar o app
1. *Certificates, Identifiers & Profiles → Identifiers → +* → App IDs → App → Bundle ID explícito **`br.com.resignifica.app`**, descrição "ReSignifica". Não marque nenhuma capability (o lembrete é notificação local, não precisa de Push).
2. *App Store Connect → Apps → + Novo app*: iOS, nome **ReSignifica**, idioma Português (Brasil), bundle `br.com.resignifica.app`, SKU `resignifica`.

### 2.3 Certificado de distribuição (sem Mac, com OpenSSL)
```bash
openssl genrsa -out dist.key 2048
openssl req -new -key dist.key -out dist.csr -subj "/emailAddress=SEU_EMAIL/CN=Marlon/C=BR"
```
1. *Certificates → +* → **Apple Distribution** → envie `dist.csr` → baixe `distribution.cer`.
2. Monte o `.p12`:
```bash
openssl x509 -inform DER -in distribution.cer -out dist.pem
openssl pkcs12 -export -legacy -inkey dist.key -in dist.pem -out dist.p12   # sem -legacy se o OpenSSL for 1.x
base64 -w0 dist.p12 > dist.p12.b64
```
(Com Mac: Xcode → Settings → Accounts → Manage Certificates → + Apple Distribution, depois exporte o `.p12` pelo Acesso às Chaves.)

### 2.4 Perfil de provisionamento
*Profiles → +* → **App Store Connect** → App ID `br.com.resignifica.app` → o certificado acima → nome **ReSignifica App Store** → baixe o `.mobileprovision` e converta: `base64 -w0 ReSignifica_App_Store.mobileprovision > perfil.b64`.

### 2.5 Chave da API do App Store Connect
*App Store Connect → Usuários e acesso → Integrações → App Store Connect API → +* → nome "GitHub", acesso **App Manager** → baixe o `.p8` (só dá para baixar uma vez). Anote o **Key ID** e o **Issuer ID**.

### 2.6 Segredos no GitHub

| Segredo | Valor |
|---|---|
| `IOS_DIST_CERT_P12_B64` | conteúdo de `dist.p12.b64` |
| `IOS_DIST_CERT_PASSWORD` | senha que você deu ao `.p12` |
| `IOS_PROFILE_B64` | conteúdo de `perfil.b64` |
| `IOS_TEAM_ID` | Team ID |
| `ASC_KEY_ID` | Key ID da chave da API |
| `ASC_ISSUER_ID` | Issuer ID |
| `ASC_KEY_P8` | conteúdo do `.p8` (texto, com as linhas BEGIN/END) |

### 2.7 Enviar ao TestFlight
*Actions → Lojas → Run workflow* → `ios`. O build aparece em *App Store Connect → TestFlight* em 10 a 30 minutos. Responda a pergunta de criptografia (ver `FICHAS.md`), adicione-se como testador interno e instale pelo app **TestFlight** no iPhone.

### 2.8 Ficha e revisão
1. *Distribuição → versão 0.4.0*: textos, capturas 6,9", URL de suporte e privacidade (`FICHAS.md`, `CAPTURAS.md`).
2. *Privacidade do app*: **Dados não coletados**. *Classificação etária*: questionário de `FICHAS.md`.
3. *Build*: escolha o build do TestFlight. Preencha as **notas para a revisão** de `FICHAS.md`.
4. *Enviar para revisão*. Normalmente 1 a 3 dias. Se recusarem, a mensagem cita a diretriz; me mande que eu ajusto.

O app foi configurado **só para iPhone** (sem iPad). Isso dispensa capturas de iPad e a revisão em iPad. No iPad ele ainda roda em modo de compatibilidade.

---

## 3. Atualizações depois de publicado

1. Suba `versionName` (`mobile/android/app/build.gradle`) e `MARKETING_VERSION` (Xcode) para a nova versão, ex. `0.4.1`.
2. Crie a tag: `git tag loja-v0.4.1 && git push origin loja-v0.4.1`. O workflow roda sozinho.
3. Play: nova versão na faixa com o `.aab`. Apple: nova versão na ficha, escolha o build, envie.

## Validade das credenciais

| Item | Expira | O que fazer |
|---|---|---|
| Conta Apple | 1 ano | Renovar o pagamento |
| Certificado Apple Distribution + perfil | 1 ano | Repetir 2.3 e 2.4 e atualizar os 3 segredos `IOS_*` |
| Chave da API (`.p8`) | Não expira | — |
| Chave de upload Android | ~27 anos | Guardar |
