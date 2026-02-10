<template>
  <div>
    <nav>
      <router-link to="/highscore">Highscores</router-link>
      <router-link to="#">Neues Quiz</router-link>
    </nav>
    <h2>Quiz</h2>

    <ScoreDisplay :score="score" />

    <QuizTimer @tick="updateTime" />

    <QuizQuestion
      v-if="currentQuestion"
      :question="currentQuestion"
      @answer="checkAnswer"
    />

    <p v-else>Quiz beendet</p>
  </div>
</template>

<script>
  import questions from '@/data/questions'
  import QuizQuestion from '@/components/QuizQuestion.vue'
  import ScoreDisplay from '@/components/ScoreDisplay.vue'
  import QuizTimer from '@/components/QuizTimer.vue'


  export default {
    components: { QuizQuestion, ScoreDisplay, QuizTimer },
    data() {
      return {
        questions,
        index: 0,
        score: 0,
        timeLeft: 20
      }
    },
    computed: {
      currentQuestion() {
        return this.questions[this.index]
      }
    },
    methods: {
      updateTime(time) {
        this.timeLeft = time
      },
      checkAnswer(answerIndex) {
        if (answerIndex === this.currentQuestion.correct) {
          this.score += this.timeLeft * 10
        }
        this.index++
      }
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