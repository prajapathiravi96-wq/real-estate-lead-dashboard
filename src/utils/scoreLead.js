export const scoreLead = (lead) => {
  let score = 0;

  if (lead.budget >= 7000000) score += 40;
  else if (lead.budget >= 4000000) score += 25;
  else score += 10;

  if (lead.urgency === "High") score += 30;
  else if (lead.urgency === "Medium") score += 20;
  else score += 10;

  if (lead.questions >= 6) score += 20;
  else if (lead.questions >= 3) score += 10;
  else score += 5;

  if (lead.siteVisit) score += 10;

  let status = "Cold";
  if (score >= 75) status = "Hot";
  else if (score >= 45) status = "Warm";

  return { score, status };
};