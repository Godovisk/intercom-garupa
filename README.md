# Intercom Garupa

Intercom de voz entre dois celulares (piloto e garupa), pelo hotspot, com reconexão automática.

**App:** https://godovisk.github.io/intercom-garupa/

## Como usar
1. O celular A liga o hotspot e o B conecta nele. Cada um pareia o fone do capacete no próprio celular.
2. Primeira vez: A toca em **Criar conversa**, B em **Entrar na conversa**, e vocês leem o QR um do outro.
3. Das próximas vezes: os dois tocam em **Conectar com o parceiro** (precisa de internet pelo hotspot ou pelos dados).

## Recursos
- Voz direta pelo Wi-Fi do hotspot (WebRTC, Opus 48 kbps com correção de perda de pacotes).
- Se a conexão cair, reconecta sozinho: tenta de novo pelo hotspot ou pela internet dos dados móveis.
- Sinalização de reconexão criptografada (AES-GCM) por brokers MQTT públicos; a voz nunca passa por eles.
- Áudio para moto: corte de vento (filtro de graves), portão de ruído com calibração, clareza da voz, compressor e limitador.
- Perfis Cidade, Estrada e Vento forte; volume extra e clareza para a voz recebida.
- Seleção de microfone e (quando o celular permite) da saída de som.
- Funciona offline depois de aberto uma vez; dá para adicionar à tela inicial.
