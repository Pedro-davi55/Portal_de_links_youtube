# Portal_de_links_youtube
Portal para geração de links do youtube

Portal estático em português que gera links para a página do YouTube, links curtos `youtu.be` e links para players incorporados. O player incorporado oferece configuração de início, fim, reprodução automática sem som, repetição, controles e legendas.

A geração acontece no navegador e dispensa backend, banco de dados e credenciais de API.

## Rodar localmente

Com Python 3 instalado, execute na pasta que contém `index.html`:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra <http://127.0.0.1:8000/>.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Mantenha `index.html` e `youtube.js` na raiz da branch `main`.
3. No repositório, abra **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Selecione **main** e **/ (root)**, clique em **Save** e aguarde o GitHub indicar a URL do site.
