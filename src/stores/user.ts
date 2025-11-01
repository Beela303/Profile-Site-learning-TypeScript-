import { defineStore } from "pinia"

export const useUserStore = defineStore("user", {
  state: () => ({
    name: "beela303" as string,
    visits: 0 as number,
  }),

  actions: {
    incrementVisits() {
      this.visits++
    }
  }
})
