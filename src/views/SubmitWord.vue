<template>
  <div class="submit-container">
    <div class="card">
      <h1 class="title">✨ 添加词条 ✨</h1>
      <p class="desc">输入你想添加的关键词，提交后将实时显示在词云中。</p>

      <form @submit.prevent="submitWord" class="form">
        <input
            v-model="word"
            type="text"
            placeholder="请输入关键词..."
            class="input"
            required
        />
        <button type="submit" class="btn">提交</button>
      </form>

      <p v-if="message" class="message">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from "axios";

const word = ref('')
const message = ref('')

const submitWord = async () => {
  if (!word.value.trim()) return
  axios.post(`http://localhost:5262/api/WordCloud/submit-word?word=${word.value}`)
      .then(res => {
        message.value = '✅ 提交成功！'
        word.value = ''
      })
      .catch((err) => {
        console.error(err)
        message.value = '❌ 提交失败，请稍后重试'
      })
}
</script>

<style scoped>
.submit-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #74ebd5, #acb6e5);
  padding: 20px;
}

.card {
  background-color: #ffffffcc;
  backdrop-filter: blur(8px);
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  width: 100%;
  max-width: 420px;
  text-align: center;
}

.title {
  font-size: 1.8rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.desc {
  font-size: 0.95rem;
  color: #555;
  margin-bottom: 1.5rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.input {
  padding: 12px 16px;
  border: 2px solid #74b9ff;
  border-radius: 10px;
  font-size: 1rem;
  transition: 0.2s;
}

.input:focus {
  outline: none;
  border-color: #0984e3;
  box-shadow: 0 0 8px rgba(9, 132, 227, 0.3);
}

.btn {
  background: linear-gradient(135deg, #74b9ff, #a29bfe);
  color: white;
  border: none;
  border-radius: 10px;
  padding: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  background: linear-gradient(135deg, #6c5ce7, #81ecec);
  transform: translateY(-2px);
}

.message {
  margin-top: 1rem;
  color: #2d3436;
  font-weight: 500;
}

/* 📱 响应式适配 */
@media (max-width: 480px) {
  .title {
    font-size: 1.4rem;
  }
  .card {
    padding: 1.5rem;
  }
  .input,
  .btn {
    font-size: 0.95rem;
  }
}
</style>