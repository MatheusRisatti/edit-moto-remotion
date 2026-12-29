# Catálogo de Estilos de Edição — EditMoto (Remotion)

Este documento registra os estilos visuais extraídos dos Reels de referência para reutilização no projeto Remotion. Todos os estilos são pensados para **formato vertical 9:16 (1080×1920)**, tela cheia, **sem textos ou overlays poluindo o quadro** (foco total na moto, câmera, luz e ritmo) e preparados para receber música/BPM depois.

---

## Resumo Rápido dos Estilos

| ID do Estilo | Nome no Remotion Studio | Referência | Vibe Principal | Ritmo / Cortes | Efeitos-Chave |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `night-reveal` | `Estilo1-NightReveal` | [Reel 1](https://www.instagram.com/reel/Dhf-09ZzrE2/?evlk=NTc4MTIwNjQ2YQ==) | Dark noturno dramático | Slow-burn, poucos cortes, revelação gradual | Alto contraste, vinheta pesada, glow vermelho/âmbar atmosférico, push-in lento |
| `cinematic-flow` | `Estilo2-CinematicFlow` | [Reel 2](https://www.instagram.com/reel/DfU51Dks2wI/?avpt=MzRlODBiNWFlZA==) | Showcase automotivo limpo | Fluido, contínuo, sem cortes secos | Rack-focus (desfoque → foco), câmera lenta suave, movimento tipo gimbal, tons frios/limpos |
| `energy-surge` | `Estilo3-EnergySurge` | [Reel 3](https://www.instagram.com/reel/DgzgLq2ymNx/) | Agressivo / alta energia noturna | Aceleração crescente → impacto no drop | Speed ramp acelerado, motion blur, flash carmesim, camera shake de impacto |
| `punch-glitch` | `Estilo4-PunchGlitch` | [Reel 4](https://www.instagram.com/reel/DgYhVfCh3J2/) | Street edit moderno (CapCut/AE) | Intro ~2.5s → cortes rápidos na batida | Punch-in zoom cuts, RGB split (aberração cromática), radial/zoom blur, flash rápido |
| `clean-beat-cuts` | `Estilo5-CleanBeatCuts` | [Reel 5](https://www.instagram.com/reel/DgYQMKxhsmM/) | Street edit limpo / urbano | Fade-in do preto → ~3s suave → hard cuts secos | Cortes secos limpos (sem glitch), leve punch de escala na batida, contraste quente/frio |
| `clean-punch` ⭐ | `EyeFunk-V2-CleanPunch` | **Estilo Assinatura (Híbrido 4 + 5)** | Dark noturno limpo com impacto | Intro 6 batidas → blocos longos de 4 batidas com punch-glitch no meio do **mesmo** clipe | Base limpa + punch-in/RGB split/blur no meio da cena sem trocar de clipe, exposição igualada e blur 3D rastreado na placa |

---

## Detalhamento Técnico de Cada Estilo

### 1. `night-reveal` — Revelação Noturna Dramática
- **Referência:** `https://www.instagram.com/reel/Dhf-09ZzrE2/?evlk=NTc4MTIwNjQ2YQ==` (`__.niyin.__` — BMW S1000RR)
- **Estética:** Sombras profundas no asfalto, iluminação noturna crua com alto contraste e realce nos pontos de luz (faróis LED e lanterna vermelha).
- **Ritmo:** Abertura lenta e misteriosa saindo do escuro; cortes espaçados com crossfade suave para manter a tensão.
- **Efeitos no Remotion:**
  - `filter`: `contrast(1.22) brightness(0.92) saturate(1.12)`
  - Vinheta radial escura (intensidade 0.65)
  - Glow atmosférico vermelho/âmbar pulsante nas bordas inferiores (inspirado no flare noturno da referência)
  - Push-in contínuo lento (`scale 1.00 → 1.07`)
- **Quando usar:** Clipes noturnos na rua, abertura de vídeo ou teasers sombrios destacando faróis e silhueta.

---

### 2. `cinematic-flow` — Fluxo Cinemático (Rack-Focus + Gimbal)
- **Referência:** `https://www.instagram.com/reel/DfU51Dks2wI/?avpt=MzRlODBiNWFlZA==` (`halexgrauu` — BMW S1000RR)
- **Estética:** Limpa, nítida e elegante; tons levemente frios e dessaturados para destacar o brilho metálico da carenagem e das bengalas douradas.
- **Ritmo:** Fluido e contínuo, priorizando takes mais longos com transições suaves (sem cortes agressivos).
- **Efeitos no Remotion:**
  - **Rack-focus na entrada:** começa desfocado (`blur(16px)`) e entra em foco suavemente nos primeiros ~1.2s
  - Movimento de câmera contínuo (zoom + leve drift horizontal/vertical simulando gimbal)
  - `playbackRate` ligeiramente reduzido (`0.82`) para sensação de câmera lenta cinemática
  - `filter`: `contrast(1.1) saturate(0.88) brightness(1.02)`
- **Quando usar:** Para valorizar o design da moto, tomadas em movimento suave ao redor dela e músicas com batida mais envolvente.

---

### 3. `energy-surge` — Pulso de Alta Energia Noturna
- **Referência:** `https://www.instagram.com/reel/DgzgLq2ymNx/` (`will_nsc777` — Triumph Tiger Sport)
- **Estética:** Energia agressiva noturna com acentos em vermelho carmesim e sensação de velocidade/impacto (adaptado para **100% filmagem real**, sem geração por IA).
- **Ritmo:** Construção rápida com aceleração (`speed ramp`) seguida por golpes de impacto em planos frontais e close-ups.
- **Efeitos no Remotion:**
  - `playbackRate` elevado (`1.35`–`1.6`) nos clipes de aproximação e `0.85` no reveal principal
  - Flash carmesim (`#ff1a2b`) nos cortes de impacto
  - Camera shake amortecido no início de cada corte pós-drop
  - Zoom blur de entrada nos cortes rápidos
  - `filter`: `contrast(1.26) saturate(1.25) brightness(0.96)`
- **Quando usar:** Drops pesados de funk/phonk/eletrônica e edits bem agressivas.

---

### 4. `punch-glitch` — Street Showcase (Punch-In + RGB Split)
- **Referência:** `https://www.instagram.com/reel/DgYhVfCh3J2/` (`witor_limaa` — Triumph Tiger Sport 660)
- **Estética:** Estilo moderno de Reels automotivos (CapCut / After Effects), nítido e com impacto visual forte na virada da batida.
- **Ritmo:**
  1. **Intro (~2.5s):** Plano aberto 3/4 estável preparando o drop.
  2. **Drop (cortes rápidos 0.55s–0.9s):** Sequência acelerada alternando ângulos (faróis LED, carenagem/bengalas, traseira, fotos em flash) com punch-in.
- **Efeitos no Remotion:**
  - **Punch-in elástico** na entrada de cada corte pós-intro (`scale 1.18 → 1.02` com curva rápida)
  - **RGB Split (aberração cromática)** nos primeiros frames de cada corte de impacto
  - **Zoom/motion blur** de impacto no corte
  - Micro camera shake + flash branco rápido (`opacity 0.25 → 0`)
- **Quando usar:** Melhor opção versátil para Reels virais de moto sincronizados com batida forte.

---

### 5. `clean-beat-cuts` — Cortes Secos Limpos na Batida
- **Referência:** `https://www.instagram.com/reel/DgYQMKxhsmM/` (`jotave.grau` — Triumph Tiger Sport 660)
- **Estética:** Urbana, limpa e refinada — sem distorção RGB ou glitch; deixa a nitidez do 4K e o timing exato dos cortes fazerem o trabalho.
- **Ritmo:**
  1. **Fade-in do preto (~0.6s)**
  2. **Intro (~3.0s):** Plano aberto fluido da moto
  3. **Drop (cortes secos 0.6s–1.1s):** Jump cuts precisos alternando planos abertos, detalhes mecânicos e fotos.
- **Efeitos no Remotion:**
  - Fade-in suave do preto
  - Hard cuts limpos sem blur nem glitch
  - Leve punch de escala (`1.06 → 1.00`) apenas para marcar a batida com elegância
  - `filter`: `contrast(1.14) saturate(1.12) brightness(1.03)`
- **Quando usar:** Quando você quer uma edit profissional, limpa e atemporal onde a qualidade da filmagem é o destaque.

---

### 6. `clean-punch` ⭐ — CleanPunch (Estilo Assinatura Aprovado)
- **Origem:** Evolução híbrida dos Estilos 4 (`punch-glitch`) e 5 (`clean-beat-cuts`), refinada na composição `EyeFunk-V2-CleanPunch` (`src/data/timeline-eyefunk-v2.ts`).
- **Estética:** Limpa, cinematográfica e coerente — mantém o mesmo clima/iluminação por mais tempo em cada cena (rua noturna dark + cenas estéticas de garagem com pisca-alerta equalizadas para o mesmo tom escuro), sem choques bruscos de claridade entre cortes.
- **Estrutura de Ritmo (Sincronizada ao BPM da música):**
  1. **Intro / Build-up (6 batidas):** Clipe contínuo sombrio preparando o drop (fade-in do preto nos primeiros ~18 frames).
  2. **Drop + Blocos Coesos (4 batidas por cena):** Em vez de cortar a cada 1–2 batidas, cada cena fica **4 batidas inteiras** na tela para o espectador curtir a estética e o ângulo da moto.
  3. **Punch-Glitch no meio do MESMO clipe (`midImpacts`):** Na batida 2 (metade do bloco), dispara o impacto de **punch-in + RGB split + zoom blur + micro shake + flash branco sutil** *sem trocar de vídeo*, mantendo a continuidade da cena e só cortando para o próximo clipe no bloco seguinte.
  4. **Encerramento (4 batidas):** Cena final limpa (ex.: traseira dark com lanterna vermelha) com fade-out suave de vídeo e áudio.
- **Efeitos e Parâmetros-Chave no Remotion:**
  - **Base limpa (`clean-beat-cuts`):** `contrast(1.14) saturate(1.10) brightness(1.03)`, vinheta suave (`0.28`), drift zoom contínuo (`0.04`).
  - **Impacto seletivo (`impactGlitch` no DROP + `midImpacts` na batida 2 de cada bloco):**
    - `cutPunchScale`: `1.18 → 1.00` (curva cúbica rápida em 9 frames)
    - `rgbSplitPx`: `9px → 0` (aberração cromática sutil)
    - `cutBlurPx`: `8px → 0` (zoom/motion blur curto)
    - `shakePx`: `9px` amortecido
    - `cutFlashColor`: `#ffffff` (`opacity 0.22 → 0`)
  - **Consistência de luminosidade:** Cada clipe usa `brightness` calibrado para igualar a exposição (ex.: cenas de garagem reduzidas para `0.54–0.64` para casar com a rua dark; evitar clipes com tom arroxeado destoante).
  - **Censura de placa sem vazamento:** Blur forte (`backdropFilter: blur(26px)`) com margem de segurança `+28%`, rastreado frame a frame via OpenCV Optical Flow (`scripts/track-plates.py` → `src/data/plate-tracks.json`) com homografia `matrix3d` aplicada também nas camadas de RGB split.
- **Como reutilizar o `CleanPunch` em uma nova edit:**
  1. Coloque a nova música em `assets/` e identifique o BPM e o segundo exato do drop.
  2. Inicie a música **6 batidas antes do drop** (`musicStartFromSec = dropSec - 6 * (60 / bpm)`).
  3. Crie uma nova timeline (baseada em `src/data/timeline-eyefunk-v2.ts`) com **blocos de 4 batidas** usando apenas clipes de **luminosidade compatível** (ajustando `brightness` por clipe quando necessário).
  4. Ative `impactGlitch: true` no 1º bloco do drop e `midImpacts: [{ atSec: 2 * BEAT_SEC, glitch: true }]` nos blocos principais.
  5. Para clipes onde a placa aparece, rode `python scripts/track-plates.py` para gerar o rastreamento frame a frame do blur.

---

## Como Reutilizar e Criar Novos Estilos

1. **Trocar de estilo sem reeditar os clipes:** Todos os estilos estão definidos em `src/styles/catalog.ts`. No Remotion Studio, basta selecionar outra composição na barra lateral (`Estilo1-NightReveal` até `Estilo5-CleanBeatCuts`) ou alterar `styleId` no painel de props da composição `Studio-Custom`.
2. **Adicionar música depois:** Coloque o arquivo `.mp3` ou `.wav` dentro de `assets/`, rode `npm run probe` e informe o nome do arquivo em `musicFile` (e o `bpm`, se quiser alinhar os cortes à batida).
3. **Criar um novo estilo:** Adicione uma nova entrada no objeto `STYLE_CATALOG` em `src/styles/catalog.ts` e registre a composição em `src/Root.tsx`.
