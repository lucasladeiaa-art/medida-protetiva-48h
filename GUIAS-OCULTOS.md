# Guias de Proteção — ocultos (reversível)

Em 07/12/2026 (horário de Belém, UTC-3), Lucas decidiu tirar do ar, por enquanto, os Guias de Proteção (e-books de medida protetiva, CAC e Família). **Nenhum arquivo foi apagado.** As páginas e as artes continuam no repositório. O que mudou foi a visibilidade: os links de entrada saíram do site, a página canônica saiu do sitemap e passou a ter `noindex`.

Quando for a hora de voltar, siga a seção “Como reverter”, no fim deste arquivo.

## O que é “Guia de Proteção” neste site

A coleção de e-books mora em `/materiais/` (URL canônica). `/guias/` e `/medida-protetiva-48h/materiais/` só redirecionam para `/materiais/`.

Não confundir com:

- o **Guia do Passageiro / Consumidor** (`https://consumidor.lucasladeia.com.br/`, redireciono `/passageiro/` neste repositório);
- a **Caixa de Ferramentas** (`/caixa-de-ferramentas/`), que é ferramenta, não guia;
- o artigo **“Fui abordado transportando arma: guia de tráfego…”**, em que “guia” é o documento de tráfego de arma, não o e-book.

## O que foi escondido

### Páginas (arquivos mantidos)

| Caminho | O que foi feito |
|---|---|
| `materiais/index.html` | Página completa permanece. Foi acrescentado `<meta name="robots" content="noindex">` depois do canonical. Quem tiver o endereço ainda abre a página (HTTP 200). |
| `guias/index.html` | Sem alteração: já era redireciono com `noindex` para `/materiais/`. |
| `medida-protetiva-48h/materiais/index.html` | Sem alteração: já era redireciono com `noindex` para `/materiais/`. |

A entrada `https://lucasladeia.com.br/materiais/` foi removida de `sitemap.xml`. A linha correspondente foi removida de `llms.txt`. O `robots.txt` não ganhou `Disallow`: o Google precisa ler a página para ver o `noindex`.

### Home (`index.html`)

- Item “Guias de Proteção” no menu desktop (dentro de “Mais”) e no menu móvel.
- Seção inteira `#guias` (faixa “Guias de Proteção”, volumes e botão “Conhecer os Guias de Proteção”).
- Item da legenda dos caminhos: “Material — guia para estudar com calma” (só existia por causa dessa seção).
- Link no rodapé.

CSS (`.guias-band`, `.act--material` etc. em `assets/home/home-v2.css` e `#guias` em `assets/home/home.css`) e imagens (`img/guias-colecao.webp`, `img/guia-protetiva.webp`, `img/guia-cac.webp`, `img/guia-familia.webp`, `img/hero-sit-guias.webp`, `assets/home/capas/area-guias.webp`) ficaram no lugar, para a seção poder voltar sem caçar arquivo.

### Menu e rodapé nas demais páginas

O item “Guias de Proteção” (`href` para `materiais/`) saiu do menu desktop, do menu móvel e do rodapé em 204 páginas HTML, além da home:

- 167 arquivos em `artigos/` (incluindo a listagem);
- 28 arquivos em `conexao/`;
- páginas de área e triagem: `medida-protetiva/`, `criminal/`, `familia/`, `cac/`, `mundo-em-disputa/`, `medida-protetiva-48h/`, `pensao/`, `uniao-estavel/`;
- `privacidade/` (só o item de menu/rodapé; a cláusula legal da compra ficou, ver abaixo).

Não havia chamada no corpo dos artigos apontando para um guia. Por isso não foi preciso trocar link de artigo por artigo equivalente: só saíram o item de menu e o de rodapé.

`artigos/artigos.json` e `dados/biblioteca.json` não citavam os guias; não foram alterados.

### Privacidade

A seção **“Compra dos Guias de Proteção”** permaneceu, porque descreve o tratamento de dados do Mercado Pago em compras já feitas ou que venham a ser feitas. Só o hiperlink para `/materiais/` foi retirado. O texto passou a ser: “Os e-books da página Guias de Proteção são pagos por links do Mercado Pago…”.

### O que não foi mexido (de propósito)

- Nada em `caixa-de-ferramentas/`.
- Nada em `/passageiro/` nem no site `consumidor.lucasladeia.com.br`.
- O cartão “ponte-guia” / “Guia do Passageiro” no rodapé (classe CSS `ponte-guia`, gerada em `assets/refugio.js`).
- O mapeamento de tema em `assets/refugio.js` (`/materiais/` e `/guias/` → tema lima), para a página continuar com o visual certo se alguém abrir o endereço direto.
- Artes, CSS e o conteúdo integral de `materiais/index.html`.

## O que ficou em dúvida (e por isso não foi escondido)

1. **Cláusula “Compra dos Guias de Proteção” na política de privacidade.** É aviso legal sobre pagamento, não vitrine. Ficou no ar, sem link para a página oculta.
2. **Redirecionos `/guias/` e `/medida-protetiva-48h/materiais/`.** Continuam levando à página de materiais (que existe, com `noindex`). Apagar ou mudar o destino quebraria endereços antigos.
3. **CSS, imagens e o tema lima em `refugio.js`.** Não aparecem na navegação; servem para reverter e para a página ainda funcionar no endereço direto.
4. **Artigo da guia de tráfego de arma** e qualquer menção a “guia” com outro sentido.

## Como reverter

1. Tire o `<meta name="robots" content="noindex">` de `materiais/index.html`.
2. Recoloque em `sitemap.xml`, junto das outras URLs de área, o bloco:

```xml
  <url>
    <loc>https://lucasladeia.com.br/materiais/</loc>
    <lastmod>AAAA-MM-DD</lastmod>
  </url>
```

3. Recoloque em `llms.txt`, na lista de seções do site, a linha:

```
- [Guias de Proteção em e-book](https://lucasladeia.com.br/materiais/): medida protetiva, CAC e medida protetiva, e Direito de Família.
```

4. Na home, devolva o item de menu, o item de rodapé, a faixa `#guias` e o item “Material” na legenda dos caminhos. O HTML original está no commit imediatamente anterior a este (mensagem `Site`, imediatamente antes do commit que criou este arquivo). Referência rápida da faixa:

```html
  <section id="guias" class="guias-band" aria-labelledby="guias-title">
    <div class="wrap guias-grid">
      <div class="guias-copy reveal">
        <p class="eyebrow">…Material para estudar…</p>
        <h2 id="guias-title">Guias de <em>Proteção</em></h2>
        …volumes e botão para materiais/…
      </div>
      <figure class="guias-media reveal"><img src="img/guias-colecao.webp" …></figure>
    </div>
  </section>
```

5. Em todas as páginas que perderam o item, recoloque o link no menu e no rodapé, no mesmo lugar de antes (depois de Família / CAC, antes de Mundo em Disputa), no formato da página:

```html
      <a href="../materiais/">Guias de Proteção</a>
```

Na home o `href` é `materiais/`. Nas triagens em linha única (`pensao/`, `uniao-estavel/`, `medida-protetiva-48h/`), o item é um `<li>`.

6. Na privacidade, se a página de materiais voltar ao ar, pode restaurar o hiperlink na frase da compra.

O caminho mais seguro, se não houver outras mudanças no meio, é `git revert` neste commit, ou recuperar os trechos com `git show <commit-anterior>:caminho/do/arquivo`.
