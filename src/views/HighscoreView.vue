<template>
  <div>
    <nav>
      <router-link to="/highscore">Highscores</router-link>
      <router-link to="/">Neues Quiz</router-link>
    </nav>
    <h2>Highscores</h2>
    <ol>
      <li v-for="(entry, i) in highscores" :key="i">
        {{ entry.name }} – {{ entry.score }}
      </li>
    </ol>
  </div>
</template>

<script>
export default {
  data() {
    return {
      highscores: []
    }
  },
  mounted() {
    this.highscores =
      JSON.parse(localStorage.getItem('highscores')) || []
  }
}
</script>


<style>
  nav {
    justify-content: space-between;
    margin-left: 43%;
    position: relative;
  }
  nav a {
    margin-right: 10px;
    text-decoration: none;
    color: #42b983;
    font-weight: bold;
    font-size: 20px;
    margin-right: 1%;
    margin-bottom: 10px;
    margin-top: 10px;
    display: inline-block;
    border: 1px solid #42b983;
    padding: 5px 10px;
    border-radius: 5px;
    background-color: #42b983;
    color: #fff;
    cursor: pointer;
    transition: all 0.3s ease;
  }
</style>
