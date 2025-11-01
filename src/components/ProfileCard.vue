<script setup lang="ts">
import { ref } from "vue"
import { fetchGithubUser } from "../services/github"
import type { GithubUser } from "../types/GithubUser"

interface Props {
  name: string
  role?: string
}

const props = defineProps<Props>()

const showGreeting = ref(false)

const emit = defineEmits<{
  (e: "toggled", value: boolean): void
}>()

function toggleGreeting(): void {
  showGreeting.value = !showGreeting.value
  emit("toggled", showGreeting.value)
}

// ✅ GitHub data
const githubUser = ref<GithubUser | null>(null)
const loading = ref<boolean>(false)
const error = ref<string | null>(null)

async function loadGithub() {
  try {
    loading.value = true
    error.value = null
    githubUser.value = await fetchGithubUser(props.name)
  } catch (err) {
    error.value = "User not found on GitHub"
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="card">
    <h1>👋 Hi, I'm {{ props.name }}</h1>
    <p v-if="props.role">I am a {{ props.role }}</p>

    <p v-if="showGreeting">
      Welcome to my Vue + TypeScript website!
    </p>

    <button @click="toggleGreeting">
      {{ showGreeting ? "Hide Greeting" : "Show Greeting" }}
    </button>
  </div>

  <button @click="loadGithub">Load GitHub Profile</button>

  <div v-if="loading">Loading...</div>
  <div v-if="error" style="color:red;">{{ error }}</div>

  <div v-if="githubUser" class="github-card">
  <img :src="githubUser.avatar_url" width="80" style="border-radius:50%;" />
  <h3>{{ githubUser.name }} (@{{ githubUser.login }})</h3>
  <p>Repos: {{ githubUser.public_repos }}</p>
  <p>Followers: {{ githubUser.followers }}</p>
  <a :href="githubUser.html_url" target="_blank">View GitHub</a>
</div>

</template>

<style scoped>
.card {
    color: #000;
    background: #ffffff;

    width: 300px;
    margin: 40px auto;

    padding: 20px;
    border-radius: 12px;

    text-align: center;
    font-family: sans-serif;

    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

button {
    color: white;
    background: #42b983;

    margin-top: 12px;
    padding: 10px;

    border: none;
    border-radius: 8px;

    font-weight: bold;

    cursor: pointer;
}

button:hover {
  opacity: 0.9;
}
</style>