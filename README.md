# Portal do Curso 3D · Destrava Lab

Site do curso de Impressão 3D, CAD e Acabamento para Helen, Larissa e Guilherme.

- **Trilha Técnica** (Helen e Guilherme): 6 módulos completos.
- **Trilha Gestão** (Larissa): resumos rápidos das partes práticas + custo e preço, processos e POPs, licenças e riscos, compras/estoque/indicadores.
- Progresso, notas das provas e anotações ficam salvos no Supabase (projeto `curso-3d`).
- A prova de cada módulo só abre quando todas as aulas do módulo estão concluídas.

## Configuração única (Helen, no painel do Supabase)

1. Abrir https://supabase.com/dashboard/project/thktklmzohypvthhokgu/auth/providers
2. Em **Email**, desligar **Confirm email** e salvar. (O login é por nome + senha; os e-mails internos não existem de verdade.)
3. Depois que os três criarem a senha no site, em **Authentication → Sign In / Providers**, desligar **Allow new users to sign up**. Isso impede que alguém de fora crie a conta de vocês antes.

## Esqueci a senha

Como não há e-mail real, a recuperação é manual. **Não apague o usuário no painel**: isso apaga junto todo o progresso.
Peça no chat do Claude para redefinir a senha da pessoa (ele faz direto no banco), ou, no Supabase, rode no **SQL Editor**:

```sql
update auth.users set encrypted_password = crypt('SENHA-TEMPORARIA', gen_salt('bf'))
where email = 'NOME@curso3d.destravalab.com.br';
```

Depois a pessoa entra com a senha temporária e troca em **🔑 Senha**.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Estrutura da página e login |
| `app.js` | Lógica: trilhas, progresso, provas, painel, calculadora |
| `content-tecnica.js` | Aulas, desafios e provas da Trilha Técnica |
| `content-admin.js` | Aulas da Trilha Gestão |
| `config.js` | Endereço e chave pública do Supabase |
| `styles.css`, `app.css` | Visual |

Atenção: o projeto gratuito do Supabase é pausado depois de 7 dias sem uso. Se o site não carregar o progresso, a Helen reativa o projeto no painel do Supabase.
