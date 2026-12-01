# Evolution Game Studio – 2 sites (admin SEM login)
- `index.html` site público | `admin/index.html` painel (abre direto, sem senha)
Regras do Realtime Database necessárias (escrita aberta):
{ "rules": { "partners": { ".read": true, ".write": true } } }
ATENÇÃO: com isso, qualquer pessoa com a URL do admin ou do banco consegue alterar/apagar os parceiros.
Não divulgue o link do admin.
