<script setup>
defineProps({ open: Boolean })
const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="open" class="modal-bg" @click.self="emit('close')">
    <div class="modal-box">
      <header><slot name="header"><h3>提示</h3></slot></header>
      <section class="modal-body"><slot /></section>
      <footer class="modal-footer">
        <slot name="footer">
          <button @click="emit('close')">關閉</button>
        </slot>
      </footer>
    </div>
  </div>
</template>