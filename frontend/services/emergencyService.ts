import { EmergencyContact } from "@/types/emergency";
import { fetchApi } from "@/lib/api";

const DEMO_CONTACTS: EmergencyContact[] = [
  {
    id: "contact-1",
    user_id: "demo-user-123",
    name: "Maria Rostova (Mother)",
    phone: "+1 (555) 012-3456",
    relationship: "Parent",
    priority: 1,
    created_at: new Date().toISOString(),
  },
  {
    id: "contact-2",
    user_id: "demo-user-123",
    name: "David Kim (Trusted Partner)",
    phone: "+1 (555) 098-7654",
    relationship: "Partner",
    priority: 2,
    created_at: new Date().toISOString(),
  },
];

export async function getEmergencyContacts(): Promise<EmergencyContact[]> {
  return DEMO_CONTACTS;
}

export async function addEmergencyContact(contact: Partial<EmergencyContact>): Promise<EmergencyContact> {
  const newContact: EmergencyContact = {
    id: `contact-${Date.now()}`,
    user_id: "demo-user-123",
    name: contact.name || "Emergency Contact",
    phone: contact.phone || "+15550000000",
    relationship: contact.relationship || "Friend",
    priority: (contact.priority as number) || 1,
    created_at: new Date().toISOString(),
  };
  DEMO_CONTACTS.push(newContact);
  return newContact;
}
