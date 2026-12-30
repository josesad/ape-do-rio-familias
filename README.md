# 🏖️ Apê do Rio — Agenda das Famílias

Sistema de agendamento do apartamento no Rio para as famílias (Maria José, Ângela Kadar, Cleia Said e Aloísio).

## O que tem
- 📊 **Painel**: quem está no apê agora / próxima estadia, próximas estadias, Réveillon e resumo por família
- 📅 **Calendário**: mês a mês, cada família com sua cor, dias passados mais claros e feriados destacados (nacionais, do Rio e datas como Ano Novo, Carnaval e Natal, todos com o mesmo destaque — calculados automaticamente para qualquer ano), com os próximos feriados em um pop-up
- 📝 **Reservas**: filtros (próximas, passadas, pendentes, por família)
- 💰 **Financeiro**: diária de R$ 70, total gerado, recebido, a receber, por família e por ano
- ⚙️ **Admin**: valor da diária, famílias (nome, cor, integrantes) e usuários

## Regras de marcação
- Cada família pode ter no máximo **2 marcações futuras em aberto no total** (até 2 de tempo comum e até 2 de feriado) (ajustável em Ajustes → Cobrança e regras).
- Uma reserva que inclui qualquer feriado (da entrada à saída) conta como feriado.
- A vaga é liberada quando a estadia termina (passa o dia da saída).
- Duração máxima por estadia: **10 diárias** (com ou sem feriado) e **6 diárias em janeiro e julho**. Ajustável em Ajustes.
- A regra é verificada no servidor; o formulário mostra as vagas e avisa antes de salvar.
- **Datas passadas bloqueadas** para todos. Estadias concluídas viram histórico: não podem ser editadas; só o admin pode excluir.

## Cancelamento
- **15 dias ou mais antes da entrada:** cancela sem custo; a reserva sai da agenda e a vaga da família é liberada.
- **Menos de 15 dias (ou estadia já começada):** a reserva sai do calendário e as datas ficam livres, mas a família paga **todas as diárias**, como se tivesse ido. Fica como pendência no Financeiro até o pagamento ser confirmado.
- Reserva já paga com 15 dias ou mais: só o admin cancela (para devolver o valor).
- Só o admin exclui uma reserva de vez (inclusive a cobrança de um cancelamento).

## Ícone no celular
"Adicionar à tela de início" usa o ícone do Apê do Rio (`public/apple-touch-icon.png`, `icon-192.png`, `icon-512.png` e `manifest.webmanifest`).

## Despesas
- Fica no menu **Financeiro**, que deixa escolher entre **Saldo em conta** e **Despesas**. Visível para todos (inclusive sem login); só admin e editor lançam, editam e excluem.
- Campos: tipo (lista com ícones — serviços, compras, contas — ou um tipo novo criado na hora), família que contratou, responsável (integrante da família), data, valor e observação.
- O **Financeiro** mostra o **saldo atual** (recebido das reservas − despesas), o saldo previsto e o valor total das reservas.
- Pagamentos de hospedagem: admin e editor confirmam; só o admin desfaz.

## Réveillon (Ano Novo)
- Sequência fixa entre as famílias (padrão: Ângela → Aloísio → Maria José → Cleia → recomeça), a partir do Réveillon 2025→2026 (Ângela).
- Só a família da vez pode marcar uma estadia que inclua a noite de 31/12. Quem não vai, perde a vez (a sequência anda todo ano).
- A estadia do Réveillon (qualquer uma que inclua a noite de 31/12) é a **vaga garantida** da família: **não conta** no limite de marcações em aberto, nem é barrada por ele. É uma reserva só, que pode ter até **10 diárias somando os dois anos** (o limite de 6 em janeiro não vale para ela). As diárias contam nos dias de cada ano: 29/12 a 06/01 = 3 diárias no ano que termina + 5 no ano que começa.
- Ir fora da ordem só com **troca registrada** (admin ou editor, no quadro do Réveillon do Painel). O admin pode desfazer trocas.
- O quadro do Réveillon (vez do ano, histórico, sequência e trocas) é visível para todos, inclusive sem login.
- Ordem e ano de referência editáveis em Ajustes → Sequência do Réveillon.

## Acessos
🌐 **Link público:** qualquer pessoa com o link vê painel, calendário, reservas, despesas e o Financeiro (valores, diária, saldo e pagamentos), sem login, só para consulta. Alterar qualquer coisa exige login. As observações dos pagamentos e os dados dos logins não são enviados para quem não está logado.

| Login | Pode |
|---|---|
| 👑 José Guilherme, administrador (`admin`) | tudo: reservas, confirmar pagamentos, diária, famílias e os dois logins |
| ✏️ Regina, editora (`editor`) | marcar, editar e cancelar reservas de qualquer família |

O nome, o usuário e a senha dos dois logins podem ser trocados na aba ⚙️ Admin.

## Segurança
- **Login protegido contra robôs:** 8 senhas erradas do mesmo IP bloqueiam aquele IP por 15 min; 25 erradas para o mesmo usuário (de qualquer lugar) bloqueiam o login desse usuário por 15 min. O IP não é guardado, só um código (HMAC) dele.
- **Limite de requisições:** o Netlify corta acima de 90 pedidos por minuto por IP na API (resposta 429), antes de a função rodar.
- Senhas com no mínimo 8 caracteres, guardadas com scrypt + sal. Login expira em 30 dias e cai ao trocar a senha ou o usuário.
- Mudar o usuário ou a senha do admin pede a senha atual (um login roubado não basta).
- Cabeçalhos de segurança (CSP, HSTS, anti-iframe, nosniff, Permissions-Policy) no site e na API; erros não mostram detalhes internos.

## Tecnologia
- `public/index.html` — interface (HTML + JS puro, mobile-first)
- `netlify/functions/api.mts` — API (login, reservas, pagamentos, usuários)
- Dados salvos no **Netlify Blobs** (loja `apto-rio`)

## Variáveis de ambiente (já configuradas no projeto Netlify `ape-do-rio-familias`)
- `AUTH_SECRET` — chave que assina os logins
- `ADMIN_PASSWORD` — senha do primeiro acesso do usuário `admin`
- `EDITOR_PASSWORD` — senha do primeiro acesso do usuário `editor`

## Publicar
**Opção A — terminal (computador):**
```bash
cd ape-do-rio
npm install
npx netlify-cli login
npx netlify-cli deploy --prod --site ccb5bbab-d1dc-4cce-88a1-64a2666ef108
```

**Opção B — GitHub:** suba esta pasta para um repositório e, no Netlify, abra o projeto
`ape-do-rio-familias` → *Project configuration → Build & deploy → Link repository*.
Build command: (vazio) · Publish directory: `public` · Functions: `netlify/functions`.

## Primeiro acesso
Toque em 🔑 Entrar → usuário `admin` + a senha de `ADMIN_PASSWORD`. Depois troque a senha em 👤 Minha conta.
O editor entra com `editor` + a senha de `EDITOR_PASSWORD` (o admin pode mudar isso em ⚙️ Admin → Logins).
