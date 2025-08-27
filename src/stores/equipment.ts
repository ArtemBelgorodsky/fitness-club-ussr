import { defineStore } from "pinia"
import { ref } from "vue"

export interface Equipment {
  id: string
  name: string
  type: "cardio" | "strength" | "functional"
  manufacturer: string
  purchaseDate: string
  status: "working" | "maintenance" | "broken"
  location: string
}

export const useEquipmentStore = defineStore("equipment", () => {
  const equipment = ref<Equipment[]>([
    {
      id: "1",
      name: "Беговая дорожка БД-1",
      type: "cardio",
      manufacturer: "СССР Спорт",
      purchaseDate: "1985-03-15",
      status: "working",
      location: "Кардио зал",
    },
    {
      id: "2",
      name: "Штанга олимпийская 20кг",
      type: "strength",
      manufacturer: "Ленинградский завод",
      purchaseDate: "1983-08-20",
      status: "working",
      location: "Силовой зал",
    },
    {
      id: "3",
      name: "Велотренажер ВТ-2",
      type: "cardio",
      manufacturer: "Московский завод",
      purchaseDate: "1984-11-10",
      status: "maintenance",
      location: "Кардио зал",
    },
  ])

  function addEquipment(newEquipment: Omit<Equipment, "id">) {
    const equipment_item: Equipment = {
      ...newEquipment,
      id: Date.now().toString(),
    }
    equipment.value.push(equipment_item)
  }

  function updateEquipmentStatus(id: string, status: Equipment["status"]) {
    const item = equipment.value.find((e) => e.id === id)
    if (item) {
      item.status = status
    }
  }

  function deleteEquipment(id: string) {
    const index = equipment.value.findIndex((e) => e.id === id)
    if (index > -1) {
      equipment.value.splice(index, 1)
    }
  }

  return {
    equipment,
    addEquipment,
    updateEquipmentStatus,
    deleteEquipment,
  }
})
