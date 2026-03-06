<template>
  <div class="flex min-h-screen bg-gray-100">
    <Sidebar />
    <main class="flex-1 p-8">
      <Topbar />
      <slot />
    </main>
  </div>
</template>