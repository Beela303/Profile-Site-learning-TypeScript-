<script setup lang="ts">
import ProfileCard from "./components/ProfileCard.vue"
import { useUserStore } from "./stores/user"

const user = useUserStore()

function handleToggle(val: boolean) {
  user.incrementVisits()
  console.log("Profile opened count:", user.visits)
}
</script>

<template>
  <ProfileCard
    :name="user.name"
    role="Frontend Developer"
    @toggled="handleToggle"
  />
</template>
