import { getPool } from "@/lib/db"

// Closer Control sub-account for Official Home Solutions.
const locationId = "qINkv0q8obbIwGtg82yT"

type Intake = {
  name: string
  phone: string
  email: string
  address: string
  form: "Consultation" | "Options Finder"
  details: Record<string, string>
}

async function deliverContact(intake: Intake) {
  const token = process.env.CLOSER_CONTROL_CONTACT_TOKEN
  if (!token) {
    if (process.env.VERCEL_ENV !== "production") return
    throw new Error("Missing production CRM configuration")
  }

  const source = `Home Rescue Texas - ${intake.form}`
  const lines = Object.entries(intake.details)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
  const response = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      locationId,
      ...(intake.email ? { name: intake.name } : { firstName: intake.name }),
      email: intake.email || undefined,
      phone: intake.phone,
      address1: intake.address || undefined,
      source,
      customFields: [{
        key: "home_rescue_texas_latest_intake",
        fieldValue: [source, ...lines].join("\n"),
      }],
    }),
    signal: AbortSignal.timeout(12000),
    cache: "no-store",
    redirect: "error",
  })
  if (!response.ok) throw new Error(`CRM contact delivery returned ${response.status}`)
  const { contact } = await response.json()
  if (!contact?.id || contact.locationId !== locationId) {
    throw new Error("CRM did not confirm a contact in Official Home Solutions")
  }
}

export async function saveAndDeliverLead(intake: Intake, sql: string, values: unknown[]) {
  const client = await getPool().connect()
  try {
    await client.query("BEGIN")
    await client.query(sql, values)
    await deliverContact(intake)
    await client.query("COMMIT")
  } catch (error) {
    await client.query("ROLLBACK")
    throw error
  } finally {
    client.release()
  }
}
