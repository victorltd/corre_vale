# Corre Vale 🏃‍♂️🌅

Calendário unificado de corridas de rua e guias locais para corredores de **Petrolina (PE)** e **Juazeiro (BA)** — Vale do São Francisco.

Construído com **Astro 5** + **Tailwind CSS v4**, 100% estático e pronto para publicação gratuita no **GitHub Pages**.

---

## O que o site inclui

- **Calendário unificado por mês** com busca e filtros instantâneos (cidade, mês, distância, modalidade, status e provas já realizadas).
- **Página individual para cada corrida** com SEO (`SportsEvent` JSON-LD), botão de inscrição oficial, link do Google Maps, cupom copiável, **Google Calendar**, download de arquivo **`.ics`** e compartilhamento formatado para **WhatsApp**.
- **Guias locais do Vale:**
  - **Onde Treinar:** Orlas de Petrolina e Juazeiro, Parque Josepha Coelho, Parque do Povo e travessia da Ponte Presidente Dutra.
  - **Assessorias e Grupos:** diretório de assessorias técnicas e grupos abertos.
  - **Fotos & Inscrições:** links diretos para Fotop, Foco Radical, CronosChip, Santana Sport, Central das Inscrições e Ticket Sports.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

O site ficará disponível em `http://localhost:4321/`.

Para validar tipagem, esquema dos dados JSON e gerar o build de produção:

```bash
npm run build
```

---

## Como publicar no GitHub Pages (passo a passo)

1. Crie um repositório público no GitHub (por exemplo, `corre-vale`).
2. Envie este projeto para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "chore: versão inicial do Corre Vale"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/corre-vale.git
   git push -u origin main
   ```
3. No GitHub, abra **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
4. Aguarde ~1 minuto: o workflow `.github/workflows/deploy.yml` fará o build e publicará o site em `https://SEU-USUARIO.github.io/corre-vale/`.

> **Domínio próprio no futuro:** se você registrar um domínio (ex: `correvale.com.br`), basta configurar o domínio nas configurações do GitHub Pages e alterar `SITE_URL` e `BASE_PATH: /` no arquivo `.github/workflows/deploy.yml`.

---

## Como cadastrar ou atualizar uma corrida

Todas as provas ficam em **`src/data/corridas.json`**. Você pode editar diretamente no GitHub (até pelo celular!) — ao salvar o commit na `main`, o site é atualizado automaticamente.

### Modelo para copiar e colar em `src/data/corridas.json`

```json
{
  "id": "nome-da-corrida-2027",
  "nome": "Nome Completo da Corrida 2027",
  "mes": "2027-07",
  "data": "2027-07-18",
  "horario": "06:00",
  "cidade": "Petrolina",
  "estado": "PE",
  "bairro": "Orla II",
  "localLargada": "Porta do Rio — Orla II de Petrolina",
  "linkMaps": "https://www.google.com/maps/search/?api=1&query=Porta+do+Rio+Petrolina+PE",
  "distancias": ["5K", "10K"],
  "modalidade": "rua",
  "status": "inscricoes-abertas",
  "organizador": "Nome da Organização",
  "plataforma": "CronosChip",
  "linkInscricao": "https://cronoschip.com.br/inscricao&id=000",
  "resumo": "Descrição curta e direta da prova.",
  "retiradaKit": "Local e horário de retirada do kit (opcional).",
  "observacoes": "Dicas ou avisos extras (opcional).",
  "cupom": {
    "codigo": "CORREVALE10",
    "desconto": "10% OFF",
    "observacao": "Válido até o 1º lote"
  },
  "destaque": false,
  "dataConfirmada": true
}
```

> **Previsões sem data oficial:** quando a corrida ainda não tiver dia confirmado nem página oficial de inscrição, informe apenas `"mes": "2027-07"`, deixe `"dataConfirmada": false`, `"status": "em-breve"` e **omita** `"data"`, `"horario"` e `"linkInscricao"`.

### Valores aceitos pelo validador automático

- **`cidade`**: `"Petrolina"`, `"Juazeiro"`, `"Sobradinho"`, `"Petrolina / Juazeiro"` ou `"Petrolina / Juazeiro / Sobradinho"`
- **`estado`**: `"PE"`, `"BA"` ou `"PE / BA"`
- **`modalidade`**: `"rua"`, `"trail"`, `"noturna"`, `"triathlon"`, `"obstaculos"` ou `"kids"`
- **`status`**: `"inscricoes-abertas"`, `"em-breve"`, `"esgotada"` ou `"encerrada"`
- **`mes`**: sempre obrigatório no formato `AAAA-MM`
- **`data`**: opcional (obrigatória apenas quando `dataConfirmada: true`), no formato `AAAA-MM-DD`

Os demais dados ficam em:
- `src/data/cupons.json` (cupons gerais de fotos, lojas e assessorias; cupons de corridas específicas podem ser colocados direto dentro da corrida em `src/data/corridas.json` e aparecem automaticamente na página `/cupons/`)
- `src/data/parceiros.json` (patrocinadores e parceiros locais exibidos na faixa **Parceiros do Vale** na Home)
- `src/data/equipamentos.json` (recomendações da página `/equipamentos/` prontas para trocar pelas suas URLs de afiliado Amazon / Mercado Livre / Centauro)
- `src/data/onde-treinar.json`
- `src/data/assessorias.json`
- `src/data/fotos.json`

### Ativar Analytics gratuito (GA4 ou Cloudflare Web Analytics)

Em **`src/config/site.ts`**, preencha um (ou ambos) dos campos em `SITE_ANALYTICS`:
- `gaMeasurementId`: cole o ID `G-XXXXXXXXXX` criado gratuitamente no Google Analytics 4 (já envia eventos automáticos `inscricao_click`, `cupom_copy`, `calendario_ics`, `afiliado_click` e `parceiro_click`).
- `cloudflareBeaconToken`: cole o token gratuito do Cloudflare Web Analytics (sem cookies).

### Modelo para cadastrar um parceiro em `src/data/parceiros.json`

```json
{
  "id": "clinica-fisiovale",
  "nome": "Clínica FisioVale",
  "segmento": "Fisioterapia Esportiva",
  "cidade": "Petrolina - PE",
  "descricao": "Recovery pós-prova, liberação miofascial e prevenção de lesões para corredores.",
  "beneficio": "10% OFF para leitores do Corre Vale",
  "url": "https://instagram.com/exemplo",
  "destaque": true,
  "ativo": true
}
```

### Modelo para cadastrar um cupom avulso em `src/data/cupons.json`

```json
{
  "id": "fotop-vale-10",
  "titulo": "10% OFF nas fotos do Vale",
  "parceiro": "Fotop",
  "categoria": "fotos",
  "codigo": "CORREVALE10",
  "desconto": "10% OFF",
  "descricao": "Desconto válido para pacotes de fotos nas corridas de Petrolina e Juazeiro.",
  "validade": "31/12/2027",
  "url": "https://fotop.com.br/",
  "ativo": true
}
```
