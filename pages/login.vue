<script setup>
const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  // appel API
  if (email.value && password.value) {
    localStorage.setItem('token', 'demo-token')
    router.push('/dashboard')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <form class="bg-white p-10 rounded-xl w-[380px] shadow-lg">
      <h1 class="text-2xl font-bold text-amazoon mb-6">
        Admin AmazoOn
      </h1>

      <input v-model="email" placeholder="Email"
        class="input" />

      <input v-model="password" type="password"
        placeholder="Mot de passe" class="input mt-4" />

      <button @click.prevent="login"
        class="mt-6 w-full bg-amazoon text-white py-3 rounded-lg">
        Se connecter
      </button>
    </form>
  </div>
</template>

<style>
.input {
  width: 100%;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}
</style>