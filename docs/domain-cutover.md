# evcng.com domain move (26 December 2026)

The live site moved from the Framer copy, served by a Cloudflare Worker, to the Next.js site on Vercel.

## Result

| Address | Now served by | Notes |
|---|---|---|
| `www.evcng.com` | Vercel project `evc-web` | Main site |
| `evcng.com` | Vercel project `evc-web` | 308 redirect to `www.evcng.com` |
| `marketplace.evcng.com` | Vercel project `evc-marketplace` | Shop, admin |
| `flowpixels.evcng.com`, `www.flowpixels.evcng.com` | Cloudflare Worker `curly-frost-1c9e` | Not touched |

- Code: `delyvahub/evc-web` and `delyvahub/evc-marketplace` (both pushed under `delyvahub`).
- Vercel scope: `delyvahub-1131`.
- DNS: Cloudflare zone `evcng.com`.

## DNS changes

### Before

| Name | Type | Value | Proxy |
|---|---|---|---|
| `evcng.com` | Worker | `evcng` | Proxied |
| `www` | Worker | `evcng` | Proxied |

### After

| Name | Type | Value | Proxy |
|---|---|---|---|
| `@` | A | `76.76.21.21` | DNS only |
| `www` | CNAME | `cname.vercel-dns.com` | DNS only |

### Added for Vercel ownership checks

| Name | Type | Value |
|---|---|---|
| `_vercel` | TXT | `vc-domain-verify=evcng.com,24d2761b87ddc80e8f1c` |
| `_vercel` | TXT | `vc-domain-verify=www.evcng.com,38cb32adc9300d5125c5` |

Earlier the same day `marketplace` (CNAME `cname.vercel-dns.com`, DNS only) and its `_vercel` TXT record were set up. The other `_vercel` TXT record (workspace) was already there.

### Left as they were

Email and third-party records: MX (`mx1`/`mx2.privateemail.com`, `send`), `mail`, `autoconfig`, `autodiscover`, SRV autodiscover, DKIM, DMARC, SPF, Google, Brevo and Resend TXT records, `client`, `workspace`, and both `flowpixels` entries.

## Steps taken

1. Checked that every page in the old sitemap exists on the new site. Added redirects from `/en-ZA/...` to the same page without the prefix (`next.config.ts`).
2. Added the two `_vercel` TXT records and verified both names in Vercel.
3. Set the Vercel redirect from `evcng.com` to `www.evcng.com` (308).
4. In Cloudflare (Workers & Pages > `evcng` > Domains), removed `www.evcng.com` and added its CNAME.
5. Removed `evcng.com` from the same Worker and added its A record. The Worker itself was not deleted.
6. Published the shop links that point at the new addresses.

## Checks after the move

- `https://www.evcng.com` returns 200 from Vercel; `/buy-land`, `/contact`, `/robots.txt`, `/sitemap.xml` return 200.
- `https://evcng.com` returns 308 to `https://www.evcng.com/`.
- `/en-ZA/contact` returns 308 to `/contact`.
- The theme carries over (`?theme=dark`).
- MX records still point to `privateemail.com`.

Not checked: sending the contact form, sending and receiving email, brochure downloads on the new domain, a real shop order or payment, and the value of `NEXT_PUBLIC_SITE_URL` on the shop's Vercel project (it should be `https://marketplace.evcng.com`).

## Problem met: blocked shop deploy

Vercel marked one shop deploy **BLOCKED** because the commit was authored by a git identity that has no access to the Vercel team. An empty commit authored as `delyvahub` built successfully.

Rule: author commits in both repositories as `delyvahub`. If `git push` answers "Repository not found", git is using the wrong sign-in:

```powershell
git -c credential.helper= -c "credential.helper=!gh auth git-credential" push delyvahub main
```

## How to switch back to the old site

1. Cloudflare DNS: delete the `@` A record and the `www` CNAME.
2. Workers & Pages > `evcng` > Domains > Add Domain: add `evcng.com` and `www.evcng.com`.
3. Keep the email records unchanged.

Cloudflare says domain changes can take up to 24 hours to reach everyone. The shop links to `www.evcng.com`, which keeps working after a switch back, but links to pages that exist only on the new site may not.
