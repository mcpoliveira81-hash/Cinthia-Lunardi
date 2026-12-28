# Cínthia Lunardi — Lentes e Facetas em Resina

Landing page institucional · **projeto demonstrativo do KHORA LAB — Web Architecture Studio**
São Luiz Gonzaga — RS · 28/12/2026

> Site conceitual. Não representa site oficial, contratado ou aprovado pela profissional.

---

## Como abrir

Abra `index.html` no navegador. Não precisa de build nem de servidor.

```
index.html     estrutura e conteúdo
styles.css     identidade visual (paleta, tipografia, movimento)
fontes.css     Cormorant Garamond + Inter hospedadas em fontes/ (funciona offline)
script.js      interações + dados do cliente
img/           fotografias fornecidas (as originais seguem na raiz)
```

**Mapa:** o embed do Google Maps entra por cima de um painel desenhado com endereço e botão
"Abrir no Google Maps". Se o embed for bloqueado ou não carregar, o painel fica no lugar —
a página nunca mostra um quadrado em branco.

---

## Decisões do escopo

| Item | Escolha |
|---|---|
| Modelo de hero | **Retrato editorial** — título serifado de um lado, rosto grande do outro, muito respiro |
| Efeito marcante (só um) | **Luz quente que acompanha o mouse** sobre o retrato no hero |
| Momento interativo do nicho (dentistas) | **Etapas do tratamento avançando no scroll** — seção fixa com as 4 etapas |
| Formatos por seção | foto full-bleed → faixa fina → retrato dividido → bento → galeria escalonada → seção fixa → acordeão → contato full-bleed |
| Menu | vidro escuro ao rolar, 6 itens + um único CTA repetido |
| Celular | sem efeito de mouse, bento vira carrossel com snap, foto reenquadrada para o rosto não ser cortado, etapas viram lista estática |

Seções fora por falta de conteúdo real: **Espaço** (sem fotos do consultório) e **Depoimentos** (sem depoimentos autorizados). As etapas de tratamento e o "como funciona" foram fundidos em uma única seção para não repetir o mesmo conteúdo duas vezes.

---

## Paleta

Extraída do vestido vinho da fotografia de referência (`img/retrato-vinho.jpg`). Os nomes das variáveis são os do escopo; os valores são **sugestão** e ficam em aberto até a conversa.

| Variável | Valor | Nome |
|---|---|---|
| `--cor-fundo` | `#F6EFE8` | marfim quente |
| `--cor-superficie` | `#FFFFFF` | branco |
| `--cor-texto` | `#2A2422` | grafite suave |
| `--cor-destaque` | `#7B1F36` | vinho profundo |
| `--cor-escuro` | `#2A1116` | vinho escuro |
| `--cor-nude` | `#EFE0D9` | nude rosado |
| `--cor-champagne` | `#C6A473` | champagne discreto |
| `--fonte-titulo` | Cormorant Garamond | serifada editorial |
| `--fonte-texto` | Inter | sans-serif limpa |

---

## Preencher antes de publicar

Tudo está no objeto `dados`, no topo do `script.js`. **Campo vazio = elemento oculto na página**, nada aparece como "XXX".

```js
whatsapp: '5555996181365',  // +55 55 99618-1365 — preenchido
cro: '',                    // 'CRO-RS 00000' — pendente
horarios: '',               // 'Segunda a sexta, das 8h às 18h' — pendente
```

O WhatsApp já está ligado nos 5 pontos da página (CTA do header, hero, menu mobile,
seção de contato e o botão flutuante no canto inferior direito), todos com mensagem
pré-escrita. Sem número informado, os botões levam até a seção de Contato e um aviso
discreto aparece pedindo o dado — esse caso não está mais ativo.

---

## Checklist de conformidade (publicação)

- [ ] **Registro profissional** — número do CRO informado pela própria profissional.
- [ ] **Antes e depois** — confirmar com o responsável técnico o que pode ser exibido (Código de Ética Odontológica e Resolução CFO nº 196/2019) e a autorização de uso das imagens pelos pacientes.
- [ ] **Autorização das fotografias** — retratos e casos para uso publicitário.
- [ ] **Nenhum número, percentual, promessa de resultado ou depoimento foi inventado** — se algum for adicionado, checar as regras do conselho antes.
- [ ] **WhatsApp, horários e endereço** conferidos com a profissional.
- [ ] Conteúdo passa por revisão dela antes de ir ao ar.

---

## Perguntas para a cliente

1. Qual serviço deve aparecer primeiro — lentes, facetas ou os dois com o mesmo peso?
2. Quem é o paciente que você quer atender? (isso muda o tom do texto)
3. Três palavras para a sensação que o site deve passar.
4. Há mais fotos profissionais suas e do espaço? Sem elas, a seção "Espaço" fica de fora.
5. Tem logo, cores ou referências que gosta ou detesta?
6. Registro profissional, endereço, horários e WhatsApp.
7. Os casos antes e depois podem ser publicados? Com autorização dos pacientes?
