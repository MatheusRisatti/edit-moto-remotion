# EditMoto — Template Remotion para Reels de Moto

Projeto em **Remotion (React + TypeScript)** para criar edições verticais **9:16 (1080×1920)** de moto 100% locais, mantendo suas filmagens reais, com **6 estilos reutilizáveis**, sincronização exata por BPM/drop e **blur de placa rastreado frame a frame** via OpenCV Optical Flow.

---

## Estilos Disponíveis

A documentação técnica completa de cada estilo está em [docs/ESTILOS.md](docs/ESTILOS.md) e os presets estão em [src/styles/catalog.ts](src/styles/catalog.ts):

| ID | Nome | Vibe | Destaques |
| :--- | :--- | :--- | :--- |
| `clean-punch` ⭐ | **CleanPunch** | Limpo + impacto na batida | **Estilo principal:** blocos longos de 4 batidas mantendo a mesma cena e **punch-glitch no meio do mesmo clipe** (`midImpacts`) sem cortar fora; luminosidade equalizada e blur na placa |
| `night-reveal` | **Night Reveal** | Dark noturno dramático | Alto contraste, vinheta forte, glow vermelho/âmbar atmosférico, push-in lento |
| `cinematic-flow` | **Cinematic Flow** | Showcase fluido | Abertura em rack-focus (desfoque → foco), câmera lenta suave e crossfades |
| `energy-surge` | **Energy Surge** | Alta energia noturna | Speed ramp acelerado, flash carmesim, zoom blur e camera shake |
| `punch-glitch` | **Punch & Glitch** | Street showcase (CapCut/AE) | Cortes rápidos na batida com punch-in elástico, RGB split e zoom blur |
| `clean-beat-cuts` | **Clean Beat Cuts** | Urbano limpo | Fade-in do preto + cortes secos precisos sem glitch |

---

## Pré-requisitos

- **Node.js** 20+ (`npm`)
- **Python 3.10+** *(opcional — apenas se quiser usar o rastreamento automático de placa em `scripts/track-plates.py`)*

---

## Como Usar com os Vídeos da Sua Moto

### 1. Clone e instale as dependências
```bash
git clone https://github.com/MatheusRisatti/edit-moto-remotion.git
cd edit-moto-remotion
npm install
```

### 2. Adicione suas mídias em `assets/`
Coloque os vídeos da sua moto (`.mp4`/`.mov`), fotos (opcional) e a música (`.mp3`/`.wav`) dentro da pasta `assets/`.  
*(Esses arquivos são ignorados pelo `.gitignore` e ficam apenas na sua máquina.)*

### 3. Mapeie seus arquivos automaticamente
```bash
npm run probe
```
Isso usa o `ffprobe` embutido do Remotion para ler duração, resolução, orientação e FPS dos seus clipes e gerar `src/data/assets-manifest.json`.

### 4. Ajuste a timeline para os seus clipes
Edite (ou crie uma cópia de) `src/data/timeline-eyefunk-v2.ts` informando:
- Os nomes dos seus arquivos em `assets/`
- O ponto inicial (`startFromSec`) e duração em batidas (`4 * BEAT_SEC` para blocos longos no estilo **CleanPunch**)
- O `brightness` por clipe para manter **uniformidade de luminosidade** entre cenas
- A música (`musicFile`) e o segundo de início (`musicStartFromSec`, idealmente 6 batidas antes do drop)

### 5. Visualize ao vivo no Remotion Studio
```bash
npm run studio
```
Abra `http://localhost:3000`, escolha o estilo desejado na barra lateral e faça ajustes finos em tempo real.

### 6. Exporte o MP4 final
Pelo botão **Render** do Remotion Studio ou via terminal (qualidade máxima para Reels):
```bash
npx remotion render EyeFunk-V2-CleanPunch out/meu-reel.mp4 --crf=16
```

---

## Blur de Placa Rastreado Frame a Frame (Opcional)

Para borrar a placa acompanhando o movimento da câmera (com margem de segurança `+28%` e proteção também nas camadas de RGB split):

```bash
pip install opencv-python-headless numpy
python scripts/track-plates.py
```

O script gera `src/data/plate-tracks.json` usando **Lucas-Kanade Optical Flow + RANSAC**, que é aplicado automaticamente via homografia `matrix3d` em [src/components/LicensePlateOverlay.tsx](src/components/LicensePlateOverlay.tsx).

---

## Estrutura do Projeto

```text
├── assets/                     # Seus vídeos, fotos e músicas (ignorado no git)
├── docs/
│   └── ESTILOS.md              # Catálogo documentado dos 6 estilos
├── scripts/
│   ├── probe-assets.mjs        # Leitor local de metadados (ffprobe do Remotion)
│   └── track-plates.py         # Rastreador frame a frame de placa (OpenCV)
├── src/
│   ├── components/
│   │   ├── StyledClip.tsx      # Motor de efeitos (punch-in, RGB split, midImpacts, grading)
│   │   └── LicensePlateOverlay.tsx # Blur/overlay 3D por homografia matrix3d
│   ├── compositions/
│   │   └── MotoEdit.tsx        # Composição principal reutilizável
│   ├── data/
│   │   ├── timeline-default.ts
│   │   ├── timeline-eyefunk-v2.ts
│   │   ├── timeline-video2.ts
│   │   └── timeline-v2-cleanpunch.ts
│   ├── styles/
│   │   └── catalog.ts          # Presets dos 6 estilos
│   ├── Root.tsx                # Registro das composições 9:16
│   └── index.ts
├── remotion.config.ts
└── package.json
```

---

## Licença

[MIT](LICENSE)
