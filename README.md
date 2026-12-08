# joyboxco

A Next.js storefront for joyboxco. Product orders and gifting enquiries are
sent to WhatsApp with a pre-filled message.

## Get started

```bash
npm install
cp .env.example .env.local
```

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to your WhatsApp number,
including the country code and digits only (for example, `2348012345678`).
Without a configured number, WhatsApp opens with the pre-filled message so the
customer can choose a recipient.

```bash
npm run dev
```

Product names, descriptions, prices, and category links are sample storefront
content in `app/page.tsx`; update them to match your actual catalogue.
