# Monitor de Postura com Webcam

Este projeto é um **web app leve** que utiliza a webcam do computador para monitorar a postura do usuário em tempo real. Ele detecta desalinhamento dos ombros, inclinação da cabeça para frente ou para os lados, e fornece feedback visual na tela. O app é otimizado para **baixo consumo de CPU e energia**, processando apenas um frame a cada 15 segundos por padrão.  

## Funcionalidades

- Detecção de **ombros desalinhados**  
- Detecção de **cabeça inclinada para frente**  
- Detecção de **cabeça inclinada para direita ou esquerda**  
- **Feedback visual** em cores:
  - Verde ✅: postura correta  
  - Vermelho ⚠: ombros desalinhados  
  - Laranja ⚠: cabeça inclinada para frente  
  - Roxo ⚠: cabeça inclinada lateralmente  
- Botão **“Verificar agora”** para análise imediata  
- Rodando **totalmente no navegador**, sem enviar imagens para a nuvem (privacidade garantida)  

## Tecnologias utilizadas

- **[MediaPipe Pose](https://google.github.io/mediapipe/solutions/pose.html)** – detecção de postura baseada em landmarks do corpo  
- **JavaScript / HTML / CSS** – interface e controle da webcam  
- **WebRTC (`navigator.mediaDevices.getUserMedia`)** – acesso à webcam do usuário  

## Como usar

1. Clone este repositório:

```bash
git clone https://github.com/seu-usuario/monitor-postura.git
cd monitor-postura
```

2. Abra o arquivo index.html no navegador (Chrome ou Edge recomendado)

3. Permita o acesso à webcam

4. Clique no botão “Verificar agora” para checar manualmente quando quiser