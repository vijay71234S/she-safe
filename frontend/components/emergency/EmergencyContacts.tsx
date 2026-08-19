"use client";

import { useState, useEffect } from "react";
import { User, Phone, Plus, Trash2 } from "lucide-react";
import { EmergencyContact } from "@/types/emergency";
import { getEmergencyContacts, addEmergencyContact } from "@/services/emergencyService";

export function EmergencyContacts() {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("Friend");

  useEffect(() => {
    getEmergencyContacts().then(setContacts);
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    const created = await addEmergencyContact({ name, phone, relationship });
    setContacts([...contacts, created]);
    setName("");
    setPhone("");
    setShowAddForm(false);
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-purple-800/30">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Phone className="h-4 w-4 text-fuchsia-400" />
            <span>Emergency Contacts</span>
          </h3>
          <p className="text-xs text-purple-300/70">
            Contacts notified automatically during SOS activation.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 rounded-lg bg-purple-700/40 px-3 py-1.5 text-xs font-semibold text-purple-200 hover:bg-purple-700/60 border border-purple-500/30 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Contact</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAdd} className="mb-4 space-y-3 rounded-xl bg-purple-950/60 p-4 border border-purple-700/40">
          <div>
            <label className="block text-xs font-medium text-purple-300 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Maria Rostova"
              className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-purple-300 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1555..."
                className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-purple-300 mb-1">Relationship</label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full rounded-lg bg-slate-900 border border-purple-800/50 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
              >
                <option value="Parent">Parent</option>
                <option value="Partner">Partner</option>
                <option value="Sibling">Sibling</option>
                <option value="Friend">Friend</option>
                <option value="Guardian">Guardian</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-fuchsia-600 py-2 text-xs font-bold text-white hover:bg-fuchsia-500"
          >
            Save Emergency Contact
          </button>
        </form>
      )}

      <div className="space-y-2.5">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="flex items-center justify-between rounded-xl bg-slate-900/60 p-3 border border-purple-900/40"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-900/40 text-fuchsia-400 font-bold text-sm">
                <User className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">{contact.name}</p>
                <p className="text-[11px] text-purple-300/70">{contact.relationship} • {contact.phone}</p>
              </div>
            </div>
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30"
            >
              <Phone className="h-3 w-3" />
              <span>Call</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
