# ReSignifica nativo (Android e iPhone)

O app nativo é o **mesmo PWA** (raiz do repositório) dentro de uma casca nativa feita com
[Capacitor 8](https://capacitorjs.com). Uma base de código só: corrigiu no PWA, vale para os três.

```
 raiz do repo (PWA)            mobile/                         lojas / aparelhos
 ┌──────────────────┐  sync   ┌─────────────────────────┐
 │ index.html, js/, │ ──────▶ │ www/ (cópia + capacitor)│
 │ css/, icons/ ... │         ├─────────────────────────┤  GitHub Actions   ┌──────────────┐
 └──────────────────┘         │ android/  (Gradle)      │ ────────────────▶ │ APK / AAB    │
                              │ ios/      (Xcode + SPM) │ ──── Mac ───────▶ │ IPA (Xcode)  │
                              └─────────────────────────┘                   └──────────────┘
```

## O que muda no app nativo (js/native.js)

| Recurso | PWA (navegador) | App nativo |
|---|---|---|
| Dados | IndexedDB cifrado; Safari pode apagar após ~7 dias sem uso se não instalado | IndexedDB cifrado dentro do app; não sofre essa limpeza |
| Lembrete diário | Só com o app aberto/em segundo plano | Agendado pelo sistema, chega com o app fechado |
| PDF, backup, exportação | Download do navegador | Menu do sistema: salvar em Arquivos/Drive ou enviar |
| Backup em nuvem do Android | n/a | **Desligado** (dados ficam só no aparelho; use o backup do app) |
| Service worker | Sim (offline) | Não precisa: os arquivos já estão no pacote |

No navegador, `RS.native.isNative` é `false` e nada muda.

## Gerar os apps

### Android (sem precisar de nada instalado)

**Link fixo (sempre a versão mais nova):**
https://github.com/Marlon-TI/resignifica/releases/download/android/ReSignifica.apk

Abra no celular Android, baixe e toque no arquivo. Na primeira vez o Android pede para
permitir "instalar apps desconhecidos" para o navegador.

Todo push na branch `app-nativo` roda o workflow **Apps nativos**, que compila, testa no
emulador e substitui o APK desse link.

O APK de teste é assinado com `android/app/teste.keystore` (no repositório, de propósito):
cada versão nova instala por cima da anterior **sem apagar os dados**. Não serve para a Play Store.

Para a Play Store (AAB), cadastre 4 segredos em *Settings → Secrets and variables → Actions*:

| Segredo | Valor |
|---|---|
| `ANDROID_KEYSTORE_B64` | `base64 -w0 upload.jks` |
| `ANDROID_KEYSTORE_PASSWORD` | senha do keystore |
| `ANDROID_KEY_ALIAS` | alias da chave |
| `ANDROID_KEY_PASSWORD` | senha da chave |

Criar a chave: `keytool -genkeypair -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`.
Guarde o `.jks` e as senhas fora do repositório. Com os segredos, o workflow gera também `ReSignifica-playstore.aab`.

### iPhone (exige Mac com Xcode 26+)

A CI só confirma que o projeto compila (simulador). Para instalar num iPhone:

```bash
cd mobile
npm ci
npm run sync          # copia o PWA e sincroniza Android + iOS
npx cap open ios      # abre no Xcode
```

No Xcode: *Signing & Capabilities* → escolha seu Team (Apple ID) → conecte o iPhone → ▶ Run.

- **Apple ID grátis:** instala só no seu iPhone, expira em 7 dias (reinstale pelo Xcode).
- **Apple Developer (US$ 99/ano):** TestFlight para até 10.000 testadores e publicação na App Store.

### Local (Android Studio)

```bash
cd mobile && npm ci && npm run sync && npx cap open android
```

## Antes de publicar nas lojas

- `appId` = `br.com.resignifica.app`. **Não muda depois de publicado.** Troque agora se quiser outro.
- Política de privacidade em URL pública (obrigatória nas duas lojas, ainda mais para app de saúde mental).
- Google Play: formulário de Segurança dos dados e declaração de app de saúde.
- Apple: "Privacy Nutrition Label"; a revisão costuma questionar app que é "só um site" (guideline 4.2). O lembrete nativo e o funcionamento offline ajudam.
