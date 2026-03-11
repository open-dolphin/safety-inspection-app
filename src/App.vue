<template>
  <div class="app-container">
    <el-container>
      <el-header>
        <h1>🛡️ 安全巡检与 7S 目视化识别</h1>
      </el-header>
      
      <el-main>
        <!-- 首页 - 上传图片 -->
        <div v-if="currentStep === 1" class="upload-section">
          <el-card class="upload-card">
            <template #header>
              <span>📷 拍照/上传图片</span>
            </template>
            
            <div class="upload-area" @click="triggerUpload" @drop.prevent="handleDrop" @dragover.prevent>
              <el-icon :size="60"><Camera /></el-icon>
              <p>点击拍照或上传图片</p>
              <p class="hint">支持 JPG、PNG 格式，可多选</p>
            </div>
            
            <input 
              ref="fileInput"
              type="file" 
              accept="image/*" 
              multiple 
              @change="handleFileSelect"
              style="display: none"
            />
            
            <!-- 预览区域 -->
            <div v-if="imageList.length > 0" class="preview-list">
              <div v-for="(img, index) in imageList" :key="index" class="preview-item">
                <img :src="img.url" :alt="img.name" />
                <el-button 
                  type="danger" 
                  size="small" 
                  circle 
                  @click="removeImage(index)"
                >
                  <Close />
                </el-button>
              </div>
            </div>
            
            <div class="action-buttons" v-if="imageList.length > 0">
              <el-button type="primary" size="large" @click="startRecognition" :loading="recognizing">
                🚀 开始识别
              </el-button>
              <el-button @click="clearAll">清空</el-button>
            </div>
          </el-card>
          
          <!-- 最近记录 -->
          <el-card class="history-card" style="margin-top: 20px;">
            <template #header>
              <span>📋 最近巡检记录</span>
            </template>
            <el-empty v-if="historyList.length === 0" description="暂无记录" />
            <el-table v-else :data="historyList" style="width: 100%">
              <el-table-column prop="date" label="时间" width="160" />
              <el-table-column prop="result" label="结果" width="100">
                <template #default="scope">
                  <el-tag :type="scope.row.result === '合格' ? 'success' : 'danger'">
                    {{ scope.row.result }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="issues" label="问题数" width="100" />
              <el-table-column label="操作">
                <template #default="scope">
                  <el-button size="small" @click="viewHistory(scope.row)">查看</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </div>
        
        <!-- 识别结果页 -->
        <div v-if="currentStep === 2" class="result-section">
          <el-page-header @back="goBack" title="返回上传">
            <template #content>
              <span class="page-title">识别结果</span>
            </template>
          </el-page-header>
          
          <el-card class="result-card" style="margin-top: 20px;">
            <template #header>
              <div class="result-header">
                <span>📊 识别结果</span>
                <el-tag :type="result.overall === '合格' ? 'success' : 'danger'" size="large">
                  {{ result.overall }}
                </el-tag>
              </div>
            </template>
            
            <!-- 标注图片 -->
            <div class="annotated-image">
              <img ref="resultImage" :src="result.imageUrl" alt="识别结果" />
              <canvas ref="annotationCanvas" class="annotation-canvas"></canvas>
            </div>
            
            <!-- 问题清单 -->
            <div class="issues-list" style="margin-top: 20px;">
              <h3>📋 问题清单</h3>
              <el-table :data="result.issues" style="width: 100%">
                <el-table-column type="index" label="#" width="50" />
                <el-table-column prop="category" label="类别" width="120">
                  <template #default="scope">
                    <el-tag size="small" :type="getCategoryType(scope.row.category)">
                      {{ scope.row.category }}
                    </el-tag>
                  </template>
                </el-table-column>
                <el-table-column prop="issue" label="问题描述" />
                <el-table-column prop="suggestion" label="整改建议" />
              </el-table>
            </div>
            
            <!-- 整改建议 -->
            <div class="suggestions" style="margin-top: 20px;">
              <h3>💡 整改建议</h3>
              <el-alert
                v-for="(sug, index) in result.suggestions"
                :key="index"
                :title="sug"
                type="info"
                :closable="false"
                show-icon
                style="margin-bottom: 10px;"
              />
            </div>
            
            <div class="action-buttons" style="margin-top: 20px;">
              <el-button type="primary" @click="generateReport">📄 生成报告</el-button>
              <el-button @click="reRecognize">🔄 重新识别</el-button>
              <el-button @click="goBack">📷 继续上传</el-button>
            </div>
          </el-card>
        </div>
        
        <!-- 报告预览页 -->
        <div v-if="currentStep === 3" class="report-section">
          <el-page-header @back="currentStep = 2" title="返回结果">
            <template #content>
              <span class="page-title">报告预览</span>
            </template>
          </el-page-header>
          
          <el-card class="report-card" style="margin-top: 20px;">
            <div id="reportContent" class="report-content">
              <h1 style="text-align: center;">安全巡检报告</h1>
              <p style="text-align: center; color: #999;">{{ currentDate }}</p>
              <hr />
              
              <h3>📊 总体评价</h3>
              <el-tag :type="result.overall === '合格' ? 'success' : 'danger'" size="large">
                {{ result.overall }}
              </el-tag>
              
              <h3 style="margin-top: 20px;">📷 现场图片</h3>
              <img :src="result.imageUrl" style="max-width: 100%; border-radius: 8px;" />
              
              <h3 style="margin-top: 20px;">📋 问题清单</h3>
              <el-table :data="result.issues" style="width: 100%">
                <el-table-column type="index" label="#" width="50" />
                <el-table-column prop="category" label="类别" width="120" />
                <el-table-column prop="issue" label="问题描述" />
              </el-table>
              
              <h3 style="margin-top: 20px;">💡 整改建议</h3>
              <ol>
                <li v-for="(sug, index) in result.suggestions" :key="index">{{ sug }}</li>
              </ol>
              
              <hr />
              <p style="text-align: center; color: #999; font-size: 12px;">
                报告生成时间：{{ currentDateTime }}<br />
                安全巡检与 7S 目视化识别系统
              </p>
            </div>
            
            <div class="action-buttons" style="margin-top: 20px;">
              <el-button type="primary" @click="downloadPDF">⬇️ 下载 PDF</el-button>
              <el-button @click="printReport">🖨️ 打印</el-button>
              <el-button @click="currentStep = 2">返回</el-button>
            </div>
          </el-card>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const currentStep = ref(1)
const fileInput = ref(null)
const imageList = ref([])
const recognizing = ref(false)
const historyList = ref([])
const resultImage = ref(null)
const annotationCanvas = ref(null)

const result = ref({
  overall: '合格',
  imageUrl: '',
  issues: [],
  suggestions: []
})

const currentDate = computed(() => {
  return new Date().toLocaleDateString('zh-CN')
})

const currentDateTime = computed(() => {
  return new Date().toLocaleString('zh-CN')
})

// 触发文件选择
const triggerUpload = () => {
  fileInput.value.click()
}

// 处理文件选择
const handleFileSelect = (event) => {
  const files = event.target.files
  handleFiles(files)
}

// 处理拖拽
const handleDrop = (event) => {
  const files = event.dataTransfer.files
  handleFiles(files)
}

// 处理文件
const handleFiles = (files) => {
  for (let file of files) {
    if (!file.type.startsWith('image/')) {
      ElMessage.warning('请上传图片文件')
      continue
    }
    
    const reader = new FileReader()
    reader.onload = (e) => {
      imageList.value.push({
        name: file.name,
        url: e.target.result,
        file: file
      })
    }
    reader.readAsDataURL(file)
  }
}

// 移除图片
const removeImage = (index) => {
  imageList.value.splice(index, 1)
}

// 清空
const clearAll = () => {
  imageList.value = []
}

// 开始识别
const startRecognition = async () => {
  if (imageList.value.length === 0) {
    ElMessage.warning('请先上传图片')
    return
  }
  
  recognizing.value = true
  
  // 模拟识别过程（实际应该调用 AI API）
  setTimeout(() => {
    recognizing.value = false
    
    // 模拟识别结果
    result.value = {
      overall: Math.random() > 0.5 ? '合格' : '不合格',
      imageUrl: imageList.value[0].url,
      issues: [
        { category: '安全', issue: '未佩戴安全帽', suggestion: '立即佩戴安全帽' },
        { category: '7S-整顿', issue: '通道堵塞', suggestion: '清理通道物品，保持畅通' },
        { category: '消防', issue: '灭火器被遮挡', suggestion: '移除遮挡物，确保灭火器可见可用' }
      ],
      suggestions: [
        '加强员工安全意识培训，确保正确佩戴安全防护用品',
        '定期清理通道，保持消防通道畅通',
        '建立日常巡检制度，及时发现并整改安全隐患'
      ]
    }
    
    // 绘制标注
    setTimeout(() => {
      drawAnnotations()
    }, 100)
    
    currentStep.value = 2
    ElMessage.success('识别完成')
    
    // 添加到历史记录
    historyList.value.unshift({
      date: currentDateTime.value,
      result: result.value.overall,
      issues: result.value.issues.length
    })
  }, 2000)
}

// 绘制标注
const drawAnnotations = () => {
  if (!resultImage.value || !annotationCanvas.value) return
  
  const img = resultImage.value
  const canvas = annotationCanvas.value
  const ctx = canvas.getContext('2d')
  
  canvas.width = img.offsetWidth
  canvas.height = img.offsetHeight
  
  // 绘制问题点标注（模拟）
  const points = [
    { x: 100, y: 150, r: 50 },
    { x: 300, y: 200, r: 60 },
    { x: 200, y: 300, r: 40 }
  ]
  
  ctx.strokeStyle = '#FF0000'
  ctx.lineWidth = 3
  
  points.forEach(point => {
    ctx.beginPath()
    ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2)
    ctx.stroke()
  })
}

// 返回
const goBack = () => {
  currentStep.value = 1
}

// 重新识别
const reRecognize = () => {
  currentStep.value = 1
}

// 生成报告
const generateReport = () => {
  currentStep.value = 3
}

// 下载 PDF
const downloadPDF = () => {
  ElMessage.info('PDF 生成功能开发中...')
}

// 打印
const printReport = () => {
  window.print()
}

// 查看历史
const viewHistory = (record) => {
  ElMessage.info('查看历史详情功能开发中...')
}

// 获取类别类型
const getCategoryType = (category) => {
  if (category.includes('安全')) return 'danger'
  if (category.includes('消防')) return 'warning'
  if (category.includes('7S')) return 'info'
  return ''
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #f5f7fa;
}

.app-container {
  min-height: 100vh;
}

.el-header {
  background: #409EFF;
  color: white;
  text-align: center;
  line-height: 60px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.el-header h1 {
  font-size: 24px;
  font-weight: 500;
}

.el-main {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.upload-card {
  max-width: 800px;
  margin: 0 auto;
}

.upload-area {
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  padding: 60px 20px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.3s;
}

.upload-area:hover {
  border-color: #409EFF;
}

.upload-area .el-icon {
  color: #909399;
  margin-bottom: 10px;
}

.upload-area p {
  color: #606266;
  margin: 5px 0;
}

.upload-area .hint {
  color: #909399;
  font-size: 12px;
}

.preview-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.preview-item {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
}

.preview-item img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.preview-item .el-button {
  position: absolute;
  top: 5px;
  right: 5px;
}

.action-buttons {
  margin-top: 20px;
  text-align: center;
}

.history-card {
  max-width: 800px;
  margin: 20px auto 0;
}

.result-card {
  max-width: 900px;
  margin: 20px auto;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.annotated-image {
  position: relative;
  text-align: center;
}

.annotated-image img {
  max-width: 100%;
  border-radius: 8px;
}

.annotation-canvas {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}

.report-card {
  max-width: 800px;
  margin: 20px auto;
}

.report-content {
  padding: 20px;
  background: white;
  border-radius: 8px;
}

@media print {
  .action-buttons {
    display: none;
  }
  
  .el-page-header {
    display: none;
  }
}
</style>
