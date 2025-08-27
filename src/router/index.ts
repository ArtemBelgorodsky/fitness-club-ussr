import { createRouter, createWebHistory } from "vue-router"
import Home from "../views/Home.vue"
import Memberships from "../views/Memberships.vue"
import Equipment from "../views/Equipment.vue"
import Trainers from "../views/Trainers.vue"
import Schedule from "../views/Schedule.vue"

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/memberships",
    name: "Memberships",
    component: Memberships,
  },
  {
    path: "/equipment",
    name: "Equipment",
    component: Equipment,
  },
  {
    path: "/trainers",
    name: "Trainers",
    component: Trainers,
  },
  {
    path: "/schedule",
    name: "Schedule",
    component: Schedule,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
