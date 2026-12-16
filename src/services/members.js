// Sample members used until the backend is connected. `id` is the value
// printed in each member's QR meal pass.
export const sampleMembers = [
  { id: 'MT-2048', name: 'Amara Niyonzima', email: 'amara.n@example.org', program: 'Community Lunch', meals: 18, status: 'Active', initials: 'AN', color: 'bg-background text-primary' },
  { id: 'MT-1932', name: 'Jean Claude Mugenzi', email: 'jc.mugenzi@example.org', program: 'Family Support', meals: 12, status: 'Active', initials: 'JM', color: 'bg-danger-soft text-danger' },
  { id: 'MT-2175', name: 'Aline Uwase', email: 'aline.uwase@example.org', program: 'Community Lunch', meals: 21, status: 'Active', initials: 'AU', color: 'bg-background text-primary' },
  { id: 'MT-1851', name: 'Eric Habimana', email: 'eric.h@example.org', program: 'School Meals', meals: 0, status: 'Review', initials: 'EH', color: 'bg-background text-primary' },
  { id: 'MT-2260', name: 'Mireille Kayitesi', email: 'mireille.k@example.org', program: 'Family Support', meals: 16, status: 'Active', initials: 'MK', color: 'bg-background text-primary' },
  { id: 'MT-1764', name: 'Patrick Ndayisaba', email: 'patrick.n@example.org', program: 'Community Lunch', meals: 0, status: 'Paused', initials: 'PN', color: 'bg-danger-soft text-danger' },
]

export function findMemberById(members, id) {
  const wanted = String(id).trim().toUpperCase()
  return members.find((member) => member.id.toUpperCase() === wanted) ?? null
}
