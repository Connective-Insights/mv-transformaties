// definitions/bronnen/bronnen.js — alle brontabellen in één bestand
const PROJECT = "mv-dwh-marktvizier-tb";
 
const bronnen = {
  raw_webshop: ["orders", "orderregels", "klanten", "producten"],
  analytics_123456789: ["events_*"],
  raw_ads: [
    "ads_Campaign_1234567890",
    "ads_CampaignBasicStats_1234567890",
    "ads_ClickStats_1234567890",
    "meta_ad_insights",
  ],
  raw_email: ["events"],
  raw: ["prijzen_noorderlicht", "prijzen_houtheem"],
};
 
for (const [schema, tabellen] of Object.entries(bronnen)) {
  for (const name of tabellen) {
    declare({ database: PROJECT, schema, name });
  }
}

