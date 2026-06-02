/**
 * The four authorised Relosta guild IDs.
 * The bot will only operate in these servers and will leave any other guild immediately.
 */
export const RELOSTA_GUILD_IDS: ReadonlySet<string> = new Set([
  "1466728565352435847", // Relosta Media
  "1488637779305955413", // Relosta Services
  "1490586810710102076", // Relosta Staff
  "1501079521204502658", // Relosta.in
]);

export const RELOSTA_GUILD_NAMES: Record<string, string> = {
  "1466728565352435847": "Relosta Media",
  "1488637779305955413": "Relosta Services",
  "1490586810710102076": "Relosta Staff",
  "1501079521204502658": "Relosta.in",
};

/** Returns true if the bot is allowed to operate in this guild. */
export function isAllowedGuild(guildId: string): boolean {
  return RELOSTA_GUILD_IDS.has(guildId);
}
