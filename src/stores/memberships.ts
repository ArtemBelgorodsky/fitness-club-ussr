import { defineStore } from "pinia"
import { ref, computed } from "vue"

export interface Membership {
  id: string
  clientName: string
  clientPhone: string
  type: "monthly" | "quarterly" | "annual"
  startDate: string
  endDate: string
  status: "active" | "expired" | "suspended"
  price: number
}

export const useMembershipsStore = defineStore("memberships", () => {
  const memberships = ref<Membership[]>([
    {
      id: "1",
      clientName: "Иванов Иван Иванович",
      clientPhone: "+7 (928) 123-45-67",
      type: "monthly",
      startDate: "2024-01-15",
      endDate: "2024-02-15",
      status: "active",
      price: 2500,
    },
    {
      id: "2",
      clientName: "Петрова Мария Сергеевна",
      clientPhone: "+7 (928) 987-65-43",
      type: "quarterly",
      startDate: "2023-12-01",
      endDate: "2024-03-01",
      status: "active",
      price: 6500,
    },
  ])

  const activeMemberships = computed(() => memberships.value.filter((m) => m.status === "active"))

  const expiredMemberships = computed(() => memberships.value.filter((m) => m.status === "expired"))

  function addMembership(membership: Omit<Membership, "id">) {
    const newMembership: Membership = {
      ...membership,
      id: Date.now().toString(),
    }
    memberships.value.push(newMembership)
  }

  function updateMembershipStatus(id: string, status: Membership["status"]) {
    const membership = memberships.value.find((m) => m.id === id)
    if (membership) {
      membership.status = status
    }
  }

  function deleteMembership(id: string) {
    const index = memberships.value.findIndex((m) => m.id === id)
    if (index > -1) {
      memberships.value.splice(index, 1)
    }
  }

  return {
    memberships,
    activeMemberships,
    expiredMemberships,
    addMembership,
    updateMembershipStatus,
    deleteMembership,
  }
})
