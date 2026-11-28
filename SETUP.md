# Deutsch Lernen: setup guide

You get two pages from one Vercel project:

- `https://YOUR-SITE.vercel.app/` – the public learning site (share this link)
- `https://YOUR-SITE.vercel.app/admin` – your admin panel (login required)

## 1. Create the database (free, about 5 minutes)

1. Go to **supabase.com**, sign in and click **New project**. Pick any name and a strong database password, then wait until it is ready.
2. Open **SQL Editor → New query**, paste the whole content of `supabase-setup.sql` and press **Run**.
3. Open **Project Settings → API** and copy two values:
   - **Project URL**
   - **anon public** key (never use the `service_role` key)
4. Open `config.js` in this folder and paste them between the quotes.

## 2. Create your admin login

1. In Supabase open **Authentication → Users → Add user → Create new user**.
2. Enter your email and a strong password, and tick **Auto Confirm User**.
3. Go back to **SQL Editor**, run this with your email:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'YOUR_EMAIL_HERE';
```

4. Recommended: **Authentication → Sign In / Providers → turn off "Allow new users to sign up"**, so nobody else can create accounts.

## 3. Put it online on Vercel

Upload the folder to a GitHub repository, then in Vercel choose **Add New → Project**, import the repository and click **Deploy** (no settings needed). Every time you change files in GitHub, Vercel updates the site automatically.

Or from a laptop terminal inside this folder: `npx vercel --prod`.

## 4. First login

1. Open `https://YOUR-SITE.vercel.app/admin` and sign in.
2. Go to **Lessons** and click **Import built-in lessons**. This copies all 24 chapters into your database so you can edit them.
3. From now on the public site shows the lessons from your database.

## What you can do in the admin panel

- **Dashboard:** visits, unique visitors, daily chart, most opened chapters, mobile vs desktop.
- **Results:** attempts and average score for every chapter homework, chapter test and level test.
- **Lessons:** add, edit, reorder, hide or delete chapters (explanation, examples, vocabulary, homework, test questions).
- **Announcements:** a banner on the site, for example with your WhatsApp group link.
- **Admins:** add or remove admin logins, and delete old analytics data.

## Writing lessons in the editor (one item per line)

| Field | Format |
| --- | --- |
| Examples | `German sentence \| English translation` |
| Vocabulary | `der Tisch \| table` |
| Homework | `Ich ___ Ali. (heißen) \| heiße \| I am called Ali.` (use `/` between several accepted answers) |
| Test questions | `Question \| option A ; option B ; option C ; option D \| 2 \| English explanation` (the number is the correct option, starting at 1) |
| Explanation | plain HTML, for example `<p>text</p>` and `<table class="tbl">…</table>` |

## Admin logins

- The public site now has a **🔒 Admin login** button in its top bar. It opens `/admin/`, where only people you approve can log in.
- To give someone else access (a teacher, a friend): create their user in Supabase (**Authentication → Users → Add user**, tick **Auto Confirm User**), then in the admin panel open **Admins**, enter their email and click **Add admin**. You can remove an admin the same way. Nobody can remove their own account, so you can never lock yourself out.
- Every admin can edit lessons and see all statistics, so only add people you trust.

## Security: what is protected and what you should do

Built in:
- **Database rules:** only listed admins can edit lessons or read statistics. This is enforced by the database itself, not just by the admin page. Tested with visitors, logged-in non-admins and admins.
- **Spam protection:** one browser can send at most 120 analytics events per 10 minutes, and the whole site at most 600 per minute. Extra events are dropped without affecting lessons.
- **Input checks:** chapter ids, sizes and announcement links are validated in the database (links must start with http:// or https://).
- **Safe lessons:** lesson explanations are filtered before they are shown, so scripts or hidden code can never run in a student's browser, even if an admin account is hacked.
- **Browser protection headers:** a strict content security policy, no embedding in other sites, no camera, microphone or location access.
- **Safer admin login:** the login is forgotten when the tab is closed, ends automatically after 30 minutes of inactivity, is revoked on the server when you click Log out, and the form slows down after 5 wrong passwords (Supabase also rate-limits logins on its side).
- **Old data cleanup:** in **Admins → Analytics data** you can delete records older than a chosen number of days.
- Analytics are anonymous: a random id per browser, no names, emails or IP addresses.

Please do:
1. Use a long, unique password for every admin (a password manager or a 4-word passphrase). This matters more than anything else here.
2. Turn off public sign-ups: **Authentication → Sign In / Providers → turn off "Allow new users to sign up"**.
3. Keep the `service_role` key secret. Never paste it into `config.js`, GitHub or any chat. The anon key in `config.js` is meant to be public.
4. Do **not** switch on Supabase's CAPTCHA protection: this login form has no CAPTCHA box, so logins would stop working.
5. Log out on shared computers, and remove admins who no longer need access.

Not included: two-step login (an authenticator app code) for admins. Passwords plus the limits above are solid for a learning site, but if you later hold sensitive data, ask for two-step login to be added.

## Updating an existing install

If you already set up the previous version: run the new `supabase-setup.sql` again (it is safe to re-run and keeps your data), then upload the new files to GitHub. Vercel redeploys automatically.

## Without Supabase

If `config.js` stays empty, the site still works with the built-in lessons, but there is no admin panel, announcement banner or analytics.
