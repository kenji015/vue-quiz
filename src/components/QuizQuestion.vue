<template>
  <div class="card">
    <h4>{{ question.question }}</h4>

    <button
      v-for="(answer, index) in question.answers"
      :key="index"
      class="btn"
      @click="$emit('answer', index)"
    >
      {{ answer }}
    </button>
  </div>
</template>

<script>
export default {
  props: {
    question: Object
  }
}
</script>
