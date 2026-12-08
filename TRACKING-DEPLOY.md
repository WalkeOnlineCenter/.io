# Walke Online Center: case tracker and WhatsApp replies

This change is not live until the Worker and Pages deployments are complete. Never paste credentials into chat or commit them. Do not send a live customer message as a test.

## Website status

1. Back up the production D1 database using Cloudflare's supported backup/restore tools. Check migration history for walkeonlinecenter-db and verify the existing migration files have already been applied. Review 0005_case_tracking.sql, then apply the new migration to production through authorized Cloudflare access before activating tracking.
2. Deploy this Worker to the existing walkeonlinecenter service. Preserve existing bindings and secrets. Set STATUS_TRACKING=1 after the migration. Deploy the two GitHub Pages files only once the backend is ready.
3. For an authorized test, create a clearly labelled test enquiry, keep its code private, update it through the existing authenticated dashboard and check the status on both public language pages. This is the CSC centre's own status, not a government portal lookup.
4. Old enquiries do not get tracking codes automatically. No names, phone numbers, documents or internal notes are returned by the status lookup. The case code is generated from 160 random bits, stored only as a hash and not placed in a URL.

## WhatsApp

The webhook is /webhook/whatsapp on the existing Worker. It responds only to supported incoming keywords from the confirmed WhatsApp Business sender, in the customer-initiated service window. It does not download documents, ask for identity numbers, send proactive notices or scan messages for government IDs.

1. Choose the owner's business number. Use an authorized account in Meta Business and confirm that the intended number and current WhatsApp Business setup support the chosen Cloud API onboarding path. Test on a Meta test number before activating the production sender.
2. Set WA_PHONE_NUMBER_ID and WA_GRAPH_VERSION as Worker variables. Set WA_VERIFY_TOKEN, WA_APP_SECRET and WA_ACCESS_TOKEN as Worker secrets. Keep WHATSAPP_ENABLED off until onboarding is ready. Use the Graph version supported by that Meta app.
3. Enable WHATSAPP_ENABLED=1, verify the callback in Meta and subscribe the app to the messages field. Test only with a consenting tester: send MENU, then 1 and STATUS. Validate signature rejection and check that a media message triggers no outbound message.
4. Outbound status notifications are not enabled here. They would require a separate opt-in workflow and Meta-approved templates as applicable.

Local verification: node --test tests/*.test.mjs. The WhatsApp tests use a fake provider and no real messages. D1 is exercised against a local SQLite adapter.
