/**
 * Local test mode (08-12-2026): lets `wrangler dev` run a booking end to end
 * without the Vernast portal. Only active when `.dev.vars` sets
 * DEPLOY_ENV=development and no VERNAST_WEBHOOK_URL is configured. Production
 * sets DEPLOY_ENV=production in wrangler.jsonc, so this never fires there.
 *
 * In test mode every date counts as free and an order is not pushed to the
 * portal: nothing reaches the real Vernast database.
 */
export function lokaleTestmodus(): boolean {
  return String(process.env.DEPLOY_ENV) === "development" && !process.env.VERNAST_WEBHOOK_URL;
}
