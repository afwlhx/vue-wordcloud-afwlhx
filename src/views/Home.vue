<template>
  <div ref="wordCloud" class="w-full h-[666px]"></div>
</template>

<script setup>
import * as echarts from 'echarts'
import 'echarts-wordcloud'
import axios from 'axios'
import { ref, onMounted, onUnmounted } from 'vue'

const wordCloud = ref(null)
let chart = null
let currentWords = []
let timer = null

// 🔥 红色革命主题随机颜色函数（热血、庄重、励志风格）
const randomColor = () => {
  const colors = [
    '#d32f2f', // 鲜红（热血与激情）
    '#b71c1c', // 深红（信仰与牺牲）
    '#f44336', // 正红（奋斗与力量）
    '#ff7043', // 橙红（希望与阳光）
    '#ffca28', // 金黄（胜利与荣光）
    '#c62828', // 暗红（庄严与厚重）
    '#e53935', // 鲜亮红（热情与团结）
    '#fdd835', // 明黄（信念与希望）
    '#d84315', // 砖红（历史与根基）
    '#ad1457'  // 酒红（坚定与忠诚）
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

// 🎨 初次渲染词云
const renderChart = (data) => {
  const option = {
    tooltip: {},
    series: [{
      type: 'wordCloud',
      gridSize: 8,
      sizeRange: [30, 60],
      rotationRange: [-45, 45],
      shape: 'circle',
      layoutAnimation: true,
      textStyle: {
        color: (params) => params.data.color, // 每个词自己的颜色
      },
      emphasis: {
        focus: 'self',
        textStyle: { shadowBlur: 10, shadowColor: '#333' },
      },
      data,
    }],
  }
  chart.setOption(option)
}

// 🎯 更新数据时：保持旧颜色，新词随机新颜色
const updateChart = (newData) => {
  const merged = newData.map(newItem => {
    const oldItem = currentWords.find(w => w.name === newItem.name)
    return {
      ...newItem,
      color: oldItem ? oldItem.color : randomColor(),
    }
  })
  currentWords = merged

  chart.setOption({
    series: [{ data: merged }],
  })
}

// 🔁 定时轮询获取新数据
const fetchData = async () => {
  try {
    const res = await axios.get('http://localhost:5262/api/WordCloud/get-words')
    const newData = res.data

    if (currentWords.length === 0) {
      // 初次加载：随机颜色
      currentWords = newData.map(item => ({
        ...item,
        color: randomColor(),
      }))
      renderChart(currentWords)
    } else {
      // 后续更新：保留颜色
      updateChart(newData)
    }
  } catch (e) {
    console.error('获取数据失败', e)
  }
}

onMounted(() => {
  chart = echarts.init(wordCloud.value)
  fetchData()
  timer = setInterval(fetchData, 5000) // 每5秒轮询
  window.addEventListener('resize', () => chart.resize())
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.w-full {
  width: 100%;
}
.h-\[666px\] {
  height: 666px;
}
</style>