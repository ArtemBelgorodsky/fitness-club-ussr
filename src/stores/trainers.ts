import { defineStore } from "pinia"
import { ref } from "vue"

export interface Trainer {
  id: string
  name: string
  specialization: string
  experience: number
  phone: string
  schedule: TrainerSchedule[]
}

export interface TrainerSchedule {
  day: string
  startTime: string
  endTime: string
  activity: string
}

export const useTrainersStore = defineStore("trainers", () => {
  const trainers = ref<Trainer[]>([
    {
      id: "1",
      name: "Сидоров Алексей Петрович",
      specialization: "Силовые тренировки",
      experience: 8,
      phone: "+7 (928) 555-11-22",
      schedule: [
        { day: "Понедельник", startTime: "09:00", endTime: "13:00", activity: "Силовые тренировки" },
        { day: "Среда", startTime: "14:00", endTime: "18:00", activity: "Силовые тренировки" },
        { day: "Пятница", startTime: "09:00", endTime: "13:00", activity: "Силовые тренировки" },
      ],
    },
    {
      id: "2",
      name: "Козлова Елена Викторовна",
      specialization: "Аэробика и фитнес",
      experience: 5,
      phone: "+7 (928) 555-33-44",
      schedule: [
        { day: "Вторник", startTime: "10:00", endTime: "12:00", activity: "Аэробика" },
        { day: "Четверг", startTime: "16:00", endTime: "18:00", activity: "Фитнес" },
        { day: "Суббота", startTime: "10:00", endTime: "14:00", activity: "Групповые занятия" },
      ],
    },
  ])

  function addTrainer(trainer: Omit<Trainer, "id">) {
    const newTrainer: Trainer = {
      ...trainer,
      id: Date.now().toString(),
    }
    trainers.value.push(newTrainer)
  }

  function updateTrainer(id: string, updatedTrainer: Partial<Trainer>) {
    const index = trainers.value.findIndex((t) => t.id === id)
    if (index > -1) {
      trainers.value[index] = { ...trainers.value[index], ...updatedTrainer }
    }
  }

  function deleteTrainer(id: string) {
    const index = trainers.value.findIndex((t) => t.id === id)
    if (index > -1) {
      trainers.value.splice(index, 1)
    }
  }

  return {
    trainers,
    addTrainer,
    updateTrainer,
    deleteTrainer,
  }
})
