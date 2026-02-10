<template>
  <p>Zeit: {{ time }}</p>
</template>

<script>
export default {
  name: 'QuizTimer',
  data() {
    return {
      time: 20,
      interval: null
    }
  },
  mounted() {
    this.interval = setInterval(() => {
      if (this.time > 0) {
        this.time--
        this.$emit('tick', this.time)
      }
    }, 1000)
  },
  unmounted() {
    clearInterval(this.interval)
  }
}
</script>
