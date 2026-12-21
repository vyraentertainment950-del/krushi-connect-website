# KRUSHI CONNECT website

Public English/Kannada marketplace website connecting Karnataka farmers and international buyers. The Android app and backend source remain in the private [`krushi-connect`](https://github.com/vyraentertainment950-del/krushi-connect) repository.

## Website hosting

In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions** once. This repository then deploys to GitHub Pages when changes are pushed to `main`. The site is served from the repository root.

## Supabase setup

Without backend settings the site runs in sample-data preview mode. To enable registration, saved marketplace data, and administrator review, set the Supabase project URL and public anon/publishable key in `config.js`. Never put a Supabase service-role key in this website.

Run the database migrations from the private app repository before configuring the client. For an existing Supabase project, run any migrations it has not received yet, in order, including `20261222000000_pending_farmer_access.sql` and `20261223000000_live_matching_view.sql`. Farmers can view open buyer needs and smart matches and submit crop listings as soon as they register; listings stay hidden until an administrator approves them. Buyer accounts must be approved before posting needs. Admin accounts must be promoted manually in Supabase.

Live crops and buyer needs are provided by registered users. Smart matches are calculated from approved crop listings and open buyer requests; no external market-price or demand feed is connected.

For password reset emails, add `https://vyraentertainment950-del.github.io/krushi-connect-website/` to **Authentication → URL Configuration → Redirect URLs** in Supabase.
